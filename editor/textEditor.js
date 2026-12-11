// Dev-only Vite plugin behind the in-page text editor (`npm run dev`, then "Edit text").
// It finds every plain string in src/ (string literals and JSX text), tells the page which
// ones it can edit, and writes an edit back to the exact spot in the source file.
// None of this is part of the production build.
import fs from 'node:fs';
import path from 'node:path';
import * as espree from 'espree';

const BASE = '/__text-editor';
const MAX_BODY = 64 * 1024;
// The editor's own files are never offered for editing.
const SKIP_DIRS = new Set(['editor']);

function sourceFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) out.push(...sourceFiles(full));
    } else if (/\.(js|jsx)$/.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

// Every editable string in one file: { value, start, end, kind, quote }.
// `start`/`end` cover the text to replace in the file.
function stringsIn(code) {
  const ast = espree.parse(code, {
    ecmaVersion: 'latest',
    sourceType: 'module',
    ecmaFeatures: { jsx: true },
    range: true,
  });
  const found = [];
  const walk = (node, parent) => {
    if (!node || typeof node.type !== 'string') return;
    if (node.type === 'ImportDeclaration' || node.type === 'ExportAllDeclaration') return;
    // {'text'} as a JSX child is edited like plain JSX text, so it can go back to plain text.
    if (node.type === 'JSXExpressionContainer' && (parent?.type === 'JSXElement' || parent?.type === 'JSXFragment')) {
      const e = node.expression;
      const value =
        e.type === 'Literal' && typeof e.value === 'string' ? e.value
        : e.type === 'TemplateLiteral' && e.expressions.length === 0 ? e.quasis[0].value.cooked
        : null;
      if (value != null) {
        found.push({ value, start: node.range[0], end: node.range[1], kind: 'jsx-text' });
        return;
      }
    }
    const isKey = parent && parent.type === 'Property' && parent.key === node && !parent.computed;
    if (node.type === 'Literal' && typeof node.value === 'string' && !isKey) {
      found.push({
        value: node.value,
        start: node.range[0],
        end: node.range[1],
        kind: parent?.type === 'JSXAttribute' ? 'jsx-attr' : 'literal',
        quote: code[node.range[0]],
      });
    } else if (node.type === 'TemplateLiteral' && node.expressions.length === 0 && node.quasis[0].value.cooked != null) {
      found.push({ value: node.quasis[0].value.cooked, start: node.range[0], end: node.range[1], kind: 'literal', quote: '`' });
    } else if (node.type === 'JSXText') {
      const raw = code.slice(node.range[0], node.range[1]);
      // JSX entities and multi-line text are left alone: React rewrites them, so the page wouldn't match.
      if (!raw.includes('&')) {
        if (!raw.includes('\n')) {
          if (raw.trim()) found.push({ value: raw, start: node.range[0], end: node.range[1], kind: 'jsx-text' });
        } else {
          const trimmed = raw.trim();
          if (trimmed && !trimmed.includes('\n')) {
            const offset = raw.indexOf(trimmed);
            found.push({ value: trimmed, start: node.range[0] + offset, end: node.range[0] + offset + trimmed.length, kind: 'jsx-text' });
          }
        }
      }
    }
    for (const key of Object.keys(node)) {
      if (key === 'parent' || key === 'range' || key === 'loc') continue;
      const child = node[key];
      if (Array.isArray(child)) child.forEach((c) => walk(c, node));
      else if (child && typeof child === 'object') walk(child, node);
    }
  };
  walk(ast, null);
  return found;
}

function quoted(value, quote) {
  const q = quote === '"' || quote === '`' ? quote : "'";
  let body = value.replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n');
  body = q === '`' ? body.replace(/`/g, '\\`').replace(/\$\{/g, '\\${') : body.split(q).join(`\\${q}`);
  return q + body + q;
}

// The source text that renders `value` in the place `s` was found.
function replacement(s, value) {
  if (s.kind === 'literal') return quoted(value, s.quote);
  if (s.kind === 'jsx-attr') return value.includes(s.quote) ? `{${quoted(value, "'")}}` : s.quote + value + s.quote;
  // JSX text: characters JSX treats as syntax go in as a string expression instead.
  return /[{}<>]/.test(value) || value !== value.trim() ? `{${quoted(value, "'")}}` : value;
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > MAX_BODY) reject(new Error('Request too large'));
    });
    req.on('end', () => resolve(body));
    req.on('error', reject);
  });
}

export function textEditor() {
  let srcDir = '';

  // value -> list of { file, ...string } across src/.
  function index() {
    const byValue = new Map();
    for (const file of sourceFiles(srcDir)) {
      let strings;
      try {
        strings = stringsIn(fs.readFileSync(file, 'utf8'));
      } catch {
        continue; // A file that doesn't parse right now is skipped, not fatal.
      }
      for (const s of strings) {
        if (!byValue.has(s.value)) byValue.set(s.value, []);
        byValue.get(s.value).push({ file, ...s });
      }
    }
    return byValue;
  }

  return {
    name: 'portfolio-text-editor',
    apply: 'serve',
    configResolved(config) {
      srcDir = path.join(config.root, 'src');
    },
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith(BASE)) return next();
        const send = (status, data) => {
          res.statusCode = status;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(data));
        };
        try {
          if (req.method === 'GET' && req.url === `${BASE}/strings`) {
            // Only strings that appear once can be edited safely; the page needs nothing else.
            const unique = [];
            for (const [value, places] of index()) if (places.length === 1 && value.trim()) unique.push(value);
            return send(200, { strings: unique });
          }
          if (req.method === 'POST' && req.url === `${BASE}/save`) {
            const { from, to } = JSON.parse(await readBody(req));
            if (typeof from !== 'string' || typeof to !== 'string') return send(400, { error: 'Expected from and to' });
            if (!to.trim()) return send(400, { error: 'Text can’t be empty' });
            const places = index().get(from) ?? [];
            if (places.length !== 1) {
              return send(409, { error: places.length ? `This text appears in ${places.length} places in the code` : 'This text changed in the code; reload the page' });
            }
            const s = places[0];
            const code = fs.readFileSync(s.file, 'utf8');
            fs.writeFileSync(s.file, code.slice(0, s.start) + replacement(s, to) + code.slice(s.end));
            return send(200, { ok: true, file: path.relative(path.dirname(srcDir), s.file) });
          }
          return send(404, { error: 'Not found' });
        } catch (err) {
          return send(500, { error: err.message });
        }
      });
    },
  };
}
