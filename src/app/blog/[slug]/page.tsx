import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { SubpageNav } from "@/components/layout/SubpageNav";
import { Signature } from "@/components/ui/Signature";
import { postBySlug, posts } from "@/content/posts";
import { site } from "@/content/site";
import { blogPostJsonLd } from "@/lib/seo";
import { formatDate } from "@/lib/time";

export const dynamicParams = false;

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = postBySlug[slug];
  if (!post) {
    return {};
  }

  const postUrl = `${site.url}/blog/${post.slug}`;

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: postUrl },
    authors: [{ name: site.name, url: `${site.url}/about` }],
    openGraph: {
      title: post.title,
      description: post.description,
      url: postUrl,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.date,
      authors: [site.name],
      images: [{ url: post.image, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [post.image],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = postBySlug[slug];
  if (!post) {
    notFound();
  }
  const Body = post.Body;

  return (
    <div className="min-h-screen bg-background">
      <main>
        <header className="px-6 pt-6">
          <div className="mx-auto max-w-4xl">
            <SubpageNav />
          </div>
        </header>

        <article className="py-20 md:py-24">
          <script
            type="application/ld+json"
            // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD requires inline serialization from static post metadata
            dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostJsonLd(post)) }}
          />
          <div className="mx-auto max-w-4xl px-6">
            <header className="mb-16 border-b-2 border-foreground pb-10">
              <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <Link
                  href="/"
                  className="font-mono text-xs uppercase tracking-widest transition-colors hover:text-accent"
                >
                  ← {site.name}
                </Link>
                <div className="flex flex-col font-mono text-xs uppercase tracking-widest text-foreground/50 sm:items-end">
                  <span>
                    {formatDate(post.date)}, {post.readTime} read
                  </span>
                  <span className="mt-1">By {site.name}</span>
                </div>
              </div>
              <h1 className="max-w-3xl font-display text-4xl font-normal italic leading-tight text-foreground md:text-6xl">
                {post.title}
              </h1>
            </header>

            <Body />

            <div className="mt-24 flex items-end justify-between border-t-2 border-foreground/20 pt-8">
              <Signature />
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
