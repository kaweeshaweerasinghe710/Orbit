import type { Article, ArticlesPage } from '../../types';
import { getNextOffset } from '../../api/newsApi';
import {
  cleanText,
  flattenUniqueArticles,
  formatPublishedDate,
} from '../articles';

const article = (id: number): Article => ({
  id,
  title: `Article ${id}`,
  authors: [],
  url: `https://example.com/${id}`,
  image_url: null,
  news_site: 'NASA',
  summary: '',
  published_at: '2026-11-30T12:00:00Z',
  updated_at: '2026-11-30T12:00:00Z',
  featured: false,
});

const page = (ids: number[], next: string | null = 'next'): ArticlesPage => ({
  count: 100,
  next,
  previous: null,
  results: ids.map(article),
});

describe('flattenUniqueArticles', () => {
  it('returns an empty list before any page has loaded', () => {
    expect(flattenUniqueArticles(undefined)).toEqual([]);
  });

  it('joins pages in order', () => {
    const ids = flattenUniqueArticles([page([5, 4]), page([3, 2])]).map(a => a.id);
    expect(ids).toEqual([5, 4, 3, 2]);
  });

  it('drops an article repeated across pages when the feed shifts', () => {
    // A new article was published between requests, so 4 appears twice.
    const ids = flattenUniqueArticles([page([6, 5, 4]), page([4, 3, 2])]).map(a => a.id);
    expect(ids).toEqual([6, 5, 4, 3, 2]);
  });
});

describe('getNextOffset', () => {
  it('advances by the page size while the API reports more pages', () => {
    expect(getNextOffset(page([1]), 0, 10)).toBe(10);
    expect(getNextOffset(page([1]), 30, 10)).toBe(40);
  });

  it('stops on the last page', () => {
    expect(getNextOffset(page([1], null), 30, 10)).toBeUndefined();
  });
});

describe('cleanText', () => {
  // Built from char codes so the test data is unambiguous.
  const garbledEllipsis = String.fromCharCode(0xe2, 0x20ac, 0xa6);
  const garbledApostrophe = String.fromCharCode(0xe2, 0x20ac, 0x2122);

  it('repairs mis-encoded punctuation', () => {
    expect(cleanText(`It${garbledApostrophe}s here${garbledEllipsis}`)).toBe(
      'It’s here…',
    );
  });

  it('decodes HTML entities', () => {
    expect(cleanText('Moon &amp; Mars&#8230;')).toBe('Moon & Mars…');
  });

  it('removes the WordPress "appeared first on" footer', () => {
    expect(
      cleanText(
        'Falcon 9 launches.\nThe post Launch Preview appeared first on NASASpaceFlight.com.',
      ),
    ).toBe('Falcon 9 launches.');
  });

  it('handles missing text', () => {
    expect(cleanText(null)).toBe('');
  });
});

describe('formatPublishedDate', () => {
  it('formats ISO dates as day month year (local time)', () => {
    expect(formatPublishedDate('2026-11-30T12:00:00Z')).toBe('30 Nov 2026');
  });

  it('returns an empty string for invalid input', () => {
    expect(formatPublishedDate('not a date')).toBe('');
  });
});
