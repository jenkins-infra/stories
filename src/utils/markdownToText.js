import { remark } from 'remark';

const BLOCK_CONTAINERS = ['root', 'blockquote', 'list', 'listItem'];

const nodeToText = node => {
  if (node.type === 'html') return '';
  if (node.type === 'break') return ' ';
  if (node.value !== undefined) return node.value;

  return (node.children ?? [])
    .map(nodeToText)
    .join(BLOCK_CONTAINERS.includes(node.type) ? ' ' : '');
};

// Returns the text a reader sees, without markup, link URLs or escapes.
export const markdownToText = markdown =>
  nodeToText(remark().parse(markdown)).replace(/\s+/g, ' ').trim();
