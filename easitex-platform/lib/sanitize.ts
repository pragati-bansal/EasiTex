import DOMPurify from 'isomorphic-dompurify';

let hooked = false;
function ensureHook() {
  if (hooked) return;
  hooked = true;
  DOMPurify.addHook('afterSanitizeAttributes', (node) => {
    if (node.tagName === 'A') {
      node.setAttribute('rel', 'noopener noreferrer nofollow');
      node.setAttribute('target', '_blank');
    }
  });
}

const ALLOWED_TAGS = [
  'p',
  'br',
  'h2',
  'h3',
  'h4',
  'ul',
  'ol',
  'li',
  'blockquote',
  'strong',
  'em',
  'b',
  'i',
  'a',
  'code',
  'pre',
  'hr',
  'table',
  'thead',
  'tbody',
  'tr',
  'th',
  'td',
  'img',
  'figure',
  'figcaption',
];

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function inlineMarkdown(text: string): string {
  return escapeHtml(text)
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|mailto:[^\s)]+|\/[^\s)]*)\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}

/** Converts lightweight Markdown to HTML when content is authored without HTML tags. */
function markdownToHtml(md: string): string {
  const blocks = md.replace(/\r\n/g, '\n').split(/\n{2,}/);
  return blocks
    .map((raw) => {
      const block = raw.trim();
      if (!block) return '';
      if (block.startsWith('### ')) return `<h3>${inlineMarkdown(block.slice(4))}</h3>`;
      if (block.startsWith('## ')) return `<h2>${inlineMarkdown(block.slice(3))}</h2>`;
      if (block.startsWith('> ')) {
        const quote = block
          .split('\n')
          .map((line) => line.replace(/^>\s?/, ''))
          .join(' ');
        return `<blockquote><p>${inlineMarkdown(quote)}</p></blockquote>`;
      }
      const lines = block.split('\n');
      if (lines.every((l) => /^[-*]\s+/.test(l.trim()))) {
        const items = lines.map((l) => `<li>${inlineMarkdown(l.trim().replace(/^[-*]\s+/, ''))}</li>`).join('');
        return `<ul>${items}</ul>`;
      }
      if (lines.every((l) => /^\d+\.\s+/.test(l.trim()))) {
        const items = lines.map((l) => `<li>${inlineMarkdown(l.trim().replace(/^\d+\.\s+/, ''))}</li>`).join('');
        return `<ol>${items}</ol>`;
      }
      return `<p>${inlineMarkdown(lines.join(' '))}</p>`;
    })
    .filter(Boolean)
    .join('\n');
}

/** Rich HTML/Markdown sanitizer for article bodies. Only https/mailto/relative links and safe images survive. */
export function sanitizeHtml(dirty: string): string {
  ensureHook();
  const hasHtmlTags = /<\/?(?:p|h[1-6]|ul|ol|li|blockquote|div|table|figure|br|strong|em)\b/i.test(dirty);
  const normalized = hasHtmlTags ? dirty : markdownToHtml(dirty);
  return DOMPurify.sanitize(normalized, {
    ALLOWED_TAGS,
    ALLOWED_ATTR: ['href', 'title', 'src', 'alt', 'width', 'height'],
    ALLOWED_URI_REGEXP: /^(?:(?:https?|mailto):|[#/])/i,
    ALLOW_DATA_ATTR: false,
  });
}

/** Strips all markup. Use for external text or plain excerpts. */
export function sanitizeText(dirty: string, max = 500): string {
  const clean = DOMPurify.sanitize(dirty, { ALLOWED_TAGS: [], KEEP_CONTENT: true });
  const decoded = clean
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
  return decoded.length > max ? decoded.slice(0, max - 1) + '…' : decoded;
}
