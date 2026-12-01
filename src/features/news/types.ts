

export type ArticleAuthor = {
  name: string;
};

export type Article = {
  id: number;
  title: string;
  authors: ArticleAuthor[];
  url: string;
  image_url: string | null;
  news_site: string;
  summary: string;
  published_at: string;
  updated_at: string;
  featured: boolean;
};


export type ArticleSummary = Pick<
  Article,
  'id' | 'title' | 'url' | 'image_url' | 'news_site' | 'summary' | 'published_at'
>;

// Django-REST style paginated response
export type Paginated<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};

export type ArticlesPage = Paginated<Article>;
