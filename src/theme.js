// Dark carries no attribute; light mode sets data-theme="light" on <html>. index.html applies
// the saved choice before first paint, or the computer's light/dark setting if there is none. The cookie is scoped to
// .alexhasenbein.com so the portfolio and the research site share one setting.

const BG = { dark: '#0a0a0b', light: '#f5f5f7' };

export function getTheme() {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

export function setTheme(theme) {
  const root = document.documentElement;
  if (theme === 'light') root.dataset.theme = 'light';
  else delete root.dataset.theme;

  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BG[theme]);

  const host = location.hostname;
  const shared = host === 'alexhasenbein.com' || host.endsWith('.alexhasenbein.com');
  const domain = shared ? '; domain=.alexhasenbein.com' : '';
  const secure = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `theme=${theme}; path=/; max-age=31536000; SameSite=Lax${domain}${secure}`;
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // Storage can be blocked; the cookie still carries the choice.
  }
}
