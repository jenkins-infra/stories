import Fuse from 'fuse.js';

export const createStorySearch = stories =>
  new Fuse(stories, {
    keys: [
      { name: 'title', weight: 0.55 },
      { name: 'tag_line', weight: 0.25 },
      { name: 'search_text', weight: 0.2 },
    ],
    threshold: 0.2,
    ignoreLocation: true,
    includeScore: false,
  });
