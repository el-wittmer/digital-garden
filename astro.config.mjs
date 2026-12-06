// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkBreaks from 'remark-breaks';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  integrations: [mdx()],

  site: 'https://el-wittmer.github.io',
  base: '/digital-garden/',

  markdown: {
    processor: unified({
      remarkPlugins: [remarkBreaks],
    }),
  },

  vite: {
    plugins: [tailwindcss()]
  }
});