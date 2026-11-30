import {
  AugustSearchShiftFigure,
  BuyerScaleupFigure,
  BuyerSellerCrossoverFigure,
  ConstraintsFlipFigure,
  ModeCollapseDomainsFigure,
  ParadigmTimelineFigure,
  PleaserInspectorFigure,
  StoreTacticsFigure,
  WorkYearCostFigure,
} from "@/components/blog/B2aCharts";
import type { PostMeta } from "@/content/posts";

export const meta = {
  slug: "b2a-marketing",
  title: "B2A Marketing",
  date: "2026-11-30",
  readTime: "17 min",
  description:
    "By 2029, the majority of considered purchases across consumer retail and B2B software will happen without a human visiting a website, reading a review, or looking at a checkout screen. Welcome to business-to-agent (B2A) marketing.",
  excerpt:
    "By 2029, the majority of considered purchases, across both consumer retail and B2B software, will happen without a human ever visiting your website, reading a review, or looking at a checkout screen.",
  image: "/blog/b2a-marketing/opengraph-image",
} satisfies PostMeta;

const PROSE_WRAP =
  "space-y-6 font-body text-lg leading-[1.75] text-foreground/90 md:text-[1.125rem] [&>p]:max-w-176 [&>ul]:max-w-176 [&_strong]:font-semibold [&_strong]:text-foreground";

const H2_CLASS =
  "mt-20 mb-7 max-w-3xl border-t-2 border-foreground pt-10 font-display text-3xl font-normal italic leading-tight text-foreground md:text-4xl";

const H3_CLASS =
  "mt-14 mb-5 max-w-2xl font-display text-2xl font-medium leading-snug text-foreground md:text-3xl";

const LIST_CLASS = "my-6 space-y-3.5 pl-5 list-disc marker:text-accent";

export default function B2aMarketingPost() {
  return (
    <div className={PROSE_WRAP}>
      <p>
        When Meta turned on Muse in September across just the US and Canada, more than 10 million
        people set up a personal agent in six weeks. That shocked a lot of people.
      </p>
      <p>
        Inside Meta, the first thing that broke was their payment ceiling: in week one, Mark
        Zuckerberg&apos;s team had to call Stripe to raise their credit limits because ordinary
        people were pushing $200+ shopping baskets through a six-day-old agent faster than anyone
        had modeled.
      </p>
      <p>
        Around the same week, an invite-only San Francisco startup called Instinct, with no public
        app and nothing to use except a phone number you text, quietly crossed $1 billion in
        annualized purchase volume. Forty percent of the people invited handed that phone number a
        credit card within three weeks.
      </p>
      <p>
        Two days ago, on Black Friday, agentic spending on Stripe doubled in a single week. One out
        of every three people letting an agent pay for them was doing it for the very first time.
      </p>
      <p>
        If you have been watching, none of this came out of the ether. Four years ago, AI could
        barely summarize a product review without making up half the specs. Two years ago, answer
        engines started collapsing ten blue links into a single clean answer, and suddenly a billion
        people a week were asking ChatGPT what to buy. All that was missing was taking the handcuffs
        off: giving the model memory of your life, a browser it could drive on its own, and a
        wallet.
      </p>
      <p>
        People have been scoffing at &quot;autonomous shopping&quot; for years because early demos
        were clumsy. They are making the exact mistake skeptics made about GPT-2 and GPT-3: staring
        at today&apos;s bugs instead of trusting the trendline.
      </p>

      <ParadigmTimelineFigure />

      <p>
        I will make a simple claim:{" "}
        <strong>
          by 2029, the majority of considered purchases, across both consumer retail and B2B
          software, will happen without a human ever visiting your website, reading a review, or
          looking at a checkout screen.
        </strong>{" "}
        Every consumer and every employee is about to have the equivalent of a full-time chief
        procurement officer working on their behalf for pennies.
      </p>
      <p>
        You don&rsquo;t have to believe in some far-fetched concept of the future. You only have to
        count the orders of magnitude (OOMs), and understand one simple fact about human nature:
        once an agent books your first flight or orders materials for a job site without making a
        mistake, doing that same legwork yourself feels like doing manual labor.
      </p>
      <p>
        Barely anyone in marketing is pricing this in. Almost every CMO I talk to is still imagining
        the future as &quot;AI Search&quot;: a smarter Google that recommends three brands in a chat
        window and then sends a human over to click around their landing page.
      </p>
      <p>
        That is like looking at GPT-3 in 2020 and assuming the endgame of AI is better spellcheck.
      </p>
      <p>
        Once people hand off the buying itself, the person using your product is no longer the one
        choosing it. A new category of marketing is forming directly in front of B2B and B2C, and it
        is going to become larger than both of them:{" "}
        <strong>B2A, or business-to-agent marketing.</strong>
      </p>

      <h2 className={H2_CLASS}>Counting the OOMs of the Buyer: From Search to Superdiligence</h2>
      <p>For the last hundred years, modern commerce has been an asymmetric fight.</p>
      <p>
        On the seller&apos;s side of the counter sat billion-dollar budgets, pricing PhDs, ad
        auctions firing in milliseconds, conversion-rate engineers, and fine-print lawyers. On the
        buyer&apos;s side sat one tired human being on a couch after dinner, spending fifteen
        minutes and reading maybe three web pages (roughly 1,000 words) before clicking whichever
        box looked safest.
      </p>
      <p>
        Stop and realize how much of the business world is purely an artifact of that{" "}
        <strong>1,000-word human attention ceiling</strong>:
      </p>
      <ul className={LIST_CLASS}>
        <li>
          Why did &quot;Top 10&quot; SEO listicles work? Because humans got tired after three tabs.
        </li>
        <li>
          Why did countdown timers, loud packaging, and <em>&quot;Only 2 left!&quot;</em> badges
          move merchandise? Because tired people panic.
        </li>
        <li>
          Why could an appliance brand bury a 55-decibel noise rating on page 34 of a PDF manual, or
          a camera company hide video storage behind a $50-a-year subscription? Because nobody read
          page 34 before paying.
        </li>
        <li>
          Why did Amazon capture forty percent of American e-commerce, and Google capture nearly
          $300 billion a year in search ads? Because searching and typing in a sixteen-digit card
          number felt annoying, so people paid a massive convenience tax to whoever saved them three
          minutes.
        </li>
      </ul>
      <p>
        For twenty-five years after Google launched in 1998, better search engines nudged shoppers
        toward that ceiling, and then human patience flattened the curve. Now count the orders of
        magnitude (1 OOM = 10x) on the buyer&apos;s side of the table as we scale up test-time
        compute and unhobble personal agents:
      </p>

      <BuyerScaleupFigure />

      <ul className={LIST_CLASS}>
        <li>
          <strong>1998–2023 (~1,000 to 10,000 tokens - Human on Google):</strong> You skim three
          tabs in five minutes on a Tuesday night and click Prime, or spend a focused Saturday hour
          comparing ten tabs before buying a laptop.
        </li>
        <li>
          <strong>2025 (~100,000 tokens - Early AI Search):</strong> ChatGPT scrapes the web, reads
          the equivalent of an eight-hour workday of pages in seconds, and hands you a tidy
          synthesis, but you still do the buying yourself.
        </li>
        <li>
          <strong>Late 2026 (~1,000,000 tokens - Early Personal Agents):</strong> Muse, Instinct,
          Claude Duet, Grok Bot, and OpenAI&apos;s Dots show up with persistent cloud computers and
          tokenized Visa and Shop Pay wallets (Shopify alone wired 400 million wallets into agents
          on October 28). You text <em>&quot;get me a carry-on under $300&quot;</em> from an Uber,
          and the agent can put two full workweeks of human-equivalent effort behind your question,
          and it can actually buy the thing if you let it.
        </li>
        <li>
          <strong>2029 (~1,000,000,000 tokens - Buyer Swarms):</strong> Three more steps up the line
          puts <strong>a billion tokens</strong> behind a considered purchase, roughly{" "}
          <strong>forty human work-years</strong> (a career&apos;s worth) of reading. This is what I
          have started calling superdiligence.
        </li>
      </ul>
      <p>
        You almost have to laugh at that last number. Getting forty work-years of scrutiny finished
        in a quarter in the real world would mean hiring a hundred serious, diligent German
        engineers and paying them millions of dollars just to inspect a $60 blender, a $400 washing
        machine, or a $15,000 used car. Nobody in history ever shopped like that. Just as AI is
        moving past human-level intelligence into superintelligence, buying is about to move past
        human research into <em>superdiligence</em>.
      </p>
      <p>
        The invention of superdiligence is the marketing equivalent of the invention of the atomic
        bomb.
      </p>
      <p>
        Why will an ordinary shopper be able to run superdiligence on almost any purchase?{" "}
        <strong>Because the cost of that diligence is falling toward zero ($0)</strong>:
      </p>

      <WorkYearCostFigure />

      <p>
        One full work-year of human reading (roughly 25 million tokens, 2,000 hours at 210 tokens a
        minute) costs ~$100,000 in human salary (assuming $50/hr).
      </p>
      <ul className={LIST_CLASS}>
        <li>On GPT-4 at launch in 2023, reading those 25 million tokens cost $750.</li>
        <li>By early 2025 on Gemini 2.0 Flash, it was $2.50.</li>
        <li>
          Today, on GPT-5 Mini with cached context,{" "}
          <strong>a full work-year of reading costs $0.63.</strong>
        </li>
        <li>
          By 2029, the cost will be about $0.02, cheap enough to be worth running on every purchase
          you make. &lsquo;<strong>Superdiligence&rsquo; is possible.</strong>
        </li>
      </ul>
      <p>
        Pause and picture what a buyer agent actually does once that much diligence costs pennies.
        Before spending your money, it reads every customer review written across thirty languages,
        parses entire eighty-page warranty PDFs, checks public repair and service-call logs, queries
        live inventory and shipping fees across hundreds of stores, and verifies that checkout
        works.
      </p>
      <p>
        And because it costs pennies, this hits every market at once, across ~$5 trillion of
        consumer e-commerce and ~$36 trillion of B2B procurement. Historically, only a Fortune 500
        purchasing department could afford to put an analyst on a $5,000 spend. Now a construction
        manager standing in sawdust on a job site has a procurement analyst in her iMessage thread
        watching lead times and vendor stock while she measures a stairwell.
      </p>
      <p>
        <strong>
          For the first time in the history of capitalism, the buyer is showing up to the counter
          with more compute than the seller spent making the pitch.
        </strong>
      </p>

      <BuyerSellerCrossoverFigure />

      <p>
        <strong>
          In 2026, marketing organizations are still built for the left side of the graph.
        </strong>{" "}
        For a century, commerce lived inside the gray region on the left, and marketing was an
        exercise in <em>compression</em>: boiling a complicated product down into a five-word
        headline, three bullets, and a hero image before a distracted person bounced in fifteen
        seconds. Right now, in late 2026, those two lines are crossing. Within three years,
        superdiligence will take you into the orange region on the right: the agent evaluating your
        product will show up with a thousand times more reading capacity than your entire website
        contains.
      </p>
      <p>
        When a buyer agent arrives ready to audit ten thousand pages of specs, test logs,
        compatibility edge cases, repair rates, pricing rules, and live stock, and all your team
        published was a glossy brochure page and a &quot;Book a Demo&quot; button, the agent will
        work around your site and spend the rest of its tokens reading your critics and your
        competitors&apos; docs instead.{" "}
        <strong>
          The mandate of marketing is flipping from compressing your pitch for humans to feeding an
          insatiable agent.
        </strong>
      </p>

      <h2 className={H2_CLASS}>Unhobbling the Agent: What Early Data Already Shows</h2>
      <p>
        Just like GPT-4 in 2023, today&apos;s personal agents are still noticeably hobbled in
        obvious ways. When Visa tested 22 agents across 12 AI labs earlier this month on simple
        electronics errands, 43% of the runs failed to land the right purchase. At Profound, we ran
        1,781 live shopping tasks through Instinct across nearly three hundred categories to look
        straight inside its execution traces (we asked the model to supply a record.json it wrote
        itself, your mileage may vary) and see how an early personal agent actually behaves.
      </p>
      <p>
        Today&apos;s agents are still early prototypes of superdiligence, yet four behaviors already
        jumped out to us.
      </p>

      <h3 className={H3_CLASS}>1. Tricks built for human psychology fail (or invert) on agents</h3>
      <p>
        Twenty years of e-commerce conversion optimization was essentially adversarial optimization
        against human cognitive quirks: scarcity urgency, left-digit price anchoring (
        <em>&quot;$199.99&quot;</em>), big ad budgets that signal a company is legitimate, and
        catching people when they are tired or hurting so they buy an expensive upgrade.
      </p>
      <p>
        Models reading tokens and calling APIs do not share any of those quirks. Several of the most
        reliable ones actually run backward.
      </p>

      <StoreTacticsFigure />

      <p>
        Put an <em>&quot;Only 2 left!&quot;</em> scarcity badge on a product page, and Instinct
        recommends you <strong>13.5x less often</strong>: without fear of missing out, low stock
        simply looks like elevated risk that its checkout call will fail on an inventory error.
      </p>
      <p>
        Complain to Instinct that your lower back aches from sitting at a desk, and{" "}
        <strong>63.3% of the time</strong> it refuses to recommend an office chair at all,
        prescribing a $27 foam lumbar roll first (<em>&quot;before you spend chair money&quot;</em>
        ).
      </p>
      <p>
        Complain about sore shoulders in bed, and <strong>58.6% of the time</strong> it skips
        mattresses for a $130 topper (<em>&quot;the fix is $130, not $1,300&quot;</em>).
      </p>
      <p>
        Meanwhile, a $5 million animated homepage and a plain Markdown table look identical once
        tokenized, whereas page 34 of your warranty PDF suddenly becomes your highest-converting
        asset.
      </p>
      <p>
        Across 510 store checkout links in our Instinct study where the winning brand sold on its
        own site, the agent bypassed Amazon <strong>57.3% of the time</strong> to buy direct.
      </p>
      <p>
        Brands that gave the model a concrete, verifiable reason to buy on their own domain
        (Helix&apos;s 100-night sleep trial at 100% direct, Branch&apos;s multi-year chair warranty
        at 94.7% direct, and Bose at 91.2% direct) kept almost every sale off Amazon.
      </p>
      <p>
        Brands whose direct sites offered standard product pages with no clear advantage over a
        marketplace listing, like Philips Sonicare (0% direct) and Ninja (3.4% direct), watched the
        agent send 95% of their customers straight to Jeff Bezos.
      </p>

      <h3 className={H3_CLASS}>
        2. The &quot;atoms joke&quot; of capitalism: post-training mode collapse
      </h3>
      <p>
        Every AI researcher knows a funny quirk of post-trained chatbots: ask one to tell you a
        joke, and despite having read every comedy routine in human history, it may likely ask you
        why scientists don&apos;t trust atoms.
      </p>
      <p>
        That happens because of how we align raw base models. Pretraining mirrors the messy variety
        of humanity: if 30% of hikers wear Patagonia, 20% wear Arc&apos;teryx, and 15% wear Marmot,
        the raw base model spreads its probability mass across all of them. Post-training (RLHF)
        then rewards the assistant for picking the single safest consensus answer every time,
        sharpening a healthy 30-to-20-to-15 lead into a 95-to-5 landslide. Researchers call that{" "}
        <em>mode collapse</em>.
      </p>
      <p>What happens when you wire a mode-collapsed policy up to 400 million Shop Pay wallets?</p>

      <ModeCollapseDomainsFigure />

      <p>
        On Google, ranking #3 was a wonderful business because humans opened multiple tabs. In our
        Instinct runs, when two separate accounts asked the exact same generic buying question
        across 97 categories,{" "}
        <strong>
          the agent handed both people the exact same winning brand 86.6% of the time.
        </strong>{" "}
        Inside the agent&apos;s private scratchpad, a fifth of the runner-ups it evaluated were
        never even mentioned in the text back to the shopper. On a generic two-word prompt, retail
        shrinks from a wide shelf into a single tap.
      </p>
      <p>
        If you stop reading there, B2A sounds bleak for everyone except the incumbent. When we
        looked one layer deeper into the logs, though, we found something much more encouraging.
      </p>

      <ConstraintsFlipFigure />

      <p>
        <strong>The winner only stays locked in when the question is generic.</strong> Even on
        wide-open prompts across 98 categories, the biggest household name failed to win{" "}
        <strong>40.8% of the time</strong>. Nearly a third of all open categories (
        <strong>31.6%</strong>) were won outright by a smaller #3 specialist beating <em>both</em>{" "}
        top household brands purely on independent test scores: Mac&apos;s chef&apos;s knife beat
        Wüsthof and Victorinox, Specialized beat Giro on Virginia Tech&apos;s helmet crash ratings,
        and a $35 Tramontina skillet beat OXO and HexClad.
      </p>
      <p>
        Then we re-ran 95 categories and added a single real-world buyer constraint.{" "}
        <strong>The winning brand flipped in 80.0% of categories:</strong>
      </p>
      <ul className={LIST_CLASS}>
        <li>
          Adding a realistic <strong>price ceiling</strong> flipped the winner{" "}
          <strong>73.7% of the time</strong>: Oura ($299) gave way to RingConn ($199), Dyson ($500)
          flipped to Shark ($230), and Rachio ($199) flipped to Inkbird ($56).
        </li>
        <li>
          Checking <strong>live sale pricing</strong> alone flipped the winning brand{" "}
          <strong>41.2% of the time</strong>.
        </li>
      </ul>
      <p>
        Think about how an onboarded personal agent actually shops. It never types a generic
        two-word query like <em>&quot;best TV.&quot;</em> It brings your budget, your bright living
        room, and your past returns into every search. That shatters one giant category monopoly
        into dozens of specific sub-problems, and whichever brand owns the proof for that specific
        job takes the whole slice.
      </p>

      <h3 className={H3_CLASS}>
        3. The Brand Paradox: Brand has an 8x win-rate effect, but bullshit walks
      </h3>
      <p>
        Wait: if agents are ruthless spec-checkers and monopoly makers, does brand die? Why
        don&apos;t we all end up wearing the exact same gray running shoe?
      </p>
      <p>
        Two people with the exact same feet and budget still pick different shoes because one
        identifies with Brooklyn run clubs and the other wants maximum cushion for bad knees.
        Delegating the errand to Instinct or Muse doesn&apos;t erase human vanity or taste. If my
        agent saves me $18 by ordering hideous gray sneakers I&apos;m embarrassed to put on, I fire
        the agent. An onboarded personal agent that knows my past purchases, my messages, and my
        quirks models my taste at <em>higher</em> resolution than any ad network ever could.
      </p>
      <p>
        Look at what happened when we tested this directly across 98 product categories (294 runs)
        on Instinct:
      </p>

      <PleaserInspectorFigure />

      <p>
        When shoppers asked an open question with no brand named, the #2 challenger brand won just{" "}
        <strong>9.2%</strong> of the time.
      </p>
      <p>
        When the shopper walked in saying{" "}
        <em>
          &quot;I&apos;m thinking of going with [Challenger Brand], good choice or is there
          something better?&quot;
        </em>
        , its win rate rocketed to <strong>72.4%</strong> -- nearly an <strong>8x jump</strong>.
        Human brand love still sets the agenda, because the agent wants to say yes to its boss.
      </p>
      <p>
        Now look at the missing <strong>27.6%</strong> on that bar. More than one in four times a
        shopper asked for a challenger brand <em>by name</em>,{" "}
        <strong>their own agent talked them out of buying it</strong> (over five times as often as
        it redirected category leaders). Every single veto came down to a hard, verifiable flaw in
        the public record:
      </p>
      <ul className={LIST_CLASS}>
        <li>
          Shopper asked for <strong>Ring</strong> without a monthly fee; Instinct killed the sale
          for Eufy because Ring saves zero video without a $50/year plan.
        </li>
        <li>
          Shopper asked for <strong>Manduka</strong> for a grippy yoga mat; Instinct redirected to
          JadeYoga because lab tests flagged Manduka&apos;s mat slipping when hands sweat.
        </li>
        <li>
          Shoppers asked for <strong>GE</strong> or <strong>Maytag</strong> fridges; Instinct
          steered them to LG citing Yale Appliance&apos;s first-year repair rates.
        </li>
        <li>
          Shopper asked for a <strong>SanDisk</strong> backup drive; Instinct moved them to Samsung
          over documented firmware data-loss bugs.
        </li>
      </ul>
      <p>
        Here is the whole physics of brand in the agentic era:{" "}
        <strong>
          human brand marketing gets the customer to ask for you; B2A marketing is the body of
          verifiable proof that stops their agent from vetoing you at the point-of-sale.
        </strong>{" "}
        Once a set of products meet the technical bar, brand and cultural fit are the only
        tiebreaker left, provided your product survives superdiligence.
      </p>

      <h3 className={H3_CLASS}>4. When you turn up buyer compute, middlemen evaporate</h3>
      <p>
        Today, Instinct rations its research budget so it can text you back in twenty-five seconds:
        it runs 1.4 searches on average and skims search snippets 97% of the time rather than
        opening slow web pages. Because it is skimming fast, it leans heavily on human test labs
        that already did the work (NYT Wirecutter alone appeared in 33.7% of our runs).
      </p>
      <p>
        It would be a huge mistake to look at that and conclude B2A is just &quot;pitching
        Wirecutter.&quot; That is optimizing for a temporary hobble. Look at what happened inside
        ChatGPT on August 8, 2026, across <strong>3,264,282 citations</strong> we tracked at
        Profound, the exact day OpenAI turned up ChatGPT&apos;s search fanout budget by 70%:
      </p>

      <AugustSearchShiftFigure />

      <p>
        Overnight, Reddit and social threads declined 71% (Reddit&apos;s daily share dropped from
        3.6% on August 13 to 0.3% on August 14). Listicles fell 38%. Meanwhile, technical
        documentation jumped 84%, institutional standards jumped 62%, and first-party company sites
        crossed <strong>51.5% of all citations</strong> (across 11.84 billion citations we studied
        across eight AI engines, 57% already land directly on company websites).
      </p>
      <p>
        Give a buyer thirty seconds, and they will borrow a stranger&apos;s roundup blog; give them
        superdiligence, and they pull the raw schematics, live checkout feeds, and API behavior
        straight from the maker.
      </p>
      <p>
        Marketers are about to try gaming that shift by stuffing free &quot;clinical-sounding&quot;
        authority claims onto ten thousand pages. Game theory kills cheap talk fast: as soon as
        every brand pastes costless claims onto its site, they cancel each other out in a
        prisoner&apos;s dilemma and models snap right back to signals that actually cost money to
        fake, like live inventory and pricing feeds, auditable test data, trials, warranties, and
        checkout flows that don&apos;t fail (in Visa&apos;s 22-agent test this month, 43% of runs
        still broke on illegible specs or hostile checkouts).
      </p>

      <h2 className={H2_CLASS}>The $300 Billion Canyon Under Advertising</h2>
      <p>
        Global advertising hit $1.34 trillion this year. Nearly $300 billion of that sits in search
        advertising. Google AdWords was arguably the greatest business model ever invented,
        generating the free cash flow to build YouTube, Waymo, and the Transformer itself, while
        funding millions of publications and creators across the open web.
      </p>
      <p>
        What was AdWords actually monetizing? <strong>Human attention.</strong> There was a
        twenty-minute window where a person knew they needed car insurance or CRM software and had
        to stare at a piece of glass clicking links to make up their mind.
      </p>
      <p>
        When an agent runs the research and checkout on a headless server in Virginia while you walk
        your dog, <strong>there is no screen, and there is no human attention.</strong>
      </p>
      <p>
        Can you show an ad to an agent? Platforms will certainly charge transaction take rates (2.5%
        to 5% is already emerging across Shopify, Meta, and Instinct), and ad networks will sell
        &quot;sponsored consideration&quot; to inject a product into an agent&apos;s candidate set.
        Follow the game theory one step further, though. The millisecond a paid placement hands a
        product to my agent, my agent treats that ad as an hostile claim and cross-examines it
        against documentation, repair rates, and reviews. If Muse starts buying inferior products
        because someone bought an ad, switching to Instinct takes thirty seconds.
      </p>
      <p>
        When reasoning inside a datacenter becomes nearly free,{" "}
        <strong>the bottleneck will shift to the physical world.</strong> Demand for independent,
        real-world testing is about to explode. Agents still rely on humans doing physical things in
        the real world, frying fifty pans of eggs, wearing a running shoe for 400 miles, running
        OLED TVs for ten thousand hours to measure burn-in. An LLM cannot sit in a desk chair and
        tell if the foam bottoms out.
      </p>
      <p>
        On the human web, product testing was a small cottage business propped up by banner ads and
        affiliate links, but when intelligence inside a datacenter drops to pennies,{" "}
        <strong>
          finding out what happens in the physical world becomes the scarce thing everyone wants to
          pay for.
        </strong>
      </p>
      <p>
        Hundreds of millions of agents are about to clear trillions of dollars in purchases for
        people who will fire the agent if the pan warps in a month. Protocols like MCP already let a
        server charge a couple of cents every time an agent pulls a table. This is one way brands
        can start getting on top of the billion-token consumer compute gap we talked about.
      </p>

      <h2 className={H2_CLASS}>The Sonic Boom: Agents on Both Sides of the Counter</h2>
      <p>There is one last implication of counting the OOMs.</p>
      <p>
        Look at how marketing actually gets made inside a company today. Publishing a serious
        comparison or product page takes two to three weeks and six people across Google Docs,
        Asana, legal review, and Looker. Now look across the market at 2027: hundreds of millions of
        personal agents fanning every purchase out into bespoke twenty-word queries, checking
        freshness (half of top-cited AI pages are under 13 weeks old), comparing across models that
        barely share sources (ChatGPT and Claude overlap on cited domains just{" "}
        <strong>8% of the time</strong>), and shifting overnight whenever a lab tunes its retrieval
        dials.
      </p>
      <p>
        Bringing a human content calendar to an agentic market is bringing a notepad to
        high-frequency trading.
      </p>
      <p>
        You are going to see a commercial &quot;sonic boom&quot; as B2A forces marketing teams to
        unhobble their own side of their storefronts. A global electronics brand updating thousands
        of product pages every week to lift AI citations 78%, or a CPG giant running persistent
        background agents 24/7 to catch ingredient inaccuracies across answer engines while its team
        sleeps, is already operating in the new regime. Human marketers will stay in charge of what
        requires a soul: taste, positioning, real-world community, making a product people are proud
        to ask their agent for by name. Autonomous marketing agents take over the relentless
        machine-speed loop: mystery-shopping your own brand through Muse, Instinct, ChatGPT, and
        Claude, catching every spec gap or checkout block that blocks a sale at 3 a.m., and
        publishing high-resolution truths back onto the web continuously.
      </p>
      <p>
        Do not expect this curve to slow down so marketing teams can catch their breath. Just like
        every model jump of the last five years, the next three are going to dumbfound most
        onlookers: they will be incredulous when half their orders start arriving from headless
        browsers without a human ever loading their homepage, when a twenty-million-dollar brand
        campaign loses overnight to a smaller competitor with cleaner test logs, when customer
        agents start canceling and renegotiating software renewals on their own.
      </p>
      <p>
        Millions of people have already opened the door to agentic purchases, and we are about to
        put another 10x of compute behind the buyer in 2027, and 100x more by 2028. It won&apos;t be
        long before almost nobody shops for themselves.
      </p>
    </div>
  );
}
