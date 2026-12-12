import type { ShareContent } from 'react-native';
import type { ArticleSummary } from '../types';
import { cleanText } from './articles';

type SharePlatform = 'ios' | 'android' | string;


export function buildArticleShareContent(
  article: Pick<ArticleSummary, 'title' | 'url' | 'news_site'>,
  platform: SharePlatform,
): ShareContent {
  const title = cleanText(article.title);
  const headline = `${title} (via ${article.news_site})`;

  if (platform === 'ios') {
    return { title, message: headline, url: article.url };
  }
  return { title, message: `${headline}\n\n${article.url}` };
}
