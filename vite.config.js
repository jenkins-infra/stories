import fs from 'node:fs';
import path from 'node:path';

import { reactRouter } from '@react-router/dev/vite';
import { defineConfig } from 'vite';
import Sitemap from 'vite-plugin-sitemap';

const storyDir = path.resolve('src/user-story');
const caseStudyDir = path.resolve('src/case-studies');

const getDynamicRoutes = directory =>
  fs
    .readdirSync(directory, { withFileTypes: true })
    .filter(entry => entry.isDirectory())
    .map(entry => entry.name);

const dynamicRoutes = [
  ...getDynamicRoutes(storyDir).map(slug => `/user-story/${slug}`),
  ...getDynamicRoutes(caseStudyDir).map(slug => `/case-studies/${slug}`),
];

export default defineConfig({
  plugins: [
    reactRouter(),
    Sitemap({
      hostname: 'https://stories.jenkins.io',
      dynamicRoutes,
      outDir: path.resolve('build/client'),
      readable: true,

      priority: {
        '/': 1.0,
        '*': 0.8,
      },

      changefreq: {
        '/': 'daily',
        '*': 'weekly',
      },
    }),
  ],
});
