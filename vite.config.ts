import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import viteTsConfigPaths from 'vite-tsconfig-paths';
import path from 'path';
import { TanStackRouterVite } from '@tanstack/router-plugin/vite'

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      '~app': path.resolve(__dirname, './src/app'),
      '~assets': path.resolve(__dirname, './src/assets'),
      '~components': path.resolve(__dirname, './src/components'),
      '~features': path.resolve(__dirname, './src/features'),
      '~hooks': path.resolve(__dirname, './src/hooks'),
      '~libs': path.resolve(__dirname, './src/libs'),
      '~testing': path.resolve(__dirname, './src/testing'),
      '~types': path.resolve(__dirname, './src/types'),
      '~utils': path.resolve(__dirname, './src/utils'),
    },
  },
  plugins: [
    react(),
    TanStackRouterVite(),
    viteTsConfigPaths({
      root: './',
    }),
  ],
})
