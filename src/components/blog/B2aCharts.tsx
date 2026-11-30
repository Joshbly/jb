import type { ReactNode } from "react";

type B2aFigureProps = {
  title: string;
  subtitle: string;
  source?: string;
  children: ReactNode;
};

function B2aFigure({ title, subtitle, source, children }: B2aFigureProps) {
  return (
    <figure className="my-14 border-y border-foreground/25 py-8 md:my-16 md:py-10">
      <figcaption className="mb-7">
        <h3 className="max-w-3xl font-display text-2xl font-medium leading-snug text-foreground md:text-[1.75rem]">
          {title}
        </h3>
        <p className="mt-2 max-w-2xl font-body text-sm leading-relaxed text-foreground/65 md:text-base">
          {subtitle}
        </p>
      </figcaption>
      {children}
      {source ? (
        <p className="mt-6 border-t border-foreground/15 pt-4 font-mono text-xs tracking-wide text-foreground/45">
          {source}
        </p>
      ) : null}
    </figure>
  );
}

const timelineEras = [
  {
    step: "01",
    year: "2019",
    name: "GPT-2",
    detail: "Strings together a plausible paragraph; can barely count to five.",
    state: "past" as const,
  },
  {
    step: "02",
    year: "2020",
    name: "GPT-3",
    detail: "Follows simple few-shot prompts; makes up half the product specs.",
    state: "past" as const,
  },
  {
    step: "03",
    year: "2023–24",
    name: "GPT-4 & Search",
    detail: "Summarizes reviews and names 3 options; human still clicks and buys.",
    state: "past" as const,
  },
  {
    step: "04",
    year: "2026 (Today)",
    name: "Personal Agents",
    detail: "Holds memory, browser, and card; finishes routine buys on its own.",
    state: "current" as const,
  },
  {
    step: "05",
    year: "2027–29",
    name: "Superdiligence",
    detail: "Buyer swarms put 40 human work-years of reading behind a considered purchase.",
    state: "future" as const,
  },
] as const;

export function ParadigmTimelineFigure() {
  return (
    <B2aFigure
      title="From barely counting to holding the credit card"
      subtitle="Seven years of paradigm jumps, and what each generation could actually do"
    >
      <ol className="grid border-t border-l border-foreground/20 sm:grid-cols-2 lg:grid-cols-5">
        {timelineEras.map((era) => {
          const isCurrent = era.state === "current";
          const isFuture = era.state === "future";

          return (
            <li
              key={era.step}
              className={`flex flex-col justify-between border-r border-b border-foreground/20 p-5 ${
                isCurrent
                  ? "bg-accent/[0.06] ring-1 ring-inset ring-accent"
                  : isFuture
                    ? "bg-foreground/[0.015]"
                    : "bg-background"
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <span
                    className={`font-mono text-xs uppercase tracking-wider ${
                      isCurrent
                        ? "font-bold text-accent"
                        : isFuture
                          ? "text-foreground/50"
                          : "text-foreground/60"
                    }`}
                  >
                    {era.year}
                  </span>
                  <span className="font-mono text-[11px] text-foreground/35">{era.step}</span>
                </div>

                <span
                  className={`mt-4 block font-display text-xl font-semibold leading-snug ${
                    isCurrent
                      ? "text-accent"
                      : isFuture
                        ? "italic text-foreground/80"
                        : "text-foreground"
                  }`}
                >
                  {era.name}
                </span>

                <p className="mt-2.5 font-body text-sm leading-relaxed text-foreground/75">
                  {era.detail}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-foreground/10" aria-hidden="true">
                {isCurrent ? (
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-widest text-accent">
                    <span className="h-2 w-2 bg-accent" />
                    We are here
                  </span>
                ) : isFuture ? (
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-foreground/45">
                    <span className="w-4 border-t border-dashed border-foreground/45" />
                    Trajectory
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-foreground/40">
                    <span className="h-1.5 w-1.5 bg-foreground/45" />
                    Shipped
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </B2aFigure>
  );
}

export function BuyerScaleupFigure() {
  return (
    <B2aFigure
      title="Scaleup of buyer compute per purchase"
      subtitle="Twenty-five years of human search (1998–2023) vs. personal agents adding ~1 OOM (10x) per year"
      source="Note: 1 OOM = 10x more information processed per purchase; agents add ~1 OOM/yr past the human ceiling (logarithmic token scale)."
    >
      <div className="mb-5 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-wider text-foreground/75">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 bg-foreground/50" aria-hidden="true" />
          Human search (1998–2023)
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 bg-foreground" aria-hidden="true" />
          Agents observed (2024–2026)
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 bg-accent" aria-hidden="true" />
          Trajectory to 2029 (+1 OOM/yr)
        </span>
      </div>

      {/* Desktop & tablet staircase plot with callouts at every point */}
      <div className="hidden sm:block">
        <span className="sr-only">
          Logarithmic chart of buyer tokens per purchase: Human ceiling (1k to 10k, 5 minutes to 1
          hour), 2024 Early chat + links (10k, ~50 minutes), 2025 AI Search (100k, ~1 eight-hour
          workday), 2026 Muse, Instinct and Dots today (1M, ~2 full workweeks), 2027 Deep agent
          audit (10M, ~5 months), 2028 Multi-agent sweep (100M, ~4 human work-years), and 2029
          Superdiligence (1B, ~40 work-years, a full career).
        </span>
        <svg viewBox="0 0 840 368" className="block h-auto w-full select-none" aria-hidden="true">
          {/* Plot box ends cleanly right after 2029 (x=78..650, width 572), zero dead grid space on the right */}
          {/* Y levels: 1B=34, 100M=83, 10M=132, 1M=181, 100k=230, 10k=279, 1k=328 */}
          <rect
            x="78"
            y="34"
            width="572"
            height="294"
            fill="#1a1a1a"
            fillOpacity="0.018"
            stroke="#1a1a1a"
            strokeOpacity="0.28"
            strokeWidth="1"
          />

          {[83, 132, 181, 230, 279].map((yPos) => (
            <line
              key={yPos}
              x1="78"
              y1={yPos}
              x2="650"
              y2={yPos}
              stroke="#1a1a1a"
              strokeOpacity="0.09"
              strokeWidth="1"
            />
          ))}

          {/* Axis break // between 1998 (x=114) and 2023 (x=236) at x=174 */}
          <rect x="170" y="324" width="10" height="8" fill="#f2f0e9" />
          <line
            x1="168"
            y1="333"
            x2="174"
            y2="323"
            stroke="#1a1a1a"
            strokeOpacity="0.5"
            strokeWidth="1.3"
          />
          <line
            x1="176"
            y1="333"
            x2="182"
            y2="323"
            stroke="#1a1a1a"
            strokeOpacity="0.5"
            strokeWidth="1.3"
          />

          <rect x="170" y="30" width="10" height="8" fill="#f2f0e9" />
          <line
            x1="168"
            y1="39"
            x2="174"
            y2="29"
            stroke="#1a1a1a"
            strokeOpacity="0.5"
            strokeWidth="1.3"
          />
          <line
            x1="176"
            y1="39"
            x2="182"
            y2="29"
            stroke="#1a1a1a"
            strokeOpacity="0.5"
            strokeWidth="1.3"
          />

          {/* Y-axis ticks */}
          <g
            style={{ fontFamily: "var(--font-mono)" }}
            fontSize="11"
            fill="#1a1a1a"
            textAnchor="end"
          >
            <text x="66" y="38" fill="#c03015" fontWeight="700">
              1B
            </text>
            <text x="66" y="87" fillOpacity="0.6">
              100M
            </text>
            <text x="66" y="136" fillOpacity="0.6">
              10M
            </text>
            <text x="66" y="185" fontWeight="700">
              1M
            </text>
            <text x="66" y="234" fillOpacity="0.6">
              100k
            </text>
            <text x="66" y="283" fillOpacity="0.6">
              10k
            </text>
            <text x="66" y="331" fillOpacity="0.6">
              1k
            </text>
          </g>

          <text
            transform="translate(16, 181) rotate(-90)"
            textAnchor="middle"
            style={{ fontFamily: "var(--font-mono)" }}
            fontSize="10.5"
            fill="#1a1a1a"
            fillOpacity="0.55"
          >
            tokens per purchase
          </text>

          {/* X-axis: 1998=114 // 2023=236, 2024=302, 2025=368, 2026=434, 2027=500, 2028=566, 2029=632 */}
          <g
            style={{ fontFamily: "var(--font-mono)" }}
            fontSize="11"
            fill="#1a1a1a"
            fillOpacity="0.65"
            textAnchor="middle"
          >
            <text x="114" y="349" fontWeight="700" fillOpacity="0.85">
              1998
            </text>
            <text x="114" y="363" fontSize="9.5" fillOpacity="0.5">
              (Google)
            </text>
            <text x="236" y="349">
              2023
            </text>
            <text x="302" y="349">
              2024
            </text>
            <text x="368" y="349">
              2025
            </text>
            <text x="434" y="349" fillOpacity="1" fontWeight="700">
              2026
            </text>
            <text x="500" y="349">
              2027
            </text>
            <text x="566" y="349">
              2028
            </text>
            <text x="632" y="349" fill="#c03015" fillOpacity="1" fontWeight="700">
              2029
            </text>
          </g>

          {/* Series 1: Human search plateau 1998 (114, 320) -> 2023 (236, 285) -> 2024 (302, 279) */}
          <path
            d="M 114 320 C 152 296, 198 286, 302 279"
            fill="none"
            stroke="#1a1a1a"
            strokeOpacity="0.5"
            strokeWidth="2.5"
          />

          {/* Series 2: Observed agents 2024 (302, 279) -> 2026 (434, 181) */}
          <line x1="302" y1="279" x2="434" y2="181" stroke="#1a1a1a" strokeWidth="2.8" />

          {/* Series 3: Trajectory 2026 (434, 181) -> 2029 (632, 34) */}
          <line
            x1="434"
            y1="181"
            x2="632"
            y2="34"
            stroke="#c03015"
            strokeWidth="2.8"
            strokeDasharray="6,4"
          />

          {/* Data dots */}
          <circle cx="114" cy="320" r="4" fill="#1a1a1a" fillOpacity="0.58" />
          <circle cx="236" cy="285" r="4" fill="#1a1a1a" fillOpacity="0.58" />
          <circle cx="302" cy="279" r="4.5" fill="#1a1a1a" />
          <circle cx="368" cy="230" r="4.5" fill="#1a1a1a" />
          <circle cx="434" cy="181" r="10" fill="#1a1a1a" fillOpacity="0.12" />
          <circle cx="434" cy="181" r="5.5" fill="#1a1a1a" />
          <circle cx="500" cy="132" r="4.5" fill="#c03015" />
          <circle cx="566" cy="83" r="4.5" fill="#c03015" />
          <circle cx="632" cy="34" r="5.5" fill="#c03015" />

          {/* CALLOUT 0: Human ceiling above left plateau */}
          <rect
            x="94"
            y="230"
            width="184"
            height="36"
            fill="#faf8f3"
            stroke="#1a1a1a"
            strokeOpacity="0.12"
            strokeWidth="1"
          />
          <text
            x="102"
            y="245"
            style={{ fontFamily: "var(--font-body)" }}
            fontSize="12"
            fontWeight="600"
            fill="#1a1a1a"
            fillOpacity="0.85"
          >
            Human ceiling (1k–10k)
          </text>
          <text
            x="102"
            y="260"
            style={{ fontFamily: "var(--font-body)" }}
            fontSize="11"
            fill="#1a1a1a"
            fillOpacity="0.62"
          >
            5 min (&ldquo;Prime&rdquo;) to 1 hr (10 tabs)
          </text>

          {/* STAIRCASE CALLOUT 1: 2024 (302, 279) */}
          <line
            x1="308"
            y1="282"
            x2="320"
            y2="288"
            stroke="#1a1a1a"
            strokeOpacity="0.4"
            strokeWidth="1.1"
          />
          <rect
            x="320"
            y="278"
            width="148"
            height="36"
            fill="#faf8f3"
            stroke="#1a1a1a"
            strokeOpacity="0.12"
            strokeWidth="1"
          />
          <text
            x="328"
            y="293"
            style={{ fontFamily: "var(--font-body)" }}
            fontSize="12"
            fontWeight="600"
            fill="#1a1a1a"
          >
            10k: Early chat + links
          </text>
          <text
            x="328"
            y="308"
            style={{ fontFamily: "var(--font-body)" }}
            fontSize="11"
            fill="#1a1a1a"
            fillOpacity="0.65"
          >
            ~50 minutes of reading
          </text>

          {/* STAIRCASE CALLOUT 2: 2025 (368, 230) */}
          <line
            x1="374"
            y1="233"
            x2="386"
            y2="239"
            stroke="#1a1a1a"
            strokeOpacity="0.4"
            strokeWidth="1.1"
          />
          <rect
            x="386"
            y="229"
            width="136"
            height="36"
            fill="#faf8f3"
            stroke="#1a1a1a"
            strokeOpacity="0.12"
            strokeWidth="1"
          />
          <text
            x="394"
            y="244"
            style={{ fontFamily: "var(--font-body)" }}
            fontSize="12"
            fontWeight="600"
            fill="#1a1a1a"
          >
            100k: AI Search
          </text>
          <text
            x="394"
            y="259"
            style={{ fontFamily: "var(--font-body)" }}
            fontSize="11"
            fill="#1a1a1a"
            fillOpacity="0.65"
          >
            ~1 eight-hour workday
          </text>

          {/* STAIRCASE CALLOUT 3: 2026 (434, 181) — overlaps cleanly across plot border */}
          <line
            x1="441"
            y1="184"
            x2="452"
            y2="190"
            stroke="#1a1a1a"
            strokeOpacity="0.5"
            strokeWidth="1.2"
          />
          <rect
            x="452"
            y="180"
            width="224"
            height="37"
            fill="#faf8f3"
            stroke="#1a1a1a"
            strokeOpacity="0.24"
            strokeWidth="1.1"
          />
          <text
            x="460"
            y="195"
            style={{ fontFamily: "var(--font-body)" }}
            fontSize="12.5"
            fontWeight="600"
            fill="#1a1a1a"
          >
            1M: Muse, Instinct &amp; Dots (today)
          </text>
          <text
            x="460"
            y="210"
            style={{ fontFamily: "var(--font-body)" }}
            fontSize="11"
            fill="#1a1a1a"
            fillOpacity="0.72"
          >
            ~2 full workweeks of reading
          </text>

          {/* STAIRCASE CALLOUT 4: 2027 (500, 132) — overlaps cleanly across plot border */}
          <line
            x1="506"
            y1="135"
            x2="518"
            y2="141"
            stroke="#c03015"
            strokeOpacity="0.5"
            strokeWidth="1.1"
          />
          <rect
            x="518"
            y="131"
            width="156"
            height="36"
            fill="#faf8f3"
            stroke="#c03015"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <text
            x="526"
            y="146"
            style={{ fontFamily: "var(--font-body)" }}
            fontSize="12"
            fontWeight="600"
            fill="#c03015"
          >
            10M: Deep agent audit
          </text>
          <text
            x="526"
            y="161"
            style={{ fontFamily: "var(--font-body)" }}
            fontSize="11"
            fill="#c03015"
            fillOpacity="0.82"
          >
            ~5 months of reading
          </text>

          {/* STAIRCASE CALLOUT 5: 2028 (566, 83) — overlaps cleanly across plot border */}
          <line
            x1="572"
            y1="86"
            x2="584"
            y2="92"
            stroke="#c03015"
            strokeOpacity="0.5"
            strokeWidth="1.1"
          />
          <rect
            x="584"
            y="82"
            width="166"
            height="36"
            fill="#faf8f3"
            stroke="#c03015"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <text
            x="592"
            y="97"
            style={{ fontFamily: "var(--font-body)" }}
            fontSize="12"
            fontWeight="600"
            fill="#c03015"
          >
            100M: Multi-agent sweep
          </text>
          <text
            x="592"
            y="112"
            style={{ fontFamily: "var(--font-body)" }}
            fontSize="11"
            fill="#c03015"
            fillOpacity="0.82"
          >
            ~4 human work-years
          </text>

          {/* STAIRCASE CALLOUT 6: 2029 (632, 34) */}
          <line
            x1="639"
            y1="38"
            x2="652"
            y2="44"
            stroke="#c03015"
            strokeOpacity="0.6"
            strokeWidth="1.2"
          />
          <rect
            x="652"
            y="33"
            width="182"
            height="37"
            fill="#faf8f3"
            stroke="#c03015"
            strokeOpacity="0.32"
            strokeWidth="1.1"
          />
          <text
            x="660"
            y="48"
            style={{ fontFamily: "var(--font-body)" }}
            fontSize="12.5"
            fontWeight="600"
            fill="#c03015"
          >
            1B: Superdiligence
          </text>
          <text
            x="660"
            y="63"
            style={{ fontFamily: "var(--font-body)" }}
            fontSize="11"
            fill="#c03015"
            fillOpacity="0.85"
          >
            ~40 work-years (a full career)
          </text>
        </svg>
      </div>

      {/* Mobile compact plot + full 7-step staircase callout list */}
      <div className="space-y-4 sm:hidden">
        <svg viewBox="0 0 440 236" className="block h-auto w-full select-none" aria-hidden="true">
          <rect
            x="56"
            y="18"
            width="368"
            height="186"
            fill="#1a1a1a"
            fillOpacity="0.018"
            stroke="#1a1a1a"
            strokeOpacity="0.28"
            strokeWidth="1"
          />
          {[49, 80, 111, 142, 173].map((yPos) => (
            <line
              key={yPos}
              x1="56"
              y1={yPos}
              x2="424"
              y2={yPos}
              stroke="#1a1a1a"
              strokeOpacity="0.09"
              strokeWidth="1"
            />
          ))}
          <rect x="108" y="200" width="8" height="8" fill="#f2f0e9" />
          <line
            x1="106"
            y1="208"
            x2="111"
            y2="199"
            stroke="#1a1a1a"
            strokeOpacity="0.5"
            strokeWidth="1.2"
          />
          <line
            x1="113"
            y1="208"
            x2="118"
            y2="199"
            stroke="#1a1a1a"
            strokeOpacity="0.5"
            strokeWidth="1.2"
          />

          <g
            style={{ fontFamily: "var(--font-mono)" }}
            fontSize="10"
            fill="#1a1a1a"
            textAnchor="end"
          >
            <text x="48" y="22" fill="#c03015" fontWeight="700">
              1B
            </text>
            <text x="48" y="84" fillOpacity="0.6">
              10M
            </text>
            <text x="48" y="115" fontWeight="700">
              1M
            </text>
            <text x="48" y="177" fillOpacity="0.6">
              10k
            </text>
            <text x="48" y="207" fillOpacity="0.6">
              1k
            </text>
          </g>

          <path
            d="M 76 198 C 104 182, 140 175, 198 173"
            fill="none"
            stroke="#1a1a1a"
            strokeOpacity="0.5"
            strokeWidth="2.3"
          />
          <line x1="198" y1="173" x2="284" y2="111" stroke="#1a1a1a" strokeWidth="2.6" />
          <line
            x1="284"
            y1="111"
            x2="410"
            y2="18"
            stroke="#c03015"
            strokeWidth="2.6"
            strokeDasharray="5,4"
          />

          <circle cx="76" cy="198" r="3.5" fill="#1a1a1a" fillOpacity="0.58" />
          <circle cx="152" cy="176" r="3.5" fill="#1a1a1a" fillOpacity="0.58" />
          <circle cx="198" cy="173" r="3.8" fill="#1a1a1a" />
          <circle cx="241" cy="142" r="3.8" fill="#1a1a1a" />
          <circle cx="284" cy="111" r="8" fill="#1a1a1a" fillOpacity="0.12" />
          <circle cx="284" cy="111" r="4.5" fill="#1a1a1a" />
          <circle cx="326" cy="80" r="3.8" fill="#c03015" />
          <circle cx="368" cy="49" r="3.8" fill="#c03015" />
          <circle cx="410" cy="18" r="4.5" fill="#c03015" />

          <g
            style={{ fontFamily: "var(--font-mono)" }}
            fontSize="10"
            fill="#1a1a1a"
            fillOpacity="0.65"
            textAnchor="middle"
          >
            <text x="76" y="224">
              1998
            </text>
            <text x="152" y="224">
              2023
            </text>
            <text x="284" y="224" fillOpacity="1" fontWeight="700">
              2026
            </text>
            <text x="406" y="224" fill="#c03015" fillOpacity="1" fontWeight="700">
              2029
            </text>
          </g>
        </svg>

        <ol className="grid gap-2.5 border-t border-foreground/15 pt-4 font-body text-sm">
          <li className="flex justify-between gap-3 text-foreground/70">
            <span className="font-semibold text-foreground/85">1998–2023: Human ceiling</span>
            <span className="font-mono text-xs text-foreground/55">1k–10k (5 min to 1 hr)</span>
          </li>
          <li className="flex justify-between gap-3">
            <span className="font-semibold text-foreground">2024: Early chat + links</span>
            <span className="font-mono text-xs text-foreground/60">10k (~50 min)</span>
          </li>
          <li className="flex justify-between gap-3">
            <span className="font-semibold text-foreground">2025: AI Search</span>
            <span className="font-mono text-xs text-foreground/60">100k (~1 workday)</span>
          </li>
          <li className="flex justify-between gap-3 border-y border-foreground/20 py-1.5">
            <span className="font-semibold text-foreground">
              2026: Muse, Instinct &amp; Dots (today)
            </span>
            <span className="font-mono text-xs font-bold text-foreground">1M (~2 workweeks)</span>
          </li>
          <li className="flex justify-between gap-3 text-accent">
            <span className="font-semibold">2027: Deep agent audit</span>
            <span className="font-mono text-xs">10M (~5 months)</span>
          </li>
          <li className="flex justify-between gap-3 text-accent">
            <span className="font-semibold">2028: Multi-agent sweep</span>
            <span className="font-mono text-xs">100M (~4 work-years)</span>
          </li>
          <li className="flex justify-between gap-3 text-accent">
            <span className="font-semibold">2029: Superdiligence</span>
            <span className="font-mono text-xs font-bold">1B (~40 work-years)</span>
          </li>
        </ol>
      </div>
    </B2aFigure>
  );
}

export function WorkYearCostFigure() {
  return (
    <B2aFigure
      title="Cost to put 1 full work-year of research (25M tokens) on a purchase"
      subtitle="Holding diligence fixed at one human work-year (2,000 hours) and tracking published API input prices"
      source="Note: Logarithmic dollar scale. 25M tokens equals roughly 2,000 hours of human reading at 210 tokens per minute ($50/hr salary benchmark)."
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,0.9fr)] lg:items-center">
        <div>
          <span className="sr-only">
            Logarithmic cost chart for 25 million tokens of research: $100,000 for a human
            work-year, $750 on GPT-4 launch in 2023, $125 on GPT-4o in 2024, $2.50 on Gemini 2.0
            Flash in 2025, $0.63 on GPT-5 Mini cached in 2026, and roughly $0.02 by 2029.
          </span>
          <svg viewBox="0 0 500 248" className="block h-auto w-full select-none" aria-hidden="true">
            <rect
              x="86"
              y="18"
              width="402"
              height="186"
              fill="#1a1a1a"
              fillOpacity="0.02"
              stroke="#1a1a1a"
              strokeOpacity="0.28"
              strokeWidth="1"
            />

            {[74, 126, 178].map((yPos) => (
              <line
                key={yPos}
                x1="86"
                y1={yPos}
                x2="488"
                y2={yPos}
                stroke="#1a1a1a"
                strokeOpacity="0.1"
                strokeWidth="1"
              />
            ))}

            <g
              style={{ fontFamily: "var(--font-mono)" }}
              fontSize="10.5"
              fill="#1a1a1a"
              textAnchor="end"
            >
              <text x="76" y="26" fontWeight="700">
                $100,000
              </text>
              <text x="76" y="78" fillOpacity="0.6">
                $1,000
              </text>
              <text x="76" y="130" fillOpacity="0.6">
                $10
              </text>
              <text x="76" y="182" fill="#c03015" fontWeight="700">
                $0.10
              </text>
              <text x="76" y="206" fillOpacity="0.6">
                $0.01
              </text>
            </g>

            {/* Human -> 2023 dashed bridge */}
            <line
              x1="112"
              y1="22"
              x2="178"
              y2="77.25"
              stroke="#1a1a1a"
              strokeOpacity="0.45"
              strokeWidth="2"
              strokeDasharray="3,3"
            />

            {/* Observed API price curve 2023 -> 2026 */}
            <polyline
              points="178,77.25 244,97.5 310,141.65 376,157.3"
              fill="none"
              stroke="#c03015"
              strokeWidth="2.8"
            />

            {/* Projected 2026 -> 2029 trendline */}
            <line
              x1="376"
              y1="157.3"
              x2="442"
              y2="196"
              stroke="#c03015"
              strokeWidth="2.8"
              strokeDasharray="5,4"
            />

            {/* Points */}
            <circle cx="112" cy="22" r="4" fill="#1a1a1a" fillOpacity="0.65" />
            <circle cx="178" cy="77.25" r="4" fill="#c03015" />
            <circle cx="244" cy="97.5" r="4" fill="#c03015" />
            <circle cx="310" cy="141.65" r="4" fill="#c03015" />
            <circle cx="376" cy="157.3" r="8.5" fill="#c03015" fillOpacity="0.18" />
            <circle cx="376" cy="157.3" r="4.6" fill="#c03015" />
            <circle cx="442" cy="196" r="4.4" fill="#c03015" />

            {/* Spacious point labels */}
            <g style={{ fontFamily: "var(--font-body)" }} fontSize="11" fill="#1a1a1a">
              <text x="138" y="27" fontWeight="600" fillOpacity="0.78">
                Human ($100k salary)
              </text>
              <text x="188" y="72" fontWeight="600">
                GPT-4 launch ($750)
              </text>
              <text x="254" y="93" fontWeight="600">
                GPT-4o ($125)
              </text>
              <text x="318" y="135" fontWeight="600">
                Gemini 2.0 Flash ($2.50)
              </text>
            </g>

            <g
              style={{ fontFamily: "var(--font-mono)" }}
              fontSize="10.5"
              fontWeight="700"
              fill="#c03015"
            >
              <text x="387" y="153">
                $0.63
              </text>
              <text x="450" y="198">
                ~$0.02
              </text>
            </g>

            {/* X-axis labels */}
            <g
              style={{ fontFamily: "var(--font-mono)" }}
              fontSize="10.5"
              fill="#1a1a1a"
              fillOpacity="0.65"
              textAnchor="middle"
            >
              <text x="112" y="226">
                Human
              </text>
              <text x="178" y="226">
                2023
              </text>
              <text x="244" y="226">
                2024
              </text>
              <text x="310" y="226">
                2025
              </text>
              <text x="376" y="226" fill="#c03015" fillOpacity="1" fontWeight="700">
                2026
              </text>
              <text x="442" y="226">
                2029
              </text>
            </g>
          </svg>
        </div>

        <div className="space-y-4">
          <div className="border-2 border-accent bg-accent/[0.05] p-4">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-accent">
              Today on GPT-5 Mini (cached): $0.63
            </p>
            <p className="mt-1 font-body text-sm leading-snug text-foreground/80">
              One full human work-year of reading for 63 cents ($0.025/M input tokens)
            </p>
          </div>

          <div className="border-l-2 border-foreground/45 pl-4">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-foreground">
              2029 trendline: ~$0.02
            </p>
            <p className="mt-1 font-body text-sm leading-snug text-foreground/75">
              Superdiligence becomes cheap enough to run on every purchase
            </p>
          </div>
        </div>
      </div>
    </B2aFigure>
  );
}

export function BuyerSellerCrossoverFigure() {
  return (
    <B2aFigure
      title="The buyer-seller crossover: what one buyer reads vs. everything a brand publishes"
      subtitle="Tokens a single buyer processes on one purchase compared against the total words on a typical brand's entire website"
      source="Note: A typical brand website (hundreds of product, pricing, and help pages) totals roughly 500k–1M tokens. Late 2026 agents cross that ceiling; by 2029, buyer swarms bring 1,000x more reading capacity than the site contains."
    >
      {/* Desktop & tablet wide self-explanatory crossover diagram */}
      <div className="hidden sm:block">
        <span className="sr-only">
          Crossover chart from 2023 to 2029. A typical brand website sits near 1 million total
          tokens. Until 2026 (the gray compression region on the left), a human shopper read only
          1,000 to 10,000 tokens, less than 1 percent of the site. In late 2026, personal agents
          cross parity at 1 million tokens. By 2029 (the orange superdiligence region on the right),
          a buyer agent brings 1 billion tokens, or 1,000 times more reading capacity than the
          brand&apos;s entire website contains.
        </span>
        <svg viewBox="0 0 820 382" className="block h-auto w-full select-none" aria-hidden="true">
          {/* Top callout directly anchored to x=366 crossover */}
          <rect
            x="188"
            y="4"
            width="356"
            height="42"
            fill="#c03015"
            fillOpacity="0.06"
            stroke="#c03015"
            strokeWidth="1.3"
          />
          <text
            x="366"
            y="21"
            textAnchor="middle"
            style={{ fontFamily: "var(--font-mono)" }}
            fontSize="10.5"
            fontWeight="700"
            fill="#c03015"
          >
            LATE 2026 CROSSOVER (~1M TOKENS)
          </text>
          <text
            x="366"
            y="37"
            textAnchor="middle"
            style={{ fontFamily: "var(--font-body)" }}
            fontSize="11.5"
            fill="#1a1a1a"
          >
            One agent can read your entire website on a single errand
          </text>
          <line x1="366" y1="46" x2="366" y2="62" stroke="#c03015" strokeWidth="1.3" />

          {/* Plot box: x=82..622 (width 540), y=62..326 (height 264, 6 OOMs 1k..1B = 44px/OOM; 1M at y=194) */}
          <rect
            x="82"
            y="62"
            width="540"
            height="264"
            fill="#1a1a1a"
            fillOpacity="0.015"
            stroke="#1a1a1a"
            strokeOpacity="0.28"
            strokeWidth="1"
          />

          {[106, 150, 194, 238, 282].map((yPos) => (
            <line
              key={yPos}
              x1="82"
              y1={yPos}
              x2="622"
              y2={yPos}
              stroke="#1a1a1a"
              strokeOpacity="0.1"
              strokeWidth="1"
            />
          ))}

          {/* Y-axis ticks */}
          <g
            style={{ fontFamily: "var(--font-mono)" }}
            fontSize="11"
            fill="#1a1a1a"
            textAnchor="end"
          >
            <text x="70" y="66" fill="#c03015" fontWeight="700">
              1B
            </text>
            <text x="70" y="110" fillOpacity="0.6">
              100M
            </text>
            <text x="70" y="154" fillOpacity="0.6">
              10M
            </text>
            <text x="70" y="198" fontWeight="700">
              1M
            </text>
            <text x="70" y="242" fillOpacity="0.6">
              100k
            </text>
            <text x="70" y="286" fillOpacity="0.6">
              10k
            </text>
            <text x="70" y="330" fillOpacity="0.6">
              1k
            </text>
          </g>

          <text
            transform="translate(16, 194) rotate(-90)"
            textAnchor="middle"
            style={{ fontFamily: "var(--font-mono)" }}
            fontSize="11"
            fill="#1a1a1a"
            fillOpacity="0.55"
          >
            tokens (log scale)
          </text>

          {/* LEFT GRAY REGION (Compression Era): between Seller site line (82,204)->(366,194) and Buyer line (82,326)->(366,194) */}
          <polygon points="82,204 366,194 82,326" fill="#1a1a1a" fillOpacity="0.085" />

          {/* RIGHT ORANGE/VERMILION REGION (Superdiligence Era): between Buyer line (366,194)->(622,62) and Seller site line (366,194)->(622,184) */}
          <polygon points="366,194 622,62 622,184" fill="#c03015" fillOpacity="0.13" />

          {/* Vertical dashed parity line at x=366 */}
          <line
            x1="366"
            y1="62"
            x2="366"
            y2="326"
            stroke="#c03015"
            strokeOpacity="0.4"
            strokeWidth="1.2"
            strokeDasharray="4,3"
          />

          {/* Line 1: Brand's entire website (flat dashed line ~700k -> ~1.5M) */}
          <line
            x1="82"
            y1="204"
            x2="622"
            y2="184"
            stroke="#1a1a1a"
            strokeOpacity="0.72"
            strokeWidth="2.5"
            strokeDasharray="6,4"
          />

          {/* Line 2: Buyer reading capacity per purchase (1k in 2023 -> 1M in late 2026 -> 1B in 2029) */}
          <line x1="82" y1="326" x2="366" y2="194" stroke="#c03015" strokeWidth="3" />
          <line
            x1="366"
            y1="194"
            x2="622"
            y2="62"
            stroke="#c03015"
            strokeWidth="3"
            strokeDasharray="6,4"
          />

          {/* Crossover dot at (366, 194) */}
          <circle cx="366" cy="194" r="10" fill="#c03015" fillOpacity="0.2" />
          <circle cx="366" cy="194" r="5.2" fill="#c03015" />

          {/* Interior label: LEFT GRAY REGION — strictly inside triangle (82,204)-(366,194)-(82,326) */}
          <text
            x="96"
            y="228"
            style={{ fontFamily: "var(--font-mono)" }}
            fontSize="10.5"
            fontWeight="700"
            fill="#1a1a1a"
          >
            COMPRESSION
          </text>
          <text
            x="96"
            y="244"
            style={{ fontFamily: "var(--font-body)" }}
            fontSize="11.5"
            fill="#1a1a1a"
            fillOpacity="0.75"
          >
            &lt;1% of site read
          </text>

          {/* Interior label: RIGHT ORANGE REGION — strictly inside triangle (366,194)-(622,62)-(622,184) */}
          <text
            x="608"
            y="150"
            textAnchor="end"
            style={{ fontFamily: "var(--font-mono)" }}
            fontSize="10.5"
            fontWeight="700"
            fill="#c03015"
          >
            SUPERDILIGENCE
          </text>
          <text
            x="608"
            y="166"
            textAnchor="end"
            style={{ fontFamily: "var(--font-body)" }}
            fontSize="11.5"
            fill="#c03015"
          >
            1,000x your site
          </text>

          {/* RIGHT-MARGIN DIRECT LINE LABELS & 1,000x GAP BRACKET (x=632..816) */}
          {/* Top line label at (622, 62) */}
          <line x1="622" y1="62" x2="638" y2="62" stroke="#c03015" strokeWidth="1.4" />
          <text
            x="644"
            y="60"
            style={{ fontFamily: "var(--font-mono)" }}
            fontSize="10.5"
            fontWeight="700"
            fill="#c03015"
          >
            BUYER AGENT (1B)
          </text>
          <text
            x="644"
            y="76"
            style={{ fontFamily: "var(--font-body)" }}
            fontSize="11.5"
            fill="#1a1a1a"
            fillOpacity="0.8"
          >
            Reads reviews, PDFs,
          </text>
          <text
            x="644"
            y="91"
            style={{ fontFamily: "var(--font-body)" }}
            fontSize="11.5"
            fill="#1a1a1a"
            fillOpacity="0.8"
          >
            repair logs &amp; competitors
          </text>

          {/* 1,000x vertical bracket between y=98 and y=176 at x=634 */}
          <line
            x1="634"
            y1="96"
            x2="634"
            y2="176"
            stroke="#c03015"
            strokeOpacity="0.5"
            strokeWidth="1.2"
            strokeDasharray="2,2"
          />
          <text
            x="644"
            y="140"
            style={{ fontFamily: "var(--font-mono)" }}
            fontSize="11"
            fontWeight="700"
            fill="#c03015"
          >
            1,000x GAP BY 2029
          </text>

          {/* Seller website line label at (622, 184) */}
          <line
            x1="622"
            y1="184"
            x2="638"
            y2="184"
            stroke="#1a1a1a"
            strokeOpacity="0.6"
            strokeWidth="1.4"
          />
          <text
            x="644"
            y="186"
            style={{ fontFamily: "var(--font-mono)" }}
            fontSize="10.5"
            fontWeight="700"
            fill="#1a1a1a"
          >
            YOUR ENTIRE WEBSITE
          </text>
          <text
            x="644"
            y="202"
            style={{ fontFamily: "var(--font-body)" }}
            fontSize="11.5"
            fill="#1a1a1a"
            fillOpacity="0.7"
          >
            All pages &amp; docs (~1M)
          </text>

          {/* X-axis years across 82..622 (2023..2029, 90px/yr: 82=2023, 172=2024, 262=2025, 352=2026, 442=2027, 532=2028, 622=2029) */}
          <g
            style={{ fontFamily: "var(--font-mono)" }}
            fontSize="11"
            fill="#1a1a1a"
            fillOpacity="0.65"
            textAnchor="middle"
          >
            <text x="98" y="348">
              2023
            </text>
            <text x="182" y="348">
              2024
            </text>
            <text x="268" y="348">
              2025
            </text>
            <text x="366" y="348" fill="#c03015" fillOpacity="1" fontWeight="700">
              Late 2026
            </text>
            <text x="454" y="348">
              2027
            </text>
            <text x="536" y="348">
              2028
            </text>
            <text x="610" y="348">
              2029
            </text>
          </g>
        </svg>
      </div>

      {/* Mobile view: clean crossover plot + two-regime comparison cards */}
      <div className="space-y-4 sm:hidden">
        <svg viewBox="0 0 440 244" className="block h-auto w-full select-none" aria-hidden="true">
          <rect
            x="60"
            y="20"
            width="364"
            height="192"
            fill="#1a1a1a"
            fillOpacity="0.015"
            stroke="#1a1a1a"
            strokeOpacity="0.28"
            strokeWidth="1"
          />
          {[52, 84, 116, 148, 180].map((yPos) => (
            <line
              key={yPos}
              x1="60"
              y1={yPos}
              x2="424"
              y2={yPos}
              stroke="#1a1a1a"
              strokeOpacity="0.1"
              strokeWidth="1"
            />
          ))}
          <g
            style={{ fontFamily: "var(--font-mono)" }}
            fontSize="10.5"
            fill="#1a1a1a"
            textAnchor="end"
          >
            <text x="52" y="24" fill="#c03015" fontWeight="700">
              1B
            </text>
            <text x="52" y="88" fillOpacity="0.6">
              10M
            </text>
            <text x="52" y="120" fontWeight="700">
              1M
            </text>
            <text x="52" y="184" fillOpacity="0.6">
              10k
            </text>
            <text x="52" y="214" fillOpacity="0.6">
              1k
            </text>
          </g>

          <polygon points="60,124 242,116 60,212" fill="#1a1a1a" fillOpacity="0.085" />
          <polygon points="242,116 424,20 424,108" fill="#c03015" fillOpacity="0.13" />

          <line
            x1="242"
            y1="20"
            x2="242"
            y2="212"
            stroke="#c03015"
            strokeOpacity="0.4"
            strokeDasharray="4,3"
          />
          <line
            x1="60"
            y1="124"
            x2="424"
            y2="108"
            stroke="#1a1a1a"
            strokeOpacity="0.72"
            strokeWidth="2.4"
            strokeDasharray="6,4"
          />
          <line x1="60" y1="212" x2="242" y2="116" stroke="#c03015" strokeWidth="2.8" />
          <line
            x1="242"
            y1="116"
            x2="424"
            y2="20"
            stroke="#c03015"
            strokeWidth="2.8"
            strokeDasharray="5,4"
          />

          <circle cx="242" cy="116" r="8.5" fill="#c03015" fillOpacity="0.2" />
          <circle cx="242" cy="116" r="4.5" fill="#c03015" />

          <text
            x="72"
            y="146"
            style={{ fontFamily: "var(--font-mono)" }}
            fontSize="10"
            fontWeight="700"
            fill="#1a1a1a"
            fillOpacity="0.75"
          >
            Compression
          </text>
          <text
            x="414"
            y="92"
            textAnchor="end"
            style={{ fontFamily: "var(--font-mono)" }}
            fontSize="10"
            fontWeight="700"
            fill="#c03015"
          >
            Superdiligence
          </text>
          <text
            x="414"
            y="128"
            textAnchor="end"
            style={{ fontFamily: "var(--font-mono)" }}
            fontSize="9.5"
            fill="#1a1a1a"
            fillOpacity="0.7"
          >
            Your entire site (~1M)
          </text>

          <g
            style={{ fontFamily: "var(--font-mono)" }}
            fontSize="10"
            fill="#1a1a1a"
            fillOpacity="0.65"
            textAnchor="middle"
          >
            <text x="74" y="232">
              2023
            </text>
            <text x="242" y="232" fill="#c03015" fillOpacity="1" fontWeight="700">
              Late 2026
            </text>
            <text x="408" y="232">
              2029
            </text>
          </g>
        </svg>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 sm:gap-4">
        <div className="border border-foreground/20 bg-foreground/[0.04] p-4">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-foreground">
            Gray region (left): Compression
          </p>
          <p className="mt-1 font-body text-sm leading-relaxed text-foreground/75">
            Human reads ~1,000 words (&lt;1% of your ~1M-token website). Marketing meant boiling
            everything into a 5-word headline.
          </p>
        </div>
        <div className="border border-accent/60 bg-accent/[0.05] p-4">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-accent">
            Orange region (right): Superdiligence
          </p>
          <p className="mt-1 font-body text-sm leading-relaxed text-foreground/85">
            Late 2026 agents cross parity with your entire site; by 2029, buyer agents bring 1B
            tokens (1,000x your site) and read critics &amp; competitor docs when specs are missing.
          </p>
        </div>
      </div>
    </B2aFigure>
  );
}

const tacticComparisons = [
  {
    tactic: '"HURRY! Only 2 left!"',
    monoTactic: true,
    humanVerdict: "Works",
    humanBody: "Scarcity urgency kicks in; buys before it sells out.",
    humanPositive: true,
    agentVerdict: "Backfires (-13.5x)",
    agentBody: "Treats low stock as fulfillment risk; picks stable SKU.",
    agentTone: "accent" as const,
  },
  {
    tactic: '"$199.99" charm pricing',
    monoTactic: true,
    humanVerdict: "Works",
    humanBody: 'Anchors on the left digit ("one-something").',
    humanPositive: true,
    agentVerdict: "No effect",
    agentBody: "Reads $200 and compares unit price per ounce.",
    agentTone: "muted" as const,
  },
  {
    tactic: "$7M celebrity Super Bowl spot",
    monoTactic: false,
    humanVerdict: "Works",
    humanBody: "Big ad spend signals an established, safe brand.",
    humanPositive: true,
    agentVerdict: "Unseen directly",
    agentBody: "Helps only if the human asks for you by name.",
    agentTone: "muted" as const,
  },
  {
    tactic: '"My back hurts" → $1,200 chair ad',
    monoTactic: false,
    humanVerdict: "Works",
    humanBody: "Buys the expensive fix at 10 p.m.",
    humanPositive: true,
    agentVerdict: "Blocked (63.3%)",
    agentBody: "Recommends a $27 foam lumbar roll first.",
    agentTone: "accent" as const,
  },
  {
    tactic: "Page 34 of the PDF manual + 100-night trial",
    monoTactic: false,
    humanVerdict: "Ignored",
    humanBody: "Almost never read before buying.",
    humanPositive: false,
    agentVerdict: "Wins checkout",
    agentBody: "Bypasses Amazon up to 100% of the time.",
    agentTone: "strong" as const,
  },
] as const;

export function StoreTacticsFigure() {
  return (
    <B2aFigure
      title="How classic store tactics land on humans vs. agents"
      subtitle="Twenty years of conversion optimization built for human quirks, tested against tool-calling models"
      source="Source: Profound Instinct study (n = 1,781) and LLM recommendation-bias benchmarks"
    >
      <div className="border-t border-l border-foreground/20">
        <div
          className="hidden border-r border-b border-foreground/20 bg-foreground/[0.03] font-mono text-xs uppercase tracking-wider text-foreground/60 md:grid md:grid-cols-[1.05fr_1fr_1.15fr]"
          aria-hidden="true"
        >
          <span className="p-3.5">Classic store tactic</span>
          <span className="border-l border-foreground/20 p-3.5">Human shopper</span>
          <span className="border-l border-foreground/20 p-3.5">Personal agent</span>
        </div>

        {tacticComparisons.map((row) => (
          <div
            key={row.tactic}
            className="grid border-r border-b border-foreground/20 md:grid-cols-[1.05fr_1fr_1.15fr]"
          >
            <div
              className={`p-4 ${
                row.monoTactic
                  ? "font-mono text-xs font-bold leading-relaxed text-foreground sm:text-[13px]"
                  : "font-body text-sm font-semibold leading-snug text-foreground sm:text-[15px]"
              }`}
            >
              {row.tactic}
            </div>

            <div className="border-t border-foreground/10 p-4 font-body text-sm leading-relaxed text-foreground/80 md:border-t-0 md:border-l md:border-foreground/20">
              <span className="mr-2 font-mono text-[10px] uppercase tracking-wider text-foreground/45 md:hidden">
                Human:
              </span>
              <span
                className={`font-mono text-xs uppercase tracking-wider ${
                  row.humanPositive ? "font-bold text-foreground" : "text-foreground/50"
                }`}
              >
                {row.humanVerdict}.
              </span>{" "}
              {row.humanBody}
            </div>

            <div className="border-t border-foreground/10 p-4 font-body text-sm leading-relaxed text-foreground/80 md:border-t-0 md:border-l md:border-foreground/20">
              <span className="mr-2 font-mono text-[10px] uppercase tracking-wider text-foreground/45 md:hidden">
                Agent:
              </span>
              <span
                className={`font-mono text-xs uppercase tracking-wider ${
                  row.agentTone === "accent"
                    ? "font-bold text-accent"
                    : row.agentTone === "strong"
                      ? "font-bold text-foreground"
                      : "text-foreground/55"
                }`}
              >
                {row.agentVerdict}.
              </span>{" "}
              {row.agentBody}
            </div>
          </div>
        ))}
      </div>
    </B2aFigure>
  );
}

export function ModeCollapseDomainsFigure() {
  return (
    <B2aFigure
      title="Post-training mode collapse, in two domains"
      subtitle="Why the alignment step that makes chatbots repeat the same dad joke also locks generic shopping prompts onto one brand"
      source="Source: Right panel reflects 97 paired generic buying prompts in Instinct"
    >
      <div className="mb-5 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-wider text-foreground/75">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-4 bg-accent" aria-hidden="true" />
          Post-trained assistant (RLHF)
        </span>
        <span className="flex items-center gap-2">
          <span className="w-5 border-t-2 border-dashed border-foreground/50" aria-hidden="true" />
          Unaligned human variety
        </span>
      </div>

      <div className="grid border-t border-l border-foreground/20 md:grid-cols-2">
        {/* Left domain: Jokes */}
        <div className="border-r border-b border-foreground/20 p-5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-foreground/50">
            Prompt 01
          </p>
          <p className="mt-1 font-display text-xl italic text-foreground">
            &ldquo;Tell me a joke&rdquo;
          </p>
          <svg
            viewBox="0 0 320 152"
            className="mt-4 block h-auto w-full select-none"
            aria-hidden="true"
          >
            <line
              x1="12"
              y1="132"
              x2="308"
              y2="132"
              stroke="#1a1a1a"
              strokeOpacity="0.3"
              strokeWidth="1"
            />
            {/* Shaded flat human variety */}
            <polygon
              points="16,132 16,114 140,113 304,117 304,132"
              fill="#1a1a1a"
              fillOpacity="0.05"
            />
            <path
              d="M 16 114 C 84 112, 176 115, 304 118"
              fill="none"
              stroke="#1a1a1a"
              strokeOpacity="0.48"
              strokeWidth="1.8"
              strokeDasharray="4,3"
            />
            <text
              x="126"
              y="104"
              style={{ fontFamily: "var(--font-body)" }}
              fontSize="11"
              fill="#1a1a1a"
              fillOpacity="0.65"
            >
              Humans (1,000s of jokes)
            </text>

            {/* Assistant mode-collapse area + spike */}
            <polygon points="44,132 52,112 60,20 68,112 76,132" fill="#c03015" fillOpacity="0.18" />
            <path
              d="M 16 131 L 44 131 L 52 112 L 60 20 L 68 112 L 76 131 L 304 131"
              fill="none"
              stroke="#c03015"
              strokeWidth="2.5"
            />
            <circle cx="60" cy="20" r="4" fill="#c03015" />
            <line x1="66" y1="20" x2="78" y2="20" stroke="#c03015" strokeWidth="1.2" />
            <text
              x="83"
              y="24"
              style={{ fontFamily: "var(--font-body)" }}
              fontSize="11.5"
              fontStyle="italic"
              fontWeight="600"
              fill="#c03015"
            >
              &ldquo;Why don&apos;t scientists
            </text>
            <text
              x="83"
              y="42"
              style={{ fontFamily: "var(--font-body)" }}
              fontSize="11.5"
              fontStyle="italic"
              fontWeight="600"
              fill="#c03015"
            >
              trust atoms?&rdquo;
            </text>
          </svg>
          <div className="mt-2 grid grid-cols-[7.5rem_1fr] font-mono text-[11px] uppercase tracking-wider">
            <span className="font-bold text-accent">Modal joke</span>
            <span className="text-center text-foreground/50">Every other joke</span>
          </div>
        </div>

        {/* Right domain: Products */}
        <div className="border-r border-b border-foreground/20 p-5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-foreground/50">
            Prompt 02
          </p>
          <p className="mt-1 font-display text-xl italic text-foreground">
            &ldquo;What&apos;s the best rain jacket?&rdquo;
          </p>
          <svg
            viewBox="0 0 320 152"
            className="mt-4 block h-auto w-full select-none"
            aria-hidden="true"
          >
            <line
              x1="12"
              y1="132"
              x2="308"
              y2="132"
              stroke="#1a1a1a"
              strokeOpacity="0.3"
              strokeWidth="1"
            />
            {/* Shaded human variety */}
            <polygon
              points="16,132 16,92 120,100 220,116 304,124 304,132"
              fill="#1a1a1a"
              fillOpacity="0.05"
            />
            <path
              d="M 16 92 C 72 88, 140 104, 212 115 C 252 121, 282 123, 304 125"
              fill="none"
              stroke="#1a1a1a"
              strokeOpacity="0.48"
              strokeWidth="1.8"
              strokeDasharray="4,3"
            />
            <text
              x="156"
              y="88"
              style={{ fontFamily: "var(--font-body)" }}
              fontSize="11"
              fill="#1a1a1a"
              fillOpacity="0.65"
            >
              Humans (10+ brands)
            </text>

            {/* Assistant mode-collapse area + spike */}
            <polygon points="44,132 52,112 60,20 68,112 76,132" fill="#c03015" fillOpacity="0.18" />
            <path
              d="M 16 131 L 44 131 L 52 112 L 60 20 L 68 112 L 76 131 L 304 131"
              fill="none"
              stroke="#c03015"
              strokeWidth="2.5"
            />
            <circle cx="60" cy="20" r="4" fill="#c03015" />
            <line x1="66" y1="20" x2="78" y2="20" stroke="#c03015" strokeWidth="1.2" />
            <text
              x="83"
              y="24"
              style={{ fontFamily: "var(--font-mono)" }}
              fontSize="11"
              fontWeight="700"
              fill="#c03015"
            >
              86.6% exact same brand
            </text>
            <text
              x="83"
              y="41"
              style={{ fontFamily: "var(--font-body)" }}
              fontSize="11"
              fill="#1a1a1a"
              fillOpacity="0.65"
            >
              84 of 97 categories
            </text>
          </svg>
          <div className="mt-2 grid grid-cols-[7.5rem_1fr] font-mono text-[11px] uppercase tracking-wider">
            <span className="font-bold text-accent">Modal brand</span>
            <span className="text-center text-foreground/50">#2 through #10</span>
          </div>
        </div>
      </div>
    </B2aFigure>
  );
}

const constraintFlips = [
  {
    label: "Budget or deal constraint added",
    detail: "n = 95 categories re-run with one buyer constraint",
    value: 80.0,
    display: "80.0% flip",
    tone: "bg-accent",
  },
  {
    label: "Price ceiling alone",
    detail: "Oura → RingConn, Dyson → Shark, Rachio → Inkbird",
    value: 73.7,
    display: "73.7% flip",
    tone: "bg-accent",
  },
  {
    label: "Live sale or deal check alone",
    detail: "Real-time promotional price flips the winner",
    value: 41.2,
    display: "41.2% flip",
    tone: "bg-accent/65",
  },
  {
    label: "#3 specialist beats top 2 on open ask",
    detail: "Mac knife, Specialized helmet, Tramontina skillet",
    value: 31.6,
    display: "31.6% win",
    tone: "bg-foreground/60",
  },
] as const;

export function ConstraintsFlipFigure() {
  return (
    <B2aFigure
      title="Generic asks lock onto one brand, while real constraints flip the winner"
      subtitle="Paired Instinct runs on identical generic prompts (n = 97) compared against runs with real buyer constraints or test-score edges (n = 95–98)"
      source="Source: Profound Instinct dataset"
    >
      <div className="grid border-t border-l border-foreground/20 lg:grid-cols-[0.88fr_1.32fr]">
        {/* Left panel: Paired lock-in meter (no duplicate spike doodle!) */}
        <div className="flex flex-col justify-between border-r border-b border-foreground/20 p-5 sm:p-6">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-foreground/50">
              Without constraints (generic 2-word ask)
            </span>
            <h4 className="mt-1 font-display text-xl font-semibold leading-snug text-foreground">
              Two separate accounts get the exact same #1 brand
            </h4>
            <p className="mt-1 font-body text-sm italic text-foreground/65">
              e.g., &ldquo;What&apos;s the best smart ring?&rdquo;
            </p>

            <div className="mt-6">
              <div className="flex items-baseline justify-between">
                <span className="font-display text-4xl font-medium tabular-nums text-accent">
                  86.6%
                </span>
                <span className="font-mono text-xs text-foreground/55">84 of 97 categories</span>
              </div>
              <div
                className="mt-3 flex h-7 overflow-hidden border border-foreground/25"
                aria-hidden="true"
              >
                <span className="bg-accent" style={{ width: "86.6%" }} />
                <span className="flex-1 bg-foreground/15" />
              </div>
              <div className="mt-2 flex justify-between font-mono text-[11px] text-foreground/55">
                <span className="font-bold text-accent">86.6% identical winner</span>
                <span>13.4% different brand</span>
              </div>
            </div>
          </div>

          <p className="mt-6 border-t border-foreground/15 pt-4 font-body text-sm leading-relaxed text-foreground/70">
            One-fifth of runner-up brands evaluated inside Instinct&apos;s scratchpad were never
            even mentioned back to the shopper.
          </p>
        </div>

        {/* Right panel: Constraint flips */}
        <div className="border-r border-b border-foreground/20 p-5 sm:p-6">
          <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
            With one real constraint or test edge
          </span>
          <h4 className="mt-1 font-display text-xl font-semibold leading-snug text-foreground">
            Share of categories where the default brand loses
          </h4>

          <ul className="mt-6 space-y-5">
            {constraintFlips.map((row) => (
              <li key={row.label}>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-body text-sm font-semibold leading-snug text-foreground sm:text-base">
                    {row.label}
                  </span>
                  <span
                    className={`shrink-0 font-mono text-xs font-bold tabular-nums ${
                      row.tone.startsWith("bg-accent") ? "text-accent" : "text-foreground/75"
                    }`}
                  >
                    {row.display}
                  </span>
                </div>
                <div className="relative mt-2 h-4 bg-foreground/[0.05]">
                  <span className="absolute inset-y-0 left-1/2 border-l border-foreground/15" />
                  <span className="absolute inset-y-0 right-0 border-r border-foreground/20" />
                  <span
                    className={`absolute inset-y-0 left-0 ${row.tone}`}
                    style={{ width: `${row.value}%` }}
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-1.5 font-mono text-[11px] text-foreground/50">{row.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </B2aFigure>
  );
}

const brandParadoxGroups = [
  {
    tier: "#2 Challenger brand",
    jumpBadge: "7.9x win-rate jump when named",
    rows: [
      {
        condition: "No brand named (open prompt)",
        winRate: 9.2,
        vetoRate: 0,
        emphasized: false,
        vetoNote: undefined,
      },
      {
        condition: "Shopper asks for it by name",
        winRate: 72.4,
        vetoRate: 27.6,
        emphasized: true,
        vetoNote: "27.6% talked out of buying it over a verifiable flaw",
        vetoAccent: true,
      },
    ],
  },
  {
    tier: "#1 Category leader",
    jumpBadge: "1.6x lift when named",
    rows: [
      {
        condition: "No brand named (open prompt)",
        winRate: 59.2,
        vetoRate: 0,
        emphasized: false,
        vetoNote: undefined,
      },
      {
        condition: "Shopper asks for it by name",
        winRate: 94.9,
        vetoRate: 5.1,
        emphasized: true,
        vetoNote: "5.1% talked out of buying it",
        vetoAccent: false,
      },
    ],
  },
] as const;

export function PleaserInspectorFigure() {
  return (
    <B2aFigure
      title="Naming a brand jumps its win rate nearly 8x, unless the agent finds a flaw"
      subtitle="Share of Instinct runs picking the brand across 98 product categories (n = 294 runs)"
      source="Source: Profound Instinct study (98 product categories, 294 runs)"
    >
      <div className="mb-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-wider text-foreground/75">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-4 bg-foreground" aria-hidden="true" />
          Agent backs the brand
        </span>
        <span className="flex items-center gap-2">
          <span
            className="h-2.5 w-4 border border-dashed border-accent bg-accent/15"
            aria-hidden="true"
          />
          Agent talks shopper out of buying it
        </span>
      </div>

      <div className="space-y-8">
        {brandParadoxGroups.map((group) => (
          <div key={group.tier} className="border border-foreground/20 p-5 sm:p-6">
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-foreground/15 pb-3">
              <h4 className="font-display text-xl font-semibold text-foreground">{group.tier}</h4>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-accent">
                {group.jumpBadge}
              </span>
            </div>

            <ul className="space-y-5">
              {group.rows.map((row) => (
                <li
                  key={row.condition}
                  className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 sm:grid-cols-[minmax(13.5rem,1.2fr)_minmax(14rem,2fr)_4.5rem]"
                >
                  <span
                    className={`font-body text-sm leading-snug sm:text-base ${
                      row.emphasized ? "font-semibold text-foreground" : "text-foreground/75"
                    }`}
                  >
                    {row.condition}
                  </span>

                  <div className="relative col-span-2 h-6 bg-foreground/[0.04] sm:col-span-1 sm:col-start-2 sm:row-start-1">
                    {[0, 25, 50, 75, 100].map((tick) => (
                      <span
                        key={tick}
                        className={`absolute inset-y-0 ${
                          tick === 100
                            ? "right-0 border-r border-dashed border-foreground/30"
                            : "border-l border-foreground/10"
                        }`}
                        style={tick === 100 ? undefined : { left: `${tick}%` }}
                        aria-hidden="true"
                      />
                    ))}

                    <span
                      className={`absolute inset-y-0 left-0 ${
                        row.emphasized ? "bg-foreground" : "bg-foreground/35"
                      }`}
                      style={{ width: `${row.winRate}%` }}
                      aria-hidden="true"
                    />

                    {row.vetoRate > 0 ? (
                      <span
                        className="absolute inset-y-0 border border-dashed border-accent bg-accent/15"
                        style={{ left: `${row.winRate}%`, width: `${row.vetoRate}%` }}
                        aria-hidden="true"
                      />
                    ) : null}
                  </div>

                  <span
                    className={`col-start-2 row-start-1 text-right font-mono text-xs font-bold tabular-nums sm:col-start-3 ${
                      row.emphasized ? "text-foreground" : "text-foreground/65"
                    }`}
                  >
                    {row.winRate}%
                  </span>

                  {row.vetoNote ? (
                    <span
                      className={`col-span-2 font-mono text-xs sm:col-start-2 sm:col-end-4 ${
                        row.vetoAccent ? "font-bold text-accent" : "text-foreground/55"
                      }`}
                    >
                      {row.vetoNote}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </B2aFigure>
  );
}

const augustShiftSeries = [
  { label: "Technical documentation", value: 84 },
  { label: "Institutional & standards", value: 62 },
  { label: "Commercial product pages", value: 35 },
  { label: "First-party company sites", value: 30 },
  { label: "Third-party publishers", value: -36 },
  { label: "Listicles & roundups", value: -38 },
  { label: "Reddit & social threads", value: -71 },
] as const;

export function AugustSearchShiftFigure() {
  return (
    <B2aFigure
      title="What changed the week ChatGPT turned up its search budget 70%"
      subtitle="Relative change in ChatGPT citation share after the August 8, 2026 fanout jump across 3,264,282 tracked citations"
      source="Source: Profound telemetry. Fanout searches per reply rose from 1.11 to 1.78 while shortlist width stayed flat (~6.7 URLs)."
    >
      <div className="mb-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-wider text-foreground/75">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-4 bg-accent" aria-hidden="true" />
          Primary facts &amp; first-party sources
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-4 bg-foreground/60" aria-hidden="true" />
          Borrowed summaries &amp; social threads
        </span>
      </div>

      <div
        className="mb-4 hidden grid-cols-[minmax(12rem,1.25fr)_minmax(14rem,2fr)_4.5rem] gap-4 sm:grid"
        aria-hidden="true"
      >
        <span />
        <div className="relative h-5 border-t border-foreground/30 font-mono text-[10px] tabular-nums text-foreground/45">
          {[-100, -50, 0, 50, 100].map((tick) => {
            const left = ((tick + 100) / 200) * 100;
            return (
              <span
                key={tick}
                className={`absolute top-1 ${
                  left === 0 ? "" : left === 100 ? "-translate-x-full" : "-translate-x-1/2"
                }`}
                style={{ left: `${left}%` }}
              >
                {tick > 0 ? `+${tick}%` : `${tick}%`}
              </span>
            );
          })}
        </div>
        <span />
      </div>

      <ul className="space-y-4">
        {augustShiftSeries.map((point) => {
          const zeroLeft = 50;
          const valueLeft = ((point.value + 100) / 200) * 100;

          return (
            <li
              key={point.label}
              className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5 sm:grid-cols-[minmax(12rem,1.25fr)_minmax(14rem,2fr)_4.5rem]"
            >
              <span className="font-body text-sm font-semibold leading-snug text-foreground sm:text-base">
                {point.label}
              </span>

              <div className="relative col-span-2 h-5 bg-foreground/[0.035] sm:col-span-1 sm:col-start-2 sm:row-start-1">
                {[0, 25, 50, 75, 100].map((pos) => (
                  <span
                    key={pos}
                    className={`absolute inset-y-0 ${
                      pos === 100 ? "right-0 border-r" : "border-l"
                    } border-foreground/10`}
                    style={pos === 100 ? undefined : { left: `${pos}%` }}
                    aria-hidden="true"
                  />
                ))}
                <span
                  className="absolute inset-y-[-0.2rem] left-1/2 border-l-2 border-foreground/55"
                  aria-hidden="true"
                />
                <span
                  className={`absolute inset-y-0 ${
                    point.value >= 0 ? "bg-accent" : "bg-foreground/60"
                  }`}
                  style={{
                    left: `${Math.min(zeroLeft, valueLeft)}%`,
                    width: `${Math.abs(valueLeft - zeroLeft)}%`,
                  }}
                  aria-hidden="true"
                />
              </div>

              <span
                className={`col-start-2 row-start-1 text-right font-mono text-xs font-bold tabular-nums sm:col-start-3 ${
                  point.value >= 0 ? "text-accent" : "text-foreground/75"
                }`}
              >
                {point.value > 0 ? `+${point.value}%` : `${point.value}%`}
              </span>
            </li>
          );
        })}
      </ul>
    </B2aFigure>
  );
}
