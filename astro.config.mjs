// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import keystatic from '@keystatic/astro';
import react from '@astrojs/react';

import markdoc from '@astrojs/markdoc';

import vercel from '@astrojs/vercel';
import { readFileSync } from 'node:fs';

const navigation = JSON.parse(
  readFileSync(new URL('./src/content/settings/navigation.json', import.meta.url), 'utf8')
);
const redirects = navigation.redirects.reduce((routes, { from, to }) => {
  if (!from.startsWith('/') || from.startsWith('//')) {
    throw new Error(`Invalid redirect path "${from}". Redirect paths must start with a single "/".`);
  }
  if (!to.trim()) {
    throw new Error(`Redirect destination for "${from}" cannot be empty.`);
  }
  if (Object.hasOwn(routes, from)) {
    throw new Error(`Duplicate redirect path "${from}".`);
  }

  routes[from] = to;
  return routes;
}, {});

export default defineConfig({
  site: 'https://ailifewafa.my.id',
  output: 'static',
  redirects,

  integrations: [keystatic(), // Sekarang VS Code tidak akan merah lagi di sini
  react(), markdoc()],

  vite: {
    plugins: [tailwindcss()]
  },

  adapter: vercel()
});