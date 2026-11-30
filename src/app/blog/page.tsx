import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { SubpageNav } from "@/components/layout/SubpageNav";
import { ArchiveEntry } from "@/components/shared/ArchiveEntry";
import { Section } from "@/components/shared/Section";
import { posts } from "@/content/posts";
import { site } from "@/content/site";
import { formatDate } from "@/lib/time";

const title = "Writing";
const description =
  "Long-form essays and analysis by Josh Blyskal on AI agents, search, and B2A marketing.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${site.url}/blog` },
  openGraph: {
    title,
    description,
    url: `${site.url}/blog`,
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [site.ogImage],
  },
};

export default function BlogIndexPage() {
  return (
    <div className="min-h-screen bg-background">
      <main>
        <header className="px-6 pt-6">
          <div className="mx-auto max-w-7xl">
            <SubpageNav />
            <div className="py-24 md:py-32">
              <h1 className="max-w-4xl font-display text-hero-name font-normal leading-[0.9] tracking-tight">
                Writing
              </h1>
              <p className="mt-8 max-w-xl font-body text-lg leading-relaxed text-foreground/80 md:text-xl">
                Essays on autonomous buyers, retrieval, and business-to-agent marketing.
              </p>
            </div>
          </div>
        </header>

        <Section layout="narrow">
          {posts.map((post) => (
            <ArchiveEntry
              key={post.slug}
              sourceDetail={post.readTime}
              date={post.date}
              dateLabel={formatDate(post.date)}
              title={post.title}
              href={`/blog/${post.slug}`}
              description={post.excerpt}
            />
          ))}
        </Section>
      </main>
      <Footer />
    </div>
  );
}
