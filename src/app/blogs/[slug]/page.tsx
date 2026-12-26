import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BlogStructuredData } from "@/components/seo/blog-structured-data";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Container } from "@/components/ui/container";
import { PostMeta } from "@/features/blog/post-list";
import { LessonMarkdown } from "@/features/markdown/lesson-markdown";
import { blogRepository } from "@/lib/blogs";
import { routes } from "@/lib/routes";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

// Static export needs the full list up front; an empty blog simply exports none.
export const dynamicParams = false;

// `output: export` fails on an empty list, so an empty blog exports one placeholder
// that resolves to no post and renders the 404 view (noindex, not in the sitemap).
const EMPTY_BLOG_PLACEHOLDER = "no-posts-yet";

export async function generateStaticParams() {
  const posts = await blogRepository.getPosts();
  return posts.length > 0 ? posts.map((post) => ({ slug: post.slug })) : [{ slug: EMPTY_BLOG_PLACEHOLDER }];
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await blogRepository.getPost(slug);
  if (!post) return { robots: { index: false } };

  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: routes.blogPost(slug) },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.summary,
      url: routes.blogPost(slug),
      publishedTime: post.date,
      tags: post.tags,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await blogRepository.getPost(slug);
  if (!post) notFound();

  return (
    <Container size="narrow" className="py-10 sm:py-14">
      <BlogStructuredData post={post} />
      <Breadcrumb items={[{ label: "Blog", href: routes.blogs }, { label: post.title }]} />
      <article className="mt-8">
        <header>
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{post.title}</h1>
          <div className="mt-4">
            <PostMeta post={post} />
          </div>
          {post.tags.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tags">
              {post.tags.map((tag) => (
                <li key={tag}>
                  <Badge>{tag}</Badge>
                </li>
              ))}
            </ul>
          )}
        </header>
        <LessonMarkdown markdown={post.markdown} anchorHeadings className="mt-10" />
      </article>
    </Container>
  );
}
