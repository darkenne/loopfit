import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * 디자인 시스템 문서 사이트 설정이에요. 쇼핑몰(vite.config.ts)과 같은 저장소에서 따로 띄워요.
 * - npm run docs        → http://localhost:5174
 * - npm run docs:build  → dist-docs/
 * 쇼핑몰의 토큰(src/styles)과 컴포넌트(src/components)를 그대로 가져와서 보여줘요.
 */
export default defineConfig({
  root: 'docs',
  publicDir: '../public',
  plugins: [react()],
  server: { port: 5174, fs: { allow: ['..'] } },
  preview: { port: 4174 },
  build: { outDir: '../dist-docs', emptyOutDir: true },
})
