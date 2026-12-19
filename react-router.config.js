import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDirectory = path.dirname(fileURLToPath(import.meta.url));

const getDirectoryNames = relativePath =>
  fs
    .readdirSync(path.join(rootDirectory, relativePath), {
      withFileTypes: true,
    })
    .filter(entry => entry.isDirectory())
    .map(entry => entry.name);

export default {
  appDirectory: 'src',
  buildDirectory: 'dist',
  ssr: false,
  async prerender({ getStaticPaths }) {
    const storyPaths = getDirectoryNames('src/user-story').map(
      slug => `/user-story/${slug}`,
    );
    const caseStudyPaths = getDirectoryNames('src/case-studies').map(
      slug => `/case-studies/${slug}`,
    );

    return [...getStaticPaths(), ...storyPaths, ...caseStudyPaths];
  },
  async buildEnd() {
    const outputDirectory = path.join(rootDirectory, 'dist');
    const clientDirectory = path.join(outputDirectory, 'client');

    for (const entry of await fs.promises.readdir(outputDirectory)) {
      if (entry === 'client' || entry === 'server') continue;

      await fs.promises.rm(path.join(outputDirectory, entry), {
        recursive: true,
        force: true,
      });
    }

    for (const entry of await fs.promises.readdir(clientDirectory)) {
      await fs.promises.rename(
        path.join(clientDirectory, entry),
        path.join(outputDirectory, entry),
      );
    }

    await fs.promises.rm(clientDirectory, { recursive: true });
    await fs.promises.rm(path.join(outputDirectory, 'server'), {
      recursive: true,
      force: true,
    });

    const redirectsPath = path.join(outputDirectory, '_redirects');
    const fallback = await fs.promises.readFile(redirectsPath, 'utf8');
    const legacyPrefix = 'jenkins-is-the-way-';
    const legacyRedirects = getDirectoryNames('src/user-story')
      .filter(slug => !slug.startsWith(legacyPrefix))
      .map(slug => {
        const encodedSlug = encodeURIComponent(slug);
        return `/user-story/${legacyPrefix}${encodedSlug}/ /user-story/${encodedSlug}/ 301`;
      });

    await fs.promises.writeFile(
      redirectsPath,
      [...legacyRedirects, fallback].join('\n'),
    );
  },
};
