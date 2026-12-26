import type { BlogPost } from "@/lib/blogs/types";
import { routes } from "@/lib/routes";
import { absoluteUrl, siteConfig } from "@/lib/site";

export function BlogStructuredData({ post }: { post: BlogPost }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": absoluteUrl(routes.blogPost(post.slug)),
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    inLanguage: "en",
    keywords: post.tags.join(", ") || undefined,
    mainEntityOfPage: absoluteUrl(routes.blogPost(post.slug)),
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
