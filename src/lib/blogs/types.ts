export interface BlogPostSummary {
  slug: string;
  title: string;
  summary: string;
  /** ISO calendar date (YYYY-MM-DD). */
  date: string;
  tags: string[];
  readingMinutes: number;
}

export interface BlogPost extends BlogPostSummary {
  markdown: string;
}

export interface BlogRepository {
  /** Published posts, newest first. */
  getPosts(): Promise<BlogPostSummary[]>;
  getPost(slug: string): Promise<BlogPost | undefined>;
}
