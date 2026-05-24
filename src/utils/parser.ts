import { marked } from 'marked';
import hljs from 'highlight.js';
import type { Slide } from '../types';

/**
 * Configure marked with highlight.js for code syntax highlighting.
 */
marked.setOptions({
  gfm: true,
  breaks: false,
});

/**
 * Custom renderer that uses highlight.js for code blocks.
 */
const renderer = new marked.Renderer();
renderer.code = function (code: string, infostring: string | undefined) {
  const lang = (infostring && hljs.getLanguage(infostring))
    ? infostring
    : 'plaintext';
  const highlighted = hljs.highlight(code.replace(/\n$/, ''), { language: lang }).value;
  return `<pre><code class="hljs language-${lang}">${highlighted}</code></pre>`;
};

marked.use({ renderer });

/**
 * Parse a markdown string into an array of Slide objects.
 * Slides are separated by `---` on its own line.
 * Speaker notes are separated from slide content by `???` on its own line.
 */
export function parseMarkdown(markdown: string): Slide[] {
  const rawSlides = markdown.split(/\n^---\s*$/m);

  return rawSlides
    .map((raw) => {
      const trimmed = raw.trim();
      if (!trimmed) return null;

      // Split on ??? for speaker notes
      const parts = trimmed.split(/\n^\?\?\?\s*$/m);
      const content = (parts[0] || '').trim();
      const notes = (parts[1] || '').trim();

      // Render markdown content to HTML
      const html = marked.parse(content) as string;

      return { content, html, notes };
    })
    .filter((slide): slide is Slide => slide !== null);
}

/**
 * Render a single markdown string to HTML (used for notes rendering).
 */
export function renderMarkdown(markdown: string): string {
  return marked.parse(markdown) as string;
}
