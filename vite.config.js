import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'
import { textEditor } from './editor/textEditor.js'

export default defineConfig({
  plugins: [react(), tailwindcss(), textEditor()],
  // Fixed so the research site (port 5174) can link back here in development.
  server: { port: 5173, strictPort: true },
})
