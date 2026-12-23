import { expect, test } from 'vitest';
import { markdownToText } from './markdownToText.js';

test.each([
  ['bold and emphasis', '**Goal:** ship *faster*', 'Goal: ship faster'],
  ['punctuation after markup', 'the **plugin**, it', 'the plugin, it'],
  ['links', 'see [the docs](https://example.com)', 'see the docs'],
  ['escapes', 'some R\\&D', 'some R&D'],
  ['ampersands and quotes', 'Solution & "Results"', 'Solution & "Results"'],
  ['inline code', 'run `a < b`', 'run a < b'],
  ['HTML comments', 'before\n\n<!---->\n\nafter', 'before after'],
  ['lists', '* visibility\n* scaling', 'visibility scaling'],
  ['line breaks', 'one\ntwo  \nthree', 'one two three'],
  ['empty text', '', ''],
])('converts %s', (_, markdown, text) => {
  expect(markdownToText(markdown)).toBe(text);
});
