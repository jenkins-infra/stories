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
  buildDirectory: 'build',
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
};
