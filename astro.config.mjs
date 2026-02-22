// @ts-check
import { defineConfig, envField } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';
import { fileURLToPath } from 'url';
import svgr from 'vite-plugin-svgr';
import sitemap from '@astrojs/sitemap';
import process from 'node:process';
import { loadEnv } from 'vite';
import { iconTypeGenerator, imageGenerator } from './integrations';
import node from '@astrojs/node';

import partytown from '@astrojs/partytown';

const env = loadEnv(process.env.NODE_ENV || 'development', process.cwd(), '');

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// https://astro.build/config
export default defineConfig({
  integrations: [
    react(),
    sitemap(),
    iconTypeGenerator(),
    imageGenerator({
      imageDir: './src/assets/images',
      outputPath: './src/const/images.ts',
      supportedExtensions: ['.webp', '.jpg', '.jpeg', '.png', '.avif'],
    }),
    partytown({
      config: {
        forward: ['ym'],
      },
    }),
  ],
  site: env.SITE_URL,
  trailingSlash: 'never',
  env: {
    schema: {
      SITE_NAME: envField.string({
        context: 'client',
        access: 'public',
        default: 'example',
      }),
      SITE_URL: envField.string({
        context: 'client',
        access: 'public',
        default: 'https://example.com',
      }),
      GOOGLE_SHEETS_URL: envField.string({
        context: 'server',
        access: 'secret',
        default: 'https://example.com',
      }),
    },
  },
  output: 'server',
  adapter: node({
    mode: 'standalone',
  }),
  security: {
    checkOrigin: false,
    allowedDomains: [
      {
        hostname: new URL(env.SITE_URL).hostname,
        protocol: 'https',
      },
      {
        hostname: new URL(env.SITE_URL).hostname,
        protocol: 'http',
      },
      {
        hostname: 'localhost',
        protocol: 'http',
      },
      {
        hostname: 'localhost',
        protocol: 'http',
        port: '8002',
      },
    ],
  },
  vite: {
    plugins: [svgr(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
  },
});
