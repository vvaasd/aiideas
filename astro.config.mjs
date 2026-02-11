// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';
import { fileURLToPath } from 'url';
import svgr from 'vite-plugin-svgr';
import sitemap from '@astrojs/sitemap';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const iconTypeGenerator = () => ({
  name: 'icon-type-generator',
  hooks: {
    'astro:config:setup': () => {
      const svgDir = './src/assets/svg';
      if (!fs.existsSync(svgDir)) return;

      const files = fs
        .readdirSync(svgDir)
        .filter((file) => file.endsWith('.svg'))
        .map((file) => `'${file.replace('.svg', '')}'`);

      const content = `// Данный файл генерируется автоматически при сборке или запуске в режиме разработке\nexport type IconName = ${files.join(' | ') || 'string'};\n`;

      fs.writeFileSync('./src/types/iconName.ts', content);
    },
  },
});

// https://astro.build/config
export default defineConfig({
  integrations: [react(), sitemap(), iconTypeGenerator()],
  site: 'https://aiideas.ru',
  trailingSlash: 'never',
  vite: {
    plugins: [svgr(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
  },
});
