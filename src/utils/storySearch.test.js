import { beforeAll, describe, expect, test } from 'vitest';
import { loadAllStoriesRouteData } from './storyload.js';
import { createStorySearch } from './storySearch.js';

describe('story search', () => {
  let stories;
  let search;

  beforeAll(async () => {
    stories = await loadAllStoriesRouteData();
    const storySearch = createStorySearch(stories);
    search = query => storySearch.search(query).map(({ item }) => item.slug);
  });

  test('does not match HTML markup', () => {
    expect(search('href')).toEqual([]);
    expect(search('<strong>')).toEqual([]);
    // This story has bold text, but does not use the word "strong".
    expect(search('strong')).not.toContain('jenkins-is-the-way-to-win');
  });

  test('matches words in the visible text', () => {
    expect(search('strong')).toContain('customers-digital-transformation');
    expect(search('Cucumber')).toContain('jenkins-is-the-way-to-win');
  });

  test('matches text containing special characters', () => {
    expect(search('R&D')).toContain(
      'to-create-temporary-review-application-via-full-automation',
    );
    expect(search('Solution & Results')).toContain('jenkins-is-the-way-to-win');
  });

  test('keeps the HTML paragraphs used by the story cards', () => {
    const story = stories.find(
      ({ slug }) => slug === 'jenkins-is-the-way-to-win',
    );
    expect(story.body_content.paragraphs[0]).toContain('<strong>');
  });
});
