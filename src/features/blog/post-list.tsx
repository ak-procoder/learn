import { Clock } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { formatPostDate } from "@/lib/blogs/format";
import type { BlogPostSummary } from "@/lib/blogs/types";
import { routes } from "@/lib/routes";

export function PostMeta({ post }: { post: BlogPostSummary }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
      <time dateTime={post.date}>{formatPostDate(post.date)}</time>
      <span className="inline-flex items-center gap-1">
        <Clock className="size-3.5" aria-hidden="true" />
        {post.readingMinutes} min read
      </span>
    </p>
  );
}

export function PostList({ posts }: { posts: readonly BlogPostSummary[] }) {
  return (
    <ul className="divide-y border-y">
      {posts.map((post) => (
        <li key={post.slug}>
          <article className="group relative py-8">
            <PostMeta post={post} />
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-balance">
              <Link
                href={routes.blogPost(post.slug)}
                className="after:absolute after:inset-0 group-hover:text-accent-text"
              >
                {post.title}
              </Link>
            </h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{post.summary}</p>
            {post.tags.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tags">
                {post.tags.map((tag) => (
                  <li key={tag}>
                    <Badge>{tag}</Badge>
                  </li>
                ))}
              </ul>
            )}
          </article>
        </li>
      ))}
    </ul>
  );
}

export function EmptyBlog() {
  return (
    <div className="rounded-2xl border border-dashed bg-surface p-8 text-center sm:p-12">
      <h2 className="text-xl font-semibold tracking-tight">First posts are on the way</h2>
      <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted-foreground">
        Notes on building software, studying computer science, and the projects behind these courses
        will appear here.
      </p>
      <Link
        href={routes.courses}
        className="mt-6 inline-flex text-sm font-medium text-accent-text underline-offset-4 hover:underline"
      >
        Browse the courses in the meantime
      </Link>
    </div>
  );
}
