import Link from "next/link";
import { Reveal } from "@/components/shared/Reveal";
import { DisplayH2, Section } from "@/components/shared/Section";

const b2aHighlights = [
  {
    figure: "$0.63",
    detail: "Cost of one human work-year of product reading (25M tokens) on GPT-5 Mini today",
  },
  {
    figure: "86.6%",
    detail: "Paired generic prompts on Instinct that locked onto the exact same winning brand",
  },
  {
    figure: "80.0%",
    detail: "Categories where adding a single real buyer constraint flipped the winning brand",
  },
  {
    figure: "+84%",
    detail: "Jump in technical documentation citations when ChatGPT raised search fanout 70%",
  },
] as const;

export function B2aFeature() {
  return (
    <Section id="b2a" layout="split">
      <Reveal>
        <div className="lg:sticky lg:top-32">
          <p className="font-mono text-xs uppercase tracking-widest text-foreground/50">
            Nov 30, 2026 · 17 min
          </p>
          <DisplayH2 className="mt-3 mb-6 md:text-5xl">
            <Link href="/blog/b2a-marketing" className="transition-colors hover:text-accent">
              B2A Marketing
            </Link>
          </DisplayH2>
          <p className="mb-5 max-w-md font-body text-lg leading-relaxed text-foreground/85">
            By 2029, the majority of considered purchases, across both consumer retail and B2B
            software, will happen without a human ever visiting your website, reading a review, or
            looking at a checkout screen.
          </p>
          <p className="mb-8 max-w-md font-body text-lg leading-relaxed text-foreground/75">
            Once people hand off the buying itself, the person using your product is no longer the
            one choosing it. A new category of marketing is forming directly in front of B2B and
            B2C, and it is going to become larger than both of them: B2A, or business-to-agent
            marketing.
          </p>
          <Link
            href="/blog/b2a-marketing"
            className="font-mono text-xs uppercase tracking-widest underline decoration-accent/60 underline-offset-4 transition-colors hover:text-accent"
          >
            Read B2A Marketing →
          </Link>
        </div>
      </Reveal>

      <Reveal>
        <div>
          <dl className="grid grid-cols-1 border-t border-l border-foreground/20 sm:grid-cols-2">
            {b2aHighlights.map((item) => (
              <div key={item.figure} className="border-r border-b border-foreground/20 p-6">
                <dd className="font-display text-3xl font-medium tabular-nums text-accent md:text-4xl">
                  {item.figure}
                </dd>
                <dt className="mt-2 font-body text-sm leading-relaxed text-foreground/75">
                  {item.detail}
                </dt>
              </div>
            ))}
          </dl>

          <div className="mt-8 max-w-2xl space-y-5 font-body text-base leading-relaxed text-foreground/80 md:text-lg">
            <p>
              When Meta turned on Muse in September across just the US and Canada, more than 10
              million people set up a personal agent in six weeks. Around the same week, an
              invite-only startup called Instinct, with nothing to use except a phone number you
              text on iMessage, quietly crossed $1 billion in annualized purchase volume. On Black
              Friday, agentic spending on Stripe doubled in a single week.
            </p>
            <p>
              At Profound, we ran 1,781 live shopping tasks through Instinct across nearly three
              hundred categories and tracked 3.26 million ChatGPT citations across OpenAI&apos;s
              fanout jump to see what happens when the buyer shows up with more compute than the
              seller spent making the pitch.
            </p>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
