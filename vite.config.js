import fs from 'node:fs';
import { readFile } from 'node:fs/promises';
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

const prerenderedRoutes = new Set(
  ['/admin', '/all', '/case-studies', '/map', ...dynamicRoutes].map(encodeURI),
);

const previewNotFound = () => ({
  name: 'preview-not-found',
  configurePreviewServer(server) {
    const fallback = path.resolve(
      server.config.root,
      server.config.build.outDir,
      '__spa-fallback.html',
    );

    server.middlewares.use((req, res, next) => {
      if (!['GET', 'HEAD'].includes(req.method)) return next();

      const [pathname, query] = req.url.split(/\?(.*)/s, 2);
      if (!prerenderedRoutes.has(pathname)) return next();

      res.writeHead(308, {
        Location: `${pathname}/${query === undefined ? '' : `?${query}`}`,
      });
      res.end();
    });

    server.middlewares.use((req, res, next) => {
      if (!['GET', 'HEAD'].includes(req.method)) return next();

      const [pathname, query] = req.url.split(/\?(.*)/s, 2);
      if (!pathname.endsWith('/')) return next();
      if (!prerenderedRoutes.has(pathname.slice(0, -1))) return next();

      req.url = `${pathname}index.html${query === undefined ? '' : `?${query}`}`;
      next();
    });

    return () =>
      server.middlewares.use((req, res, next) => {
        if (
          !['GET', 'HEAD'].includes(req.method) ||
          !req.headers.accept?.includes('text/html') ||
          ['/index.html', '/__spa-fallback.html'].includes(
            req.url.split('?')[0],
          )
        ) {
          return next();
        }

        readFile(fallback).then(html => {
          res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
          res.end(req.method === 'HEAD' ? undefined : html);
        }, next);
      });
  },
});

export default defineConfig(({ isPreview }) => ({
  appType: isPreview ? 'mpa' : undefined,
  plugins: isPreview
    ? [previewNotFound()]
    : [
        reactRouter(),
        Sitemap({
          hostname: 'https://stories.jenkins.io',
          dynamicRoutes,
          outDir: path.resolve('dist/client'),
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
}));
