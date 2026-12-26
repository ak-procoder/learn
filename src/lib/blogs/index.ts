import { cache } from "react";

import { FileSystemBlogRepository } from "./blog-repository";
import type { BlogPost, BlogPostSummary, BlogRepository } from "./types";

/** Memoises repository reads per render pass so metadata and page share one parse. */
class CachedBlogRepository implements BlogRepository {
  readonly getPosts: () => Promise<BlogPostSummary[]>;
  readonly getPost: (slug: string) => Promise<BlogPost | undefined>;

  constructor(inner: BlogRepository) {
    this.getPosts = cache(() => inner.getPosts());
    this.getPost = cache((slug: string) => inner.getPost(slug));
  }
}

/** Composition root: the only place that chooses the concrete blog repository. */
export const blogRepository: BlogRepository = new CachedBlogRepository(new FileSystemBlogRepository());
