import type { ReactNode } from "react";

type B2aFigureProps = {
  title: string;
  subtitle: string;
  note?: string;
  source?: string;
  children: ReactNode;
};

function B2aFigure({ title, subtitle, note, source, children }: B2aFigureProps) {
  return (
    <figure className="my-14 border-y border-foreground/25 py-8 md:my-16 md:py-10">
      <figcaption className="mb-7">
        <h3 className="max-w-3xl font-display text-2xl font-medium leading-snug text-foreground md:text-[1.7rem]">
          {title}
        </h3>
        <p className="mt-2 max-w-2xl font-body text-sm leading-relaxed text-foreground/65 md:text-base">
          {subtitle}
        </p>
      </figcaption>
      {children}
      {note || source ? (
        <div className="mt-6 flex flex-col justify-between gap-2 border-t border-foreground/15 pt-4 font-mono text-[11px] leading-relaxed tracking-wide text-foreground/50 sm:flex-row sm:items-baseline sm:gap-6">
          {note ? <span>{note}</span> : <span />}
          {source ? <span className="shrink-0 uppercase tracking-wider">{source}</span> : null}
        </div>
      ) : null}
    </figure>
  );
}

const timelineEras = [
  {
    year: "2019",
    name: "GPT-2",
    detail: "Strings together a plausible paragraph; can barely count to five.",
    state: "past" as const,
  },
  {
    year: "2020",
    name: "GPT-3",
    detail: "Follows simple few-shot prompts; makes up half the product specs.",
    state: "past" as const,
  },
  {
    year: "2023–24",
    name: "GPT-4 & Search",
    detail: "Summarizes reviews and names 3 options; human still clicks and buys.",
    state: "past" as const,
  },
  {
    year: "2026 (Today)",
    name: "Personal Agents",
    detail: "Holds memory, browser, and card; finishes routine buys on its own.",
    state: "current" as const,
  },
  {
    year: "Next",
    name: "?",
    detail: "Unclear",
    state: "future" as const,
  },
] as const;

export function ParadigmTimelineFigure() {
  return (
    <B2aFigure
      title="From barely counting to holding the credit card"
      subtitle="Seven years of paradigm jumps, and what each generation could actually do"
    >
      {/* Desktop horizontal rail */}
      <ol className="hidden lg:grid lg:grid-cols-[1fr_1fr_1fr_1.08fr_0.72fr] lg:gap-3">
        {timelineEras.map((era, index) => {
          const isFirst = index === 0;
          const isLast = index === timelineEras.length - 1;
          const isCurrent = era.state === "current";
          const isFuture = era.state === "future";

          return (
            <li key={era.year} className="flex flex-col">
              <span
                className={`text-center font-mono text-xs tracking-wider ${
                  isCurrent
                    ? "font-bold text-accent"
                    : isFuture
                      ? "text-foreground/45"
                      : "text-foreground/60"
                }`}
              >
                {era.year}
              </span>

              <div
                className="relative my-3 flex h-5 items-center justify-center"
                aria-hidden="true"
              >
                {isFirst ? null : (
                  <span
                    className={`absolute top-1/2 right-1/2 -left-1.5 -translate-y-1/2 ${
                      isFuture
                        ? "border-t-2 border-dashed border-foreground/30"
                        : "border-t-2 border-foreground/55"
                    }`}
                  />
                )}
                {isLast ? (
                  <span className="absolute top-1/2 right-2 left-1/2 flex -translate-y-1/2 items-center">
                    <span className="w-full border-t-2 border-dashed border-foreground/30" />
                    <span className="-ml-1 font-mono text-xs leading-none text-foreground/40">
                      →
                    </span>
                  </span>
                ) : (
                  <span
                    className={`absolute top-1/2 -right-1.5 left-1/2 -translate-y-1/2 ${
                      isCurrent || isFuture
                        ? "border-t-2 border-dashed border-foreground/30"
                        : "border-t-2 border-foreground/55"
                    }`}
                  />
                )}

                {isCurrent ? (
                  <span className="relative z-10 h-3.5 w-3.5 bg-accent ring-4 ring-accent/20" />
                ) : isFuture ? (
                  <span className="relative z-10 h-3 w-3 border border-dashed border-foreground/45 bg-background" />
                ) : (
                  <span className="relative z-10 h-2.5 w-2.5 bg-foreground/75" />
                )}

                <span
                  className={`absolute top-1/2 bottom-[-0.75rem] left-1/2 -translate-x-1/2 ${
                    isCurrent
                      ? "border-l border-accent/60"
                      : isFuture
                        ? "border-l border-dashed border-foreground/30"
                        : "border-l border-foreground/25"
                  }`}
                />
              </div>

              {isFuture ? (
                <div className="flex flex-1 flex-col items-center justify-center border border-dashed border-foreground/30 p-4 text-center">
                  <span className="font-display text-3xl italic leading-none text-foreground/45">
                    {era.name}
                  </span>
                  <span className="mt-2 font-mono text-[11px] uppercase tracking-widest text-foreground/45">
                    {era.detail}
                  </span>
                </div>
              ) : (
                <div
                  className={`flex flex-1 flex-col p-4 ${
                    isCurrent
                      ? "border-2 border-accent bg-accent/[0.05]"
                      : "border border-foreground/20 bg-foreground/[0.02]"
                  }`}
                >
                  <span
                    className={`font-display text-lg font-semibold leading-snug ${
                      isCurrent ? "text-accent" : "text-foreground"
                    }`}
                  >
                    {era.name}
                  </span>
                  <p className="mt-2 font-body text-[13px] leading-relaxed text-foreground/75">
                    {era.detail}
                  </p>
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {/* Mobile & tablet vertical timeline */}
      <ol className="space-y-4 lg:hidden">
        {timelineEras.map((era, index) => {
          const isLast = index === timelineEras.length - 1;
          const isCurrent = era.state === "current";
          const isFuture = era.state === "future";

          return (
            <li key={era.year} className="relative grid grid-cols-[1.5rem_1fr] gap-4">
              <div className="relative flex justify-center" aria-hidden="true">
                {isLast ? null : (
                  <span
                    className={`absolute top-3 bottom-[-1.25rem] left-1/2 -translate-x-1/2 ${
                      isCurrent || isFuture
                        ? "border-l-2 border-dashed border-foreground/30"
                        : "border-l-2 border-foreground/45"
                    }`}
                  />
                )}
                {isCurrent ? (
                  <span className="relative z-10 mt-1.5 h-3.5 w-3.5 bg-accent ring-4 ring-accent/20" />
                ) : isFuture ? (
                  <span className="relative z-10 mt-1.5 h-3 w-3 border border-dashed border-foreground/45 bg-background" />
                ) : (
                  <span className="relative z-10 mt-2 h-2.5 w-2.5 bg-foreground/75" />
                )}
              </div>

              <div
                className={`p-4 ${
                  isCurrent
                    ? "border-2 border-accent bg-accent/[0.05]"
                    : isFuture
                      ? "border border-dashed border-foreground/30"
                      : "border border-foreground/20 bg-foreground/[0.02]"
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span
                    className={`font-display text-lg font-semibold ${
                      isCurrent
                        ? "text-accent"
                        : isFuture
                          ? "italic text-foreground/55"
                          : "text-foreground"
                    }`}
                  >
                    {isFuture ? "Next: ?" : era.name}
                  </span>
                  <span
                    className={`font-mono text-xs uppercase tracking-wider ${
                      isCurrent ? "font-bold text-accent" : "text-foreground/50"
                    }`}
                  >
                    {era.year}
                  </span>
                </div>
                <p className="mt-1.5 font-body text-sm leading-relaxed text-foreground/75">
                  {era.detail}
                </p>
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
      subtitle="Twenty-five years of human search (1998–2023) vs. personal agents scaling 10x per year through 2029"
      note="25 years of human search flattened around ~10k tokens; personal agents add ~1 OOM every year through 2029"
      source="Order-of-magnitude scale"
    >
      <div className="mb-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-wider text-foreground/75">
        <span className="flex items-center gap-2">
          <span className="h-0.5 w-5 bg-foreground/55" aria-hidden="true" />
          Human search era (1998–2023)
        </span>
        <span className="flex items-center gap-2">
          <span className="h-0.5 w-5 bg-accent" aria-hidden="true" />
          Agents observed (2024–2026)
        </span>
        <span className="flex items-center gap-2">
          <span className="w-5 border-t-2 border-dashed border-accent" aria-hidden="true" />
          Trajectory to 2029 (+1 OOM/yr)
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.48fr)_minmax(0,1fr)] lg:items-center">
        <div>
          <span className="sr-only">
            Logarithmic chart of buyer tokens processed per purchase from 1,000 tokens in 1998 to
            10,000 in 2023, rising to 1 million in 2026 and 1 billion by 2029.
          </span>
          <svg viewBox="0 0 468 262" className="block h-auto w-full select-none" aria-hidden="true">
            {/* Plot frame: x=74..450 (width 376), y=24..216 (height 192, 32px/OOM from 1k to 1B) */}
            <rect
              x="74"
              y="24"
              width="376"
              height="192"
              fill="#1a1a1a"
              fillOpacity="0.02"
              stroke="#1a1a1a"
              strokeOpacity="0.28"
              strokeWidth="1"
            />

            {/* Horizontal log gridlines */}
            {[56, 88, 120, 152, 184].map((yPos) => (
              <line
                key={yPos}
                x1="74"
                y1={yPos}
                x2="450"
                y2={yPos}
                stroke="#1a1a1a"
                strokeOpacity="0.1"
                strokeWidth="1"
              />
            ))}

            {/* Axis break // between 1998 (x=92) and 2023 (x=164) at x=126 */}
            <rect x="123" y="212" width="9" height="8" fill="#f2f0e9" />
            <line
              x1="121"
              y1="221"
              x2="126"
              y2="211"
              stroke="#1a1a1a"
              strokeOpacity="0.55"
              strokeWidth="1.2"
            />
            <line
              x1="128"
              y1="221"
              x2="133"
              y2="211"
              stroke="#1a1a1a"
              strokeOpacity="0.55"
              strokeWidth="1.2"
            />

            <rect x="123" y="20" width="9" height="8" fill="#f2f0e9" />
            <line
              x1="121"
              y1="29"
              x2="126"
              y2="19"
              stroke="#1a1a1a"
              strokeOpacity="0.55"
              strokeWidth="1.2"
            />
            <line
              x1="128"
              y1="29"
              x2="133"
              y2="19"
              stroke="#1a1a1a"
              strokeOpacity="0.55"
              strokeWidth="1.2"
            />

            {/* Y-axis ticks */}
            <g
              style={{ fontFamily: "var(--font-mono)" }}
              fontSize="11"
              fill="#1a1a1a"
              textAnchor="end"
            >
              <text x="64" y="28" fill="#c03015" fontWeight="700">
                1B
              </text>
              <text x="64" y="60" fillOpacity="0.6">
                100M
              </text>
              <text x="64" y="92" fillOpacity="0.6">
                10M
              </text>
              <text x="64" y="124" fill="#c03015" fontWeight="700">
                1M
              </text>
              <text x="64" y="156" fillOpacity="0.6">
                100k
              </text>
              <text x="64" y="188" fillOpacity="0.6">
                10k
              </text>
              <text x="64" y="220" fillOpacity="0.6">
                1k
              </text>
            </g>

            <text
              transform="translate(15, 120) rotate(-90)"
              textAnchor="middle"
              style={{ fontFamily: "var(--font-mono)" }}
              fontSize="10.5"
              fill="#1a1a1a"
              fillOpacity="0.55"
            >
              tokens processed
            </text>

            {/* Vertical 2026 marker at x=302 */}
            <line
              x1="302"
              y1="24"
              x2="302"
              y2="216"
              stroke="#1a1a1a"
              strokeOpacity="0.35"
              strokeWidth="1.1"
              strokeDasharray="4,3"
            />
            <text
              x="302"
              y="15"
              textAnchor="middle"
              style={{ fontFamily: "var(--font-mono)" }}
              fontSize="10.5"
              fontWeight="700"
              fill="#c03015"
            >
              2026
            </text>

            {/* X-axis ticks: 1998=92 // 2023=164, 2024=210, 2025=256, 2026=302, 2027=348, 2028=394, 2029=440 */}
            <g
              style={{ fontFamily: "var(--font-mono)" }}
              fontSize="10.5"
              fill="#1a1a1a"
              fillOpacity="0.65"
              textAnchor="middle"
            >
              <text x="94" y="235" fontWeight="700" fillOpacity="0.85">
                1998
              </text>
              <text x="94" y="249" fontSize="9.5" fillOpacity="0.5">
                (Google)
              </text>
              <text x="164" y="235">
                2023
              </text>
              <text x="210" y="235">
                2024
              </text>
              <text x="256" y="235">
                2025
              </text>
              <text x="302" y="235" fill="#c03015" fillOpacity="1" fontWeight="700">
                2026
              </text>
              <text x="348" y="235">
                2027
              </text>
              <text x="394" y="235">
                2028
              </text>
              <text x="438" y="235">
                2029
              </text>
            </g>

            {/* Human flattening curve 1998 -> 2024 */}
            <path
              d="M 92 212 C 114 195, 150 186, 210 184"
              fill="none"
              stroke="#1a1a1a"
              strokeOpacity="0.55"
              strokeWidth="2.4"
            />
            <circle cx="92" cy="212" r="3.5" fill="#1a1a1a" fillOpacity="0.65" />

            {/* Uncertainty cone 2026 (302, 120) -> 2029 (440, 24) */}
            <polygon points="302,120 440,24 398,24" fill="#c03015" fillOpacity="0.12" />
            <polygon points="302,120 440,24 440,62" fill="#c03015" fillOpacity="0.12" />

            {/* Observed agent climb 2024 -> 2026 */}
            <line x1="210" y1="184" x2="302" y2="120" stroke="#c03015" strokeWidth="2.7" />
            {/* Projected trajectory 2026 -> 2029 */}
            <line
              x1="302"
              y1="120"
              x2="440"
              y2="24"
              stroke="#c03015"
              strokeWidth="2.7"
              strokeDasharray="5,4"
            />

            {/* Milestone markers */}
            <circle cx="210" cy="184" r="3.6" fill="#c03015" />
            <circle cx="256" cy="152" r="3.8" fill="#c03015" />
            <circle cx="302" cy="120" r="8.5" fill="#c03015" fillOpacity="0.18" />
            <circle cx="302" cy="120" r="4.6" fill="#c03015" />
            <circle cx="348" cy="88" r="3.6" fill="#c03015" />
            <circle cx="394" cy="56" r="3.6" fill="#c03015" />
            <circle cx="440" cy="24" r="4.4" fill="#c03015" />
          </svg>
        </div>

        <div className="space-y-4">
          <div className="border-l-2 border-accent/60 pl-4">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-accent">
              2029 · Buyer Swarms (1B)
            </p>
            <p className="mt-1 font-body text-sm leading-snug text-foreground/75">
              40 work-years of diligence (~10¢)
            </p>
          </div>

          <div className="border-2 border-accent bg-accent/[0.05] p-4">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-accent">
              2026 · Muse, Instinct &amp; Dots (1M)
            </p>
            <p className="mt-1 font-body text-sm leading-snug text-foreground">
              2 full workweeks (we are here)
            </p>
          </div>

          <div className="border-l-2 border-foreground/35 pl-4">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-foreground/75">
              1998–2023 · Human Search (1k–10k)
            </p>
            <p className="mt-1 font-body text-sm leading-snug text-foreground/65">
              5 min (&ldquo;Prime&rdquo;) to 1 hr (&ldquo;deep research&rdquo;)
            </p>
          </div>
        </div>
      </div>
    </B2aFigure>
  );
}

export function WorkYearCostFigure() {
  return (
    <B2aFigure
      title="Cost to put 1 full work-year of research (25M tokens) on a purchase"
      subtitle="Holding diligence fixed at one human work-year (2,000 hours) and tracking real API input prices"
      note="Published API input prices × 25M tokens (1 full human work-year = 2,000 hours)"
      source="Logarithmic dollar scale"
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,0.95fr)] lg:items-center">
        <div>
          <span className="sr-only">
            Logarithmic cost chart for 25 million tokens of research: $100,000 for a human
            work-year, $750 on GPT-4 launch in 2023, $125 on GPT-4o in 2024, $2.50 on Gemini 2.0
            Flash in 2025, 63 cents on GPT-5 Mini cached in 2026, and roughly 1 to 2 cents by 2029.
          </span>
          <svg viewBox="0 0 496 242" className="block h-auto w-full select-none" aria-hidden="true">
            {/* Plot box: x=86..486 (width 400), y=18..202 (height 184) */}
            <rect
              x="86"
              y="18"
              width="400"
              height="184"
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
                x2="486"
                y2={yPos}
                stroke="#1a1a1a"
                strokeOpacity="0.1"
                strokeWidth="1"
              />
            ))}

            {/* Y-axis dollar log ticks */}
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
              <text x="76" y="205" fillOpacity="0.6">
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
              strokeWidth="2.6"
            />

            {/* Projected 2026 -> 2029 trendline */}
            <line
              x1="376"
              y1="157.3"
              x2="442"
              y2="196"
              stroke="#c03015"
              strokeWidth="2.6"
              strokeDasharray="5,4"
            />

            {/* Points */}
            <circle cx="112" cy="22" r="4" fill="#1a1a1a" fillOpacity="0.65" />
            <circle cx="178" cy="77.25" r="4" fill="#c03015" />
            <circle cx="244" cy="97.5" r="4" fill="#c03015" />
            <circle cx="310" cy="141.65" r="4" fill="#c03015" />
            <circle cx="376" cy="157.3" r="8" fill="#c03015" fillOpacity="0.18" />
            <circle cx="376" cy="157.3" r="4.5" fill="#c03015" />
            <circle cx="442" cy="196" r="4.2" fill="#c03015" />

            {/* Spacious point labels strictly above every curve segment */}
            <g style={{ fontFamily: "var(--font-body)" }} fontSize="11" fill="#1a1a1a">
              <text x="128" y="29" fontWeight="600" fillOpacity="0.78">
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
              <text x="387" y="152">
                63¢
              </text>
              <text x="450" y="198">
                ~1–2¢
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
              <text x="112" y="224">
                Human
              </text>
              <text x="178" y="224">
                2023
              </text>
              <text x="244" y="224">
                2024
              </text>
              <text x="310" y="224">
                2025
              </text>
              <text x="376" y="224" fill="#c03015" fillOpacity="1" fontWeight="700">
                2026
              </text>
              <text x="442" y="224">
                2029
              </text>
            </g>
          </svg>
        </div>

        <div className="space-y-4">
          <div className="border-2 border-accent bg-accent/[0.05] p-4">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-accent">
              GPT-5 Mini cached: 63¢
            </p>
            <p className="mt-1 font-body text-sm leading-snug text-foreground/80">
              Today ($0.025/M input)
            </p>
          </div>

          <div className="border-l-2 border-foreground/45 pl-4">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-foreground">
              2029 trendline: ~1–2¢
            </p>
            <p className="mt-1 font-body text-sm leading-snug text-foreground/75">
              Worth it on every purchase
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
      title="The buyer-seller crossover"
      subtitle="Buyer compute per purchase vs. total content a typical brand publishes and optimizes for"
      note="Human marketing teams add pages linearly; buyer compute scales exponentially"
      source="Order-of-magnitude model"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-wider text-foreground/75">
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <span className="flex items-center gap-2">
            <span
              className="w-5 border-t-2 border-dashed border-foreground/65"
              aria-hidden="true"
            />
            Brand ceiling (All site pages &amp; docs)
          </span>
          <span className="flex items-center gap-2">
            <span className="h-0.5 w-5 bg-accent" aria-hidden="true" />
            Buyer compute per purchase
          </span>
        </div>
        <span className="font-bold text-accent">2026: Muse, Instinct &amp; Dots cross parity</span>
      </div>

      <div>
        <span className="sr-only">
          Crossover chart from 2023 to 2030 comparing flat brand content ceiling near 1 million
          tokens against exponential buyer compute crossing parity in 2026 and reaching 1 billion
          tokens by 2030.
        </span>
        <svg viewBox="0 0 540 252" className="block h-auto w-full select-none" aria-hidden="true">
          {/* Plot box: x=76..520 (width 444), y=18..222 (height 204, 6 OOMs = 34px/OOM, 1M at y=120) */}
          <rect
            x="76"
            y="18"
            width="444"
            height="204"
            fill="#1a1a1a"
            fillOpacity="0.02"
            stroke="#1a1a1a"
            strokeOpacity="0.28"
            strokeWidth="1"
          />

          {[52, 86, 120, 154, 188].map((yPos) => (
            <line
              key={yPos}
              x1="76"
              y1={yPos}
              x2="520"
              y2={yPos}
              stroke="#1a1a1a"
              strokeOpacity="0.1"
              strokeWidth="1"
            />
          ))}

          {/* Y-axis ticks */}
          <g
            style={{ fontFamily: "var(--font-mono)" }}
            fontSize="10.5"
            fill="#1a1a1a"
            textAnchor="end"
          >
            <text x="66" y="22" fillOpacity="0.6">
              1B
            </text>
            <text x="66" y="56" fillOpacity="0.6">
              100M
            </text>
            <text x="66" y="90" fillOpacity="0.6">
              10M
            </text>
            <text x="66" y="124" fontWeight="700">
              1M
            </text>
            <text x="66" y="158" fillOpacity="0.6">
              100k
            </text>
            <text x="66" y="192" fillOpacity="0.6">
              10k
            </text>
            <text x="66" y="225" fillOpacity="0.6">
              1k
            </text>
          </g>

          <text
            transform="translate(15, 120) rotate(-90)"
            textAnchor="middle"
            style={{ fontFamily: "var(--font-mono)" }}
            fontSize="10.5"
            fill="#1a1a1a"
            fillOpacity="0.55"
          >
            tokens (log scale)
          </text>

          {/* Shaded regions */}
          <polygon points="76,128 298,120 76,222" fill="#1a1a1a" fillOpacity="0.07" />
          <polygon points="298,120 520,18 520,112" fill="#c03015" fillOpacity="0.11" />

          {/* Vertical parity line at x=298 */}
          <line
            x1="298"
            y1="18"
            x2="298"
            y2="222"
            stroke="#1a1a1a"
            strokeOpacity="0.35"
            strokeWidth="1.2"
            strokeDasharray="4,3"
          />

          {/* Seller brand ceiling line */}
          <line
            x1="76"
            y1="128"
            x2="520"
            y2="112"
            stroke="#1a1a1a"
            strokeOpacity="0.65"
            strokeWidth="2.3"
            strokeDasharray="6,4"
          />

          {/* Buyer compute line: observed (left) + projected (right) */}
          <line x1="76" y1="222" x2="298" y2="120" stroke="#c03015" strokeWidth="2.7" />
          <line
            x1="298"
            y1="120"
            x2="520"
            y2="18"
            stroke="#c03015"
            strokeWidth="2.7"
            strokeDasharray="5,4"
          />

          {/* Crossover marker */}
          <circle cx="298" cy="120" r="9" fill="#c03015" fillOpacity="0.18" />
          <circle cx="298" cy="120" r="4.6" fill="#c03015" />

          {/* Spacious interior region labels */}
          <g style={{ fontFamily: "var(--font-body)" }} fontSize="12" fontWeight="600">
            <text x="92" y="150" fill="#1a1a1a" fillOpacity="0.72">
              Seller has
            </text>
            <text x="92" y="166" fill="#1a1a1a" fillOpacity="0.72">
              more context
            </text>

            <text x="504" y="84" textAnchor="end" fill="#c03015">
              Buyer has
            </text>
            <text x="504" y="100" textAnchor="end" fill="#c03015">
              more compute
            </text>
          </g>

          {/* X-axis years */}
          <g
            style={{ fontFamily: "var(--font-mono)" }}
            fontSize="10.5"
            fill="#1a1a1a"
            fillOpacity="0.65"
            textAnchor="middle"
          >
            <text x="98" y="241">
              2023
            </text>
            <text x="155" y="241">
              2024
            </text>
            <text x="212" y="241">
              2025
            </text>
            <text x="269" y="241" fill="#c03015" fillOpacity="1" fontWeight="700">
              2026
            </text>
            <text x="327" y="241">
              2027
            </text>
            <text x="384" y="241">
              2028
            </text>
            <text x="441" y="241">
              2029
            </text>
            <text x="498" y="241">
              2030
            </text>
          </g>
        </svg>
      </div>
    </B2aFigure>
  );
}

const tacticComparisons = [
  {
    tactic: '"HURRY! Only 2 left!"',
    monoTactic: true,
    humanLead: "Works.",
    humanBody: "Scarcity urgency kicks in; buys before it sells out.",
    humanTone: "strong" as const,
    agentLead: "Backfires (-13.5x).",
    agentBody: "Treats low stock as fulfillment risk; picks stable SKU.",
    agentTone: "accent" as const,
  },
  {
    tactic: '"$199.99" charm pricing',
    monoTactic: true,
    humanLead: "Works.",
    humanBody: 'Anchors on the left digit ("one-something").',
    humanTone: "strong" as const,
    agentLead: "No effect.",
    agentBody: "Reads $200 and compares unit price per ounce.",
    agentTone: "muted" as const,
  },
  {
    tactic: "$7M celebrity Super Bowl spot",
    monoTactic: false,
    humanLead: "Works.",
    humanBody: "Big ad spend signals an established, safe brand.",
    humanTone: "strong" as const,
    agentLead: "Unseen directly",
    agentBody: "(helps only if the human asks for you by name).",
    agentTone: "muted" as const,
  },
  {
    tactic: '"My back hurts" → $1,200 chair ad',
    monoTactic: false,
    humanLead: "Works.",
    humanBody: "Buys the expensive fix at 10 p.m.",
    humanTone: "strong" as const,
    agentLead: "Blocked (63.3%).",
    agentBody: "Recommends a $27 foam lumbar roll first.",
    agentTone: "accent" as const,
  },
  {
    tactic: "Page 34 of the PDF manual + 100-night trial",
    monoTactic: false,
    humanLead: "Almost never read before buying.",
    humanBody: "",
    humanTone: "muted" as const,
    agentLead: "Wins checkout.",
    agentBody: "Bypasses Amazon up to 100% of the time.",
    agentTone: "strong" as const,
  },
] as const;

export function StoreTacticsFigure() {
  return (
    <B2aFigure
      title="How classic store tactics land on humans vs. agents"
      subtitle="Twenty years of conversion optimization built for human quirks, tested against tool-calling models"
      note="Sources: Profound Instinct study (n = 1,781) & LLM recommendation-bias benchmarks"
      source="Empirical summary"
    >
      <div>
        <div
          className="hidden border-b border-foreground/35 pb-3 font-mono text-xs uppercase tracking-wider text-foreground/60 md:grid md:grid-cols-[1.05fr_1fr_1.15fr] md:gap-6"
          aria-hidden="true"
        >
          <span>Classic store tactic</span>
          <span>Human shopper</span>
          <span>Personal agent</span>
        </div>

        <div className="divide-y divide-foreground/15">
          {tacticComparisons.map((row) => (
            <div
              key={row.tactic}
              className="grid gap-3 py-4 md:grid-cols-[1.05fr_1fr_1.15fr] md:gap-6 md:py-4.5"
            >
              <div
                className={
                  row.monoTactic
                    ? "font-mono text-xs font-bold leading-relaxed text-foreground sm:text-[13px]"
                    : "font-body text-sm font-semibold leading-snug text-foreground sm:text-[15px]"
                }
              >
                {row.tactic}
              </div>

              <div className="font-body text-sm leading-relaxed text-foreground/80">
                <span className="mr-2 font-mono text-[10px] uppercase tracking-wider text-foreground/45 md:hidden">
                  Human:
                </span>
                <span
                  className={
                    row.humanTone === "strong"
                      ? "font-semibold text-foreground"
                      : "text-foreground/60"
                  }
                >
                  {row.humanLead}
                </span>
                {row.humanBody ? ` ${row.humanBody}` : null}
              </div>

              <div className="font-body text-sm leading-relaxed text-foreground/80">
                <span className="mr-2 font-mono text-[10px] uppercase tracking-wider text-foreground/45 md:hidden">
                  Agent:
                </span>
                <span
                  className={
                    row.agentTone === "accent"
                      ? "font-semibold text-accent"
                      : row.agentTone === "strong"
                        ? "font-semibold text-foreground"
                        : "font-medium text-foreground/60"
                  }
                >
                  {row.agentLead}
                </span>
                {row.agentBody ? ` ${row.agentBody}` : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </B2aFigure>
  );
}

export function ModeCollapseDomainsFigure() {
  return (
    <B2aFigure
      title="Post-training mode collapse, in two domains"
      subtitle="Why the quirk that makes chatbots repeat the same dad joke also wipes out #2 brands"
      note="Post-trained assistant vs. unaligned human variety"
      source="Right panel: 97 paired open prompts in Instinct"
    >
      <div className="mb-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-wider text-foreground/75">
        <span className="flex items-center gap-2">
          <span className="h-0.5 w-5 bg-accent" aria-hidden="true" />
          Post-trained assistant
        </span>
        <span className="flex items-center gap-2">
          <span className="w-5 border-t-2 border-dashed border-foreground/50" aria-hidden="true" />
          Unaligned human variety
        </span>
      </div>

      <div className="grid gap-8 md:grid-cols-2 md:gap-0 md:divide-x md:divide-foreground/20">
        {/* Left domain: Jokes */}
        <div className="md:pr-8">
          <p className="font-display text-lg italic text-foreground">
            &ldquo;Tell me a joke&rdquo;
          </p>
          <svg
            viewBox="0 0 320 148"
            className="mt-3 block h-auto w-full select-none"
            aria-hidden="true"
          >
            <line
              x1="12"
              y1="130"
              x2="308"
              y2="130"
              stroke="#1a1a1a"
              strokeOpacity="0.28"
              strokeWidth="1"
            />
            {/* Flat human variety */}
            <path
              d="M 16 116 C 84 114, 176 117, 304 120"
              fill="none"
              stroke="#1a1a1a"
              strokeOpacity="0.45"
              strokeWidth="1.8"
              strokeDasharray="4,3"
            />
            <text
              x="126"
              y="104"
              style={{ fontFamily: "var(--font-body)" }}
              fontSize="11"
              fill="#1a1a1a"
              fillOpacity="0.62"
            >
              Humans (1,000s of jokes)
            </text>

            {/* Assistant mode-collapse spike */}
            <path
              d="M 16 129 L 46 129 L 53 114 L 60 22 L 67 114 L 75 129 L 304 129"
              fill="none"
              stroke="#c03015"
              strokeWidth="2.4"
            />
            <circle cx="60" cy="22" r="3.8" fill="#c03015" />
            <text
              x="74"
              y="25"
              style={{ fontFamily: "var(--font-body)" }}
              fontSize="11.5"
              fontStyle="italic"
              fontWeight="600"
              fill="#c03015"
            >
              &ldquo;Why don&apos;t scientists
            </text>
            <text
              x="74"
              y="43"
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
        <div className="border-t border-foreground/15 pt-7 md:border-t-0 md:pt-0 md:pl-8">
          <p className="font-display text-lg italic text-foreground">
            &ldquo;What&apos;s the best rain jacket?&rdquo;
          </p>
          <svg
            viewBox="0 0 320 148"
            className="mt-3 block h-auto w-full select-none"
            aria-hidden="true"
          >
            <line
              x1="12"
              y1="130"
              x2="308"
              y2="130"
              stroke="#1a1a1a"
              strokeOpacity="0.28"
              strokeWidth="1"
            />
            {/* Human gentle curve */}
            <path
              d="M 16 94 C 72 90, 140 104, 212 114 C 252 120, 282 122, 304 124"
              fill="none"
              stroke="#1a1a1a"
              strokeOpacity="0.45"
              strokeWidth="1.8"
              strokeDasharray="4,3"
            />
            <text
              x="146"
              y="98"
              style={{ fontFamily: "var(--font-body)" }}
              fontSize="11"
              fill="#1a1a1a"
              fillOpacity="0.62"
            >
              Humans (10+ brands)
            </text>

            {/* Assistant mode-collapse spike */}
            <path
              d="M 16 129 L 46 129 L 53 114 L 60 22 L 67 114 L 75 129 L 304 129"
              fill="none"
              stroke="#c03015"
              strokeWidth="2.4"
            />
            <circle cx="60" cy="22" r="3.8" fill="#c03015" />
            <text
              x="74"
              y="28"
              style={{ fontFamily: "var(--font-mono)" }}
              fontSize="11"
              fontWeight="700"
              fill="#c03015"
            >
              86.6% exact same brand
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
  { label: "Budget or deal added", value: 80.0, display: "80.0% flip", tone: "bg-accent" },
  { label: "Price ceiling alone", value: 73.7, display: "73.7% flip", tone: "bg-accent" },
  { label: "Live sale / deal check", value: 41.2, display: "41.2% flip", tone: "bg-accent/65" },
  {
    label: "#3 dark horse (open ask)",
    value: 31.6,
    display: "31.6% win",
    tone: "bg-foreground/55",
  },
] as const;

export function ConstraintsFlipFigure() {
  return (
    <B2aFigure
      title="Generic asks lock onto one brand, while real constraints flip the winner"
      subtitle="Paired Instinct runs showing mode collapse on identical generic asks (n = 97) vs. brand flips under buyer constraints (n = 95–98)"
      note="Generic two-word asks pick one default; specific buyer constraints shatter the category"
      source="Profound Instinct dataset"
    >
      <div className="grid gap-8 lg:grid-cols-[0.92fr_1.28fr] lg:gap-0 lg:divide-x lg:divide-foreground/20">
        {/* Left panel */}
        <div className="lg:pr-8">
          <h4 className="font-display text-lg font-semibold leading-snug text-foreground">
            Identical generic prompt
          </h4>
          <p className="mt-0.5 font-body text-sm italic text-foreground/65">
            &ldquo;What&apos;s the best smart ring?&rdquo;
          </p>

          <svg
            viewBox="0 0 300 148"
            className="mt-4 block h-auto w-full select-none"
            aria-hidden="true"
          >
            <line
              x1="12"
              y1="130"
              x2="288"
              y2="130"
              stroke="#1a1a1a"
              strokeOpacity="0.28"
              strokeWidth="1"
            />
            <path
              d="M 16 96 C 64 92, 124 104, 188 114 C 232 120, 264 122, 284 124"
              fill="none"
              stroke="#1a1a1a"
              strokeOpacity="0.45"
              strokeWidth="1.8"
              strokeDasharray="4,3"
            />
            <text
              x="136"
              y="100"
              style={{ fontFamily: "var(--font-body)" }}
              fontSize="11"
              fill="#1a1a1a"
              fillOpacity="0.62"
            >
              Humans (10+ brands)
            </text>

            <path
              d="M 16 129 L 44 129 L 51 114 L 58 22 L 65 114 L 73 129 L 284 129"
              fill="none"
              stroke="#c03015"
              strokeWidth="2.4"
            />
            <circle cx="58" cy="22" r="3.8" fill="#c03015" />
            <text
              x="72"
              y="26"
              style={{ fontFamily: "var(--font-mono)" }}
              fontSize="11"
              fontWeight="700"
              fill="#c03015"
            >
              86.6% same brand
            </text>
            <text
              x="72"
              y="42"
              style={{ fontFamily: "var(--font-body)" }}
              fontSize="11"
              fill="#1a1a1a"
              fillOpacity="0.68"
            >
              84 of 97 categories
            </text>
          </svg>

          <div className="mt-2 grid grid-cols-[6.5rem_1fr] font-mono text-[11px] uppercase tracking-wider">
            <span className="font-bold text-accent">#1 pick</span>
            <span className="text-center text-foreground/50">#2 through #10</span>
          </div>
        </div>

        {/* Right panel */}
        <div className="border-t border-foreground/15 pt-7 lg:border-t-0 lg:pt-0 lg:pl-8">
          <h4 className="font-display text-lg font-semibold leading-snug text-foreground">
            Add one real constraint or test edge
          </h4>
          <p className="mt-0.5 font-body text-sm text-foreground/65">
            Share of categories where a different brand wins
          </p>

          <div
            className="mt-5 hidden grid-cols-[minmax(9.5rem,1.2fr)_1fr_5.5rem] gap-3 sm:grid"
            aria-hidden="true"
          >
            <span />
            <div className="relative h-5 border-t border-foreground/30 font-mono text-[10px] tabular-nums text-foreground/45">
              <span className="absolute top-1 left-0">0%</span>
              <span className="absolute top-1 left-1/2 -translate-x-1/2">50%</span>
              <span className="absolute top-1 right-0">100%</span>
            </div>
            <span />
          </div>

          <ul className="mt-4 space-y-4 sm:mt-2">
            {constraintFlips.map((row) => (
              <li
                key={row.label}
                className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1.5 sm:grid-cols-[minmax(9.5rem,1.2fr)_1fr_5.5rem]"
              >
                <span className="font-body text-sm font-semibold leading-snug text-foreground">
                  {row.label}
                </span>
                <div className="relative col-span-2 h-4 bg-foreground/[0.04] sm:col-span-1 sm:col-start-2 sm:row-start-1">
                  <span className="absolute inset-y-0 left-0 border-l border-foreground/20" />
                  <span className="absolute inset-y-0 left-1/2 border-l border-foreground/10" />
                  <span className="absolute inset-y-0 right-0 border-r border-foreground/15" />
                  <span
                    className={`absolute inset-y-0 left-0 ${row.tone}`}
                    style={{ width: `${row.value}%` }}
                    aria-hidden="true"
                  />
                </div>
                <span
                  className={`col-start-2 row-start-1 text-right font-mono text-xs font-bold tabular-nums sm:col-start-3 ${
                    row.tone.startsWith("bg-accent") ? "text-accent" : "text-foreground/75"
                  }`}
                >
                  {row.display}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </B2aFigure>
  );
}

const brandParadoxRows = [
  {
    label: "Challenger · Open ask",
    winRate: 9.2,
    vetoRate: 0,
    emphasized: false,
    note: undefined,
  },
  {
    label: "Challenger · User asks for it",
    winRate: 72.4,
    vetoRate: 27.6,
    emphasized: true,
    note: "27.6% vetoed on a flaw",
    noteAccent: true,
  },
  {
    label: "Leader · Open ask",
    winRate: 59.2,
    vetoRate: 0,
    emphasized: false,
    note: undefined,
  },
  {
    label: "Leader · User asks for it",
    winRate: 94.9,
    vetoRate: 5.1,
    emphasized: true,
    note: "5.1% vetoed",
    noteAccent: false,
  },
] as const;

export function PleaserInspectorFigure() {
  return (
    <B2aFigure
      title="The people-pleaser vs. the building inspector"
      subtitle="Challenger vs. category-leader win rates across 98 categories when the shopper names a brand (n = 294 Instinct runs)"
      note="RLHF helpfulness backs the user's brand; RLVR verifier overrides on a hard flaw"
      source="Profound Instinct study"
    >
      <div className="mb-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-wider text-foreground/75">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-4 bg-foreground" aria-hidden="true" />
          RLHF helpfulness backs the user&apos;s brand
        </span>
        <span className="flex items-center gap-2">
          <span
            className="h-2.5 w-4 border border-dashed border-accent bg-accent/15"
            aria-hidden="true"
          />
          RLVR verifier overrides on a hard flaw
        </span>
      </div>

      <div
        className="mb-3 hidden grid-cols-[minmax(12rem,1.25fr)_minmax(14rem,2fr)_4.5rem] gap-4 sm:grid"
        aria-hidden="true"
      >
        <span />
        <div className="relative h-5 border-t border-foreground/30 font-mono text-[10px] tabular-nums text-foreground/45">
          {[0, 25, 50, 75, 100].map((tick) => (
            <span
              key={tick}
              className={`absolute top-1 ${
                tick === 0 ? "" : tick === 100 ? "-translate-x-full" : "-translate-x-1/2"
              }`}
              style={{ left: `${tick}%` }}
            >
              {tick}%
            </span>
          ))}
        </div>
        <span />
      </div>

      <ul className="space-y-5">
        {brandParadoxRows.map((row) => (
          <li
            key={row.label}
            className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5 sm:grid-cols-[minmax(12rem,1.25fr)_minmax(14rem,2fr)_4.5rem]"
          >
            <span
              className={`font-body text-sm leading-snug sm:text-base ${
                row.emphasized ? "font-semibold text-foreground" : "text-foreground/75"
              }`}
            >
              {row.label}
            </span>

            <div className="relative col-span-2 h-5 bg-foreground/[0.03] sm:col-span-1 sm:col-start-2 sm:row-start-1">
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

            {row.note ? (
              <span
                className={`col-span-2 font-mono text-xs sm:col-start-2 sm:col-end-4 ${
                  row.noteAccent ? "font-bold text-accent" : "text-foreground/55"
                }`}
              >
                ({row.note})
              </span>
            ) : null}
          </li>
        ))}
      </ul>

      <p className="mt-4 text-center font-mono text-[11px] uppercase tracking-wider text-foreground/45">
        share of runs picking the brand (%)
      </p>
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
      subtitle="Relative change in ChatGPT citation share after the August 8 fanout jump (3,264,282 citations)"
      note="Shortlist width stayed flat (~6.7 safe URLs) while fanout searches rose from 1.11 to 1.78 per reply"
      source="Profound telemetry"
    >
      <div className="mb-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-wider text-foreground/75">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-4 bg-accent" aria-hidden="true" />
          Primary facts &amp; standards
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-4 bg-foreground/60" aria-hidden="true" />
          Borrowed summaries &amp; forums
        </span>
      </div>

      <div
        className="mb-4 hidden grid-cols-[minmax(11.5rem,1.3fr)_minmax(14rem,2fr)_4.5rem] gap-4 sm:grid"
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
              className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5 sm:grid-cols-[minmax(11.5rem,1.3fr)_minmax(14rem,2fr)_4.5rem]"
            >
              <span className="font-body text-sm font-semibold leading-snug text-foreground sm:text-base">
                {point.label}
              </span>

              <div className="relative col-span-2 h-4 bg-foreground/[0.03] sm:col-span-1 sm:col-start-2 sm:row-start-1">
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

      <p className="mt-4 text-center font-mono text-[11px] uppercase tracking-wider text-foreground/45">
        relative change in citation share (%)
      </p>
    </B2aFigure>
  );
}
