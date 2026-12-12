import { buildArticleShareContent } from '../share';

const article = {
  title: 'Artemis III crew named',
  url: 'https://example.com/artemis',
  news_site: 'NASA',
};

describe('buildArticleShareContent', () => {
  it('puts the link in the message on Android, which ignores url', () => {
    expect(buildArticleShareContent(article, 'android')).toEqual({
      title: 'Artemis III crew named',
      message: 'Artemis III crew named (via NASA)\n\nhttps://example.com/artemis',
    });
  });

  it('uses the url field on iOS so the link is not shown twice', () => {
    expect(buildArticleShareContent(article, 'ios')).toEqual({
      title: 'Artemis III crew named',
      message: 'Artemis III crew named (via NASA)',
      url: 'https://example.com/artemis',
    });
  });

  it('cleans HTML entities out of the headline', () => {
    const content = buildArticleShareContent(
      { ...article, title: 'SpaceX &amp; NASA' },
      'android',
    );
    expect(content.title).toBe('SpaceX & NASA');
  });
});
