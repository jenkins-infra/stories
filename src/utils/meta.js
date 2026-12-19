const siteMeta = [
  { title: 'Jenkins User Stories' },
  {
    name: 'description',
    content:
      'Community stories from Jenkins and Jenkins users around the world.',
  },
  { property: 'og:title', content: 'Jenkins User Stories' },
  { property: 'og:type', content: 'website' },
  {
    property: 'og:image',
    content: 'https://stories.jenkins.io/opengraph.png',
  },
  { property: 'og:url', content: 'https://stories.jenkins.io' },
  {
    property: 'og:description',
    content:
      'Community stories from Jenkins and Jenkins users around the world.',
  },
  { property: 'og:site_name', content: 'Jenkins User Stories' },
  { name: 'twitter:card', content: 'summary_large_image' },
  {
    name: 'twitter:image',
    content: 'https://stories.jenkins.io/opengraph.png',
  },
  { name: 'twitter:image:alt', content: 'Jenkins Stories' },
];

const getKey = descriptor =>
  descriptor.title
    ? 'title'
    : descriptor.name
      ? `name:${descriptor.name}`
      : `property:${descriptor.property}`;

export const getPageMeta = (overrides = []) => {
  const entries = new Map(
    siteMeta.map(descriptor => [getKey(descriptor), descriptor]),
  );

  overrides.forEach(descriptor => entries.set(getKey(descriptor), descriptor));
  return [...entries.values()];
};
