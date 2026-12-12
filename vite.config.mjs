import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';


const extensions = ['.mjs', '.js', '.jsx', '.ts', '.tsx', '.json'];

export default defineConfig({
  root: 'web',
  plugins: [react()],
  define: {
    __DEV__: JSON.stringify(process.env.NODE_ENV !== 'production'),
    global: 'globalThis',
  },
  resolve: {
    alias: [{ find: /^react-native$/, replacement: 'react-native-web' }],
    extensions: [...extensions.map(ext => `.web${ext}`), ...extensions],
  },
  optimizeDeps: {
  
    rolldownOptions: {
      resolve: {
        extensions: [...extensions.map(ext => `.web${ext}`), ...extensions],
      },
    },
  },
  server: { port: 5173, open: true },
  build: { outDir: '../dist-web', emptyOutDir: true },
});
