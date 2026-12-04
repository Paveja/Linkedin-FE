export type Member = {
  id: number;
  email: string;
  name: string;
  headline: string;
  location: string;
  about: string;
};

export type Post = {
  id: number;
  body: string;
  createdAt: number;
  updatedAt: number;
  author: {
    id: number;
    name: string;
    headline: string;
  };
};

export type FeedPage = {
  items: Post[];
  page: number;
  limit: number;
  total: number;
  pages: number;
};
