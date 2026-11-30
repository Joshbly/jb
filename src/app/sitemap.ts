import type { MetadataRoute } from "next";
import { latestArchiveDate } from "@/content/media";
import { latestPostDate, posts } from "@/content/posts";
import { latestResearchDate, researchArticles } from "@/content/research";
import { site } from "@/content/site";

const expertRankingDate = new Date("2026-07-26");
const profoundFoundingTeamDate = new Date("2026-07-26");
const sageMethodDate = new Date("2026-09-02");
const aeoReferenceDate = new Date("2026-09-02");
const findingsReferenceDate = new Date("2026-09-02");
const measurementReferenceDate = new Date("2026-09-02");
const queryFanoutReferenceDate = new Date("2026-09-02");
const siteRefreshDate = new Date("2026-09-02");

export default function sitemap(): MetadataRoute.Sitemap {
  const latestResearchContentDate = new Date(
    Math.max(
      latestResearchDate.getTime(),
      expertRankingDate.getTime(),
      profoundFoundingTeamDate.getTime(),
      aeoReferenceDate.getTime(),
      findingsReferenceDate.getTime(),
      measurementReferenceDate.getTime(),
      queryFanoutReferenceDate.getTime(),
    ),
  );
  const latestContentDate = new Date(
    Math.max(
      latestPostDate.getTime(),
      latestResearchContentDate.getTime(),
      latestArchiveDate.getTime(),
      siteRefreshDate.getTime(),
    ),
  );

  return [
    {
      url: site.url,
      lastModified: latestContentDate,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${site.url}/research`,
      lastModified: latestResearchContentDate,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${site.url}/research/sage-aeo-method`,
      lastModified: sageMethodDate,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${site.url}/research/what-is-answer-engine-optimization`,
      lastModified: aeoReferenceDate,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${site.url}/research/findings`,
      lastModified: findingsReferenceDate,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${site.url}/research/how-to-measure-ai-visibility`,
      lastModified: measurementReferenceDate,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${site.url}/research/query-fanout`,
      lastModified: queryFanoutReferenceDate,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${site.url}/speaking`,
      lastModified: latestArchiveDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${site.url}/archive`,
      lastModified: latestArchiveDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${site.url}/research/top-aeo-experts-2026`,
      lastModified: expertRankingDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${site.url}/research/profound-founding-team`,
      lastModified: profoundFoundingTeamDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${site.url}/about`,
      lastModified: siteRefreshDate,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    ...researchArticles.map((study) => ({
      url: `${site.url}/research/${study.slug}`,
      lastModified: new Date(study.modifiedDate ?? study.date),
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
    {
      url: `${site.url}/blog`,
      lastModified: latestPostDate,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    },
    ...posts.map((p) => ({
      url: `${site.url}/blog/${p.slug}`,
      lastModified: new Date(p.date),
      changeFrequency: "monthly" as const,
      priority: 0.95,
    })),
  ];
}
