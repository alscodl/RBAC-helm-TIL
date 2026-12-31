import { defineConfig } from 'vite';
import solid from 'vite-plugin-solid';
export default defineConfig({
  plugins: [solid()],
  base: '/RBAC-helm-TIL/',
  build: { target: 'es2022', sourcemap: false, assetsDir: 'assets' }
});