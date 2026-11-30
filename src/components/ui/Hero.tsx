import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

const HERO_LINKS = [
  { href: "/research", label: "Research" },
  { href: "/research/findings", label: "Findings" },
  { href: "/research/what-is-answer-engine-optimization", label: "What is AEO?" },
  { href: "/speaking", label: "Speaking" },
] as const;

export function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      <div className="flex min-h-screen w-full flex-col lg:flex-row">
        <div className="relative h-[36svh] w-full shrink-0 overflow-hidden border-b-2 border-foreground bg-foreground/10 lg:h-auto lg:min-h-screen lg:w-[42%] lg:border-r-2 lg:border-b-0">
          {/* unoptimized: serve the original file, never a recompressed copy */}
          <Image
            src={site.headshot}
            alt={`Portrait of ${site.name}`}
            fill
            unoptimized
            className="object-cover object-[center_30%] lg:object-bottom"
            priority
            fetchPriority="high"
          />
        </div>

        <div className="relative z-20 flex min-h-[64svh] w-full flex-1 items-center bg-background px-6 py-14 md:px-10 lg:min-h-screen lg:w-[58%] lg:px-12 lg:py-24 xl:px-20">
          <div className="w-full max-w-3xl">
            <h1 className="font-display text-hero-name font-normal leading-[0.92] tracking-tight">
              {site.name}
            </h1>
            <p className="mt-6 max-w-2xl font-display text-2xl font-normal italic leading-snug md:text-3xl">
              I make brands visible in AI search.
            </p>
            <p className="mt-7 max-w-xl font-body text-lg leading-relaxed text-foreground/80 lg:text-xl">
              I&apos;m {site.role} at{" "}
              <a
                href={site.employer.url}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-accent transition-colors hover:bg-accent hover:text-background"
              >
                {site.employer.name}
              </a>
              , which I joined as its second employee. I compare how ChatGPT, Claude, Gemini, and
              Google AI products research products, resolve brand identity, and decide which brands
              appear in an answer.
            </p>
            <p className="mt-5 max-w-xl font-body text-lg leading-relaxed text-foreground/80 lg:text-xl">
              I use research drawn from Profound&apos;s proprietary datasets—more than 10 billion AI
              citations and 1.5 billion real user prompts—to map the questions, product facts, and
              public pages that determine whether a brand appears. The{" "}
              <Link
                href="/research/findings"
                className="border-b border-accent transition-colors hover:bg-accent hover:text-background"
              >
                published findings
              </Link>{" "}
              include the samples and limitations I can share publicly.
            </p>

            <Link
              href="/blog/b2a-marketing"
              className="group mt-8 block max-w-xl border-l-2 border-accent bg-foreground/[0.03] py-3.5 pr-4 pl-5 transition-colors hover:bg-foreground/[0.06]"
            >
              <span className="block font-mono text-[11px] uppercase tracking-widest text-foreground/50">
                Nov 30, 2026, 17 min read
              </span>
              <span className="mt-1 block font-display text-2xl font-normal italic leading-snug text-foreground transition-colors group-hover:text-accent">
                B2A Marketing →
              </span>
              <span className="mt-1 block font-body text-sm leading-relaxed text-foreground/75 sm:text-base">
                A new category of marketing is forming directly in front of B2B and B2C, and it is
                going to become larger than both of them.
              </span>
            </Link>

            <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs uppercase tracking-widest">
              {HERO_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group flex items-center gap-3 py-1 transition-colors hover:text-accent"
                >
                  <span className="h-px w-4 bg-foreground transition-colors group-hover:bg-accent" />
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
