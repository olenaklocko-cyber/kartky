import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Базовий шлях:
//   • Vercel (за замовчуванням) → '/' — ассети з кореня домену;
//   • GitHub Pages → змінна GITHUB_PAGES=1 дає base '/kartky/'
//     (olenaklocko-cyber.github.io/kartky/).
export const base = process.env.GITHUB_PAGES === '1' ? '/kartky/' : '/';

export default defineConfig({
  plugins: [react()],
  base,
})
