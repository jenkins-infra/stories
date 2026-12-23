import { remark } from 'remark';
import html from 'remark-html';
import jsYaml from 'js-yaml';
import { markdownToText } from './markdownToText.js';

const storyFiles = import.meta.glob('../user-story/**/index.yaml', {
  query: '?raw',
  import: 'default',
});

const allImages = import.meta.glob(
  '../user-story/**/*.{png,jpg,jpeg,webp,svg,gif,avif}',
  {
    eager: true,
    import: 'default',
  },
);

const slugFromPath = path =>
  path.replace('../user-story/', '').replace('/index.yaml', '');

const mdToHtml = async content => {
  const processed = await remark().use(html).process(content);
  return processed.toString();
};

const slugsPromise = Promise.all(
  Object.keys(storyFiles).map(async path => {
    const raw = await storyFiles[path]();
    const data = jsYaml.load(raw) ?? {};
    return { slug: slugFromPath(path), date: data.date };
  }),
).then(stories =>
  stories.sort((a, b) => new Date(b.date) - new Date(a.date)).map(s => s.slug),
);

export const getStorySlugs = () => slugsPromise;

export const getStoryStaticPaths = async () => {
  const slugs = await getStorySlugs();
  return slugs.map(slug => `/user-story/${slug}`);
};

const getStoryRaw = async slug => {
  const key = `../user-story/${slug}/index.yaml`;
  const loader = storyFiles[key];

  if (!loader) {
    throw new Error(`Story not found: ${slug}`);
  }

  return await loader();
};

const getStoryImage = (slug, yamlImageFilename) => {
  if (yamlImageFilename?.startsWith('/')) return yamlImageFilename;
  const folderPrefix = `../user-story/${slug}/`;

  const entry = Object.entries(allImages).filter(
    ([path]) => path.startsWith(folderPrefix) && !path.endsWith('/quote.png'),
  );

  if (yamlImageFilename) {
    const match = entry.find(([path]) =>
      path.endsWith(`/${yamlImageFilename}`),
    );
    if (match) return match[1];
  }

  return entry.length > 0 ? entry[0][1] : null;
};

const getQuoteImage = (slug, image) => {
  if (image?.startsWith('/')) return image;
  const filename = (image || 'quote.png').replace(/^\.\//, '');
  const key = `../user-story/${slug}/${filename}`;
  return allImages[key] ?? null;
};

export const loadStoryData = async slug => {
  const raw = await getStoryRaw(slug);
  const data = jsYaml.load(raw) ?? {};

  const bodyContent = data.body_content ?? {};

  const paragraphs = Array.isArray(bodyContent.paragraphs)
    ? await Promise.all(
        bodyContent.paragraphs.map(paragraph =>
          typeof paragraph === 'string'
            ? mdToHtml(paragraph)
            : Promise.resolve(paragraph.html ?? ''),
        ),
      )
    : [];

  return {
    slug,
    sourcePath: `src/user-story/${slug}/index.yaml`,
    story: data,
    title: data.title ?? data.metadata?.title ?? slug,
    authored_by: data.authored_by ?? data.author ?? '',
    author: data.authored_by ?? data.author ?? '',
    tag_line: data.tag_line ?? '',
    metadata: data.metadata ?? {},
    body_content: {
      ...bodyContent,
      paragraphs,
    },
    quotes: data.quotes ?? [],
    image: getStoryImage(slug, data.image ?? null),
    quoteImage: getQuoteImage(slug, data.quotes?.[0]?.image),
  };
};

const loadCardSlim = async slug => {
  const raw = await getStoryRaw(slug);
  const data = jsYaml.load(raw) ?? {};
  const paragraphs = Array.isArray(data.body_content?.paragraphs)
    ? data.body_content.paragraphs
    : [];

  return {
    slug,
    title: data.title ?? data.metadata?.title ?? slug,
    date: (data.date?.toISOString?.() ?? String(data.date ?? '')).split('T')[0],
    tag_line: data.tag_line ?? '',
    body_content: {
      ...(data.body_content ?? {}),
      paragraphs: await Promise.all(paragraphs.map(mdToHtml)),
    },
    search_text: paragraphs.map(markdownToText),
    image: getStoryImage(slug, data.image ?? null),
  };
};

export const loadAllStoriesRouteData = async () => {
  const slugs = await getStorySlugs();
  return Promise.all(slugs.map(slug => loadCardSlim(slug)));
};

export const loadUserStoryRouteData = async ({ params }) => {
  const slugs = await getStorySlugs();
  const index = slugs.indexOf(params.slug);
  const story = await loadStoryData(params.slug);

  const prev =
    index > 0
      ? {
          slug: slugs[index - 1],
          title: (await loadStoryData(slugs[index - 1])).title,
        }
      : null;

  const next =
    index >= 0 && index < slugs.length - 1
      ? {
          slug: slugs[index + 1],
          title: (await loadStoryData(slugs[index + 1])).title,
        }
      : null;

  return { ...story, prev, next };
};

const loadMapPinSlim = async slug => {
  const raw = await getStoryRaw(slug);
  const data = jsYaml.load(raw) ?? {};

  return {
    slug,
    title: data.title ?? data.metadata?.title ?? slug,
    image: getStoryImage(slug, data.image ?? null),
    map: data.map
      ? {
          authored_by: data.map.authored_by ?? null,
          location: data.map.location ?? null,
          geojson: data.map.geojson ?? null,
        }
      : null,
    metadata: {
      industries: data.metadata?.industries ?? [],
    },
  };
};

export const loadMapPinsData = async () => {
  const slugs = await getStorySlugs();
  return Promise.all(slugs.map(slug => loadMapPinSlim(slug)));
};
