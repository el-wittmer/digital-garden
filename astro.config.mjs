// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkBreaks from 'remark-breaks';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  integrations: [mdx()],

  site: 'https://wittywords.com',
  base: '/',

  markdown: {
    processor: unified({
      remarkPlugins: [remarkBreaks],
    }),
  },
});
