import type { Article, ArticlesPage } from '../types';

export function flattenUniqueArticles(
  pages: readonly ArticlesPage[] | undefined,
): Article[] {
  if (!pages) {
    return [];
  }
  const seen = new Set<number>();
  const result: Article[] = [];
  for (const page of pages) {
    for (const article of page.results) {
      if (!seen.has(article.id)) {
        seen.add(article.id);
        result.push(article);
      }
    }
  }
  return result;
}

const MOJIBAKE: Record<string, string> = {
  '\u00e2\u20ac\u00a6': '\u2026', // …
  '\u00e2\u20ac\u2122': '\u2019', // ’
  '\u00e2\u20ac\u02dc': '\u2018', // ‘
  '\u00e2\u20ac\u0153': '\u201c', // “
  '\u00e2\u20ac\u009d': '\u201d', // ”
  '\u00e2\u20ac\u201c': '\u2013', // –
  '\u00e2\u20ac\u201d': '\u2014', // —
  '\u00c2\u00a0': ' ', // non-breaking space
};

const HTML_ENTITIES: Record<string, string> = {
  '&amp;': '&',
  '&quot;': '"',
  '&#039;': "'",
  '&#8217;': '’',
  '&#8216;': '‘',
  '&#8220;': '“',
  '&#8221;': '”',
  '&#8230;': '…',
  '&nbsp;': ' ',
};

const replaceAll = (text: string, map: Record<string, string>) =>
  Object.entries(map).reduce(
    (acc, [from, to]) => acc.split(from).join(to),
    text,
  );

// Matches the WordPress RSS footer, e.g. "The post X appeared first on Y.
const RSS_FOOTER = /\s*The post .+ appeared first on .+$/s;

// Cleans API text for display: fixes encoding, entities and RSS footers
export function cleanText(text: string | null | undefined): string {
  if (!text) {
    return '';
  }
  return replaceAll(replaceAll(text, MOJIBAKE), HTML_ENTITIES)
    .replace(RSS_FOOTER, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// "30 Nov 2026" — falls back to an empty string for invalid dates
export function formatPublishedDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return '';
  }
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
