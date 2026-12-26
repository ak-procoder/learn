import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { EmptyBlog, PostList } from "@/features/blog/post-list";
import { blogRepository } from "@/lib/blogs";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on building software, studying computer science, and the projects behind ProCoder Learning.",
  alternates: { canonical: routes.blogs },
};

export default async function BlogPage() {
  const posts = await blogRepository.getPosts();

  return (
    <Container size="narrow" className="py-12 sm:py-16">
      <header>
        <p className="text-sm font-medium text-accent-text">Blog</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          Notes from the keyboard.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          Writing about building software, studying computer science, and the projects behind these courses.
        </p>
      </header>
      <div className="mt-12">{posts.length > 0 ? <PostList posts={posts} /> : <EmptyBlog />}</div>
    </Container>
  );
}
