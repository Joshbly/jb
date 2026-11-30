import { ImageResponse } from "next/og";
import { postBySlug, posts } from "@/content/posts";
import { site } from "@/content/site";
import { formatDate } from "@/lib/time";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export default async function OpenGraphImage({ params }: Props) {
  const { slug } = await params;
  const post = postBySlug[slug];
  const title = post?.title ?? site.name;
  const subtitle = post?.excerpt ?? site.description;
  const dateLabel = post ? `${formatDate(post.date)} · ${post.readTime} read` : site.tagline;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#f2f0e9",
        color: "#1a1a1a",
        padding: "58px 68px",
        border: "3px solid #1a1a1a",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontFamily: "monospace",
          fontSize: 18,
          letterSpacing: 3,
          textTransform: "uppercase",
        }}
      >
        <span>JoshBlyskal.com</span>
        <span style={{ color: "#c03015" }}>{dateLabel}</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", maxWidth: 1020 }}>
        <div
          style={{
            width: 86,
            height: 5,
            background: "#c03015",
            marginBottom: 28,
          }}
        />
        <div
          style={{
            fontFamily: "Georgia, serif",
            fontSize: 92,
            fontStyle: "italic",
            lineHeight: 0.98,
            letterSpacing: -3,
          }}
        >
          {title}
        </div>
        <div
          style={{
            marginTop: 26,
            fontFamily: "Georgia, serif",
            fontSize: 28,
            lineHeight: 1.38,
            color: "#333333",
            maxWidth: 960,
          }}
        >
          {subtitle}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: "2px solid #1a1a1a",
          paddingTop: 24,
          fontFamily: "monospace",
          fontSize: 16,
          letterSpacing: 1.5,
          textTransform: "uppercase",
        }}
      >
        <span>{site.name} · Head of Insights at Profound</span>
        <span style={{ color: "#c03015" }}>joshblyskal.com/blog/{slug}</span>
      </div>
    </div>,
    size,
  );
}
