import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
  resolve: {
    alias: {
      cannon: path.resolve(__dirname, './src/lib/cannon/cannon.js'),
    },
  },
});