import type { Metadata } from "next";
import Link from "next/link";
import { CirclePlus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import HensCalc from "@/components/HensCalc";
import { CalcBadge } from "@/components/CalcChrome";
import FaqSection from "@/components/FaqSection";
import PageHead from "@/components/PageHead";
import RelatedTools from "@/components/RelatedTools";
import { ogImage, site, toolBySlug } from "@/lib/site";
import { breadcrumbSchema, faqSchema, toolSchema, type Faq } from "@/lib/schema";

const tool = toolBySlug("how-many-chickens-do-i-need");
const TITLE = `How Many Chickens Do I Need? — Hens Per Household Calculator`;
const DESC =
  "How many chickens do you need for your eggs? Enter weekly egg use and laying rate to get your hens, a buffer hen for moulting season, and their coop space.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${site.url}${tool.path}` },
  openGraph: {
    type: "website",
    url: `${site.url}${tool.path}`,
    siteName: site.name,
    title: TITLE,
    description: DESC,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESC,
    images: [ogImage.url],
  },
};

const faqs: Faq[] = [
  {
    q: "How many chickens do I need for a dozen eggs a week?",
    a: "For 12 eggs a week: 2 heavy layers (at 6 eggs each), 3 average layers (at 5 each), or 3 light/heritage layers (at 4 each). Add one buffer hen and most households should start with 3–4 hens for a reliable dozen a week.",
  },
  {
    q: "How many hens does a family of four need?",
    a: "If each person eats about 5 eggs a week, a family of four needs 20 eggs a week. That is 4 average-laying hens at minimum, and 5 with a buffer hen — the most common starting flock size for a family.",
  },
  {
    q: "How many eggs does one hen lay per week?",
    a: "It depends on breed and age. Heavy-laying hybrids average about 6 eggs a week in their first two years, most dual-purpose backyard breeds about 5, and heritage or ornamental breeds about 4. All hens slow down in winter and during their yearly moult.",
  },
  {
    q: "Do I need a rooster for hens to lay eggs?",
    a: "No. Hens lay eggs whether or not a rooster is present — a rooster is only needed if you want fertile eggs for hatching chicks. Many suburbs and towns allow hens but not roosters, and your egg supply is unaffected.",
  },
  {
    q: "Why does the calculator add a buffer hen?",
    a: "Because laying is not constant. Each hen stops for several weeks a year to moult, may go broody in spring, and lays less in short winter days. One extra hen smooths out those gaps so your household rarely runs out of eggs.",
  },
  {
    q: "When do young hens start laying?",
    a: "Most pullets start laying at 18–24 weeks old, depending on breed and season. If you are raising chicks rather than buying point-of-lay hens, plan for roughly five months before the first egg.",
  },
  {
    q: "How many hens does a family of two need?",
    a: "About 3. Two people eating roughly 10 eggs a week need 2 average layers, and the buffer hen makes 3 — which is also the sensible minimum flock size.",
  },
  {
    q: "How many eggs do 6 hens lay in a week?",
    a: "About 30 from average layers (6 × 5). Expect roughly 36 from heavy layers and 24 from heritage breeds — and less in winter and during the moult.",
  },
  {
    q: "Do hens lay an egg every day?",
    a: "No. Even the best hybrids average about 6 eggs a week, not 7. A laying cycle runs slightly longer than 24 hours and hens take rest days, which is why the calculator works in weekly rates.",
  },
  {
    q: "What happens to egg supply as hens get older?",
    a: "It tapers. Hens lay best in years one and two and gradually less each year after. Plan replacements a year ahead if a steady supply matters, and expect the flock's average rate to drift toward the heritage column with age.",
  },
];

const TABLE: Array<{ eggs: number }> = [10, 20, 30, 40, 50, 60].map((eggs) => ({
  eggs,
}));

export default function HensPage() {
  return (
    <div className="wrap">
      <JsonLd data={toolSchema(tool)} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(tool)} />

      <PageHead
        crumb="How Many Chickens Do I Need?"
        title="How Many Chickens Do I Need?"
        lede="Work backwards from breakfast. Tell the calculator how many eggs your household eats each week and how well your chosen breeds lay, and it gives you the flock size — plus the extra buffer hen experienced keepers swear by."
      />

      <CalcBadge />
      <HensCalc />

      <section className="section-block" aria-labelledby="how-heading">
        <div className="prose-grid">
          <div>
            <p className="kicker" aria-hidden="true">
              <CirclePlus size={16} />
              <span>01</span>&nbsp;&nbsp;Method
            </p>
            <h2 id="how-heading">How it works</h2>
          </div>
          <div className="body-col">
            <p>
              The formula is:{" "}
              <strong>
                hens needed = your weekly eggs ÷ eggs laid per hen per week
              </strong>
              , rounded up. Laying rates come from typical breed performance used
              in extension poultry guides: hybrid layers around 6 eggs a week,
              standard dual-purpose breeds around 5, and heritage breeds around 4
              in their prime laying years.
            </p>
            <p>
              We then recommend <strong>one buffer hen</strong> on top. Hens pause
              laying while moulting, some go broody and stop for weeks, and
              everyone slows down in winter. The buffer hen is the difference
              between &ldquo;usually enough eggs&rdquo; and &ldquo;eggs every
              week&rdquo;. The coop and run figures shown use the standard
              allowance of 3.5 sq ft of coop and 10 sq ft of run per bird — see
              the{" "}
              <Link href="/chicken-coop-size-calculator">
                chicken coop size calculator
              </Link>{" "}
              to plan the build properly. Then work out what they will eat
              with the{" "}
              <Link href="/chicken-feed-calculator">
                chicken feed calculator
              </Link>
              .
            </p>
            <div className="btn-row">
              <Link className="btn" href="/quail-coop-size-calculator">
                Quail coop
              </Link>
              <Link className="btn" href="/chicken-coop-size-calculator">
                Chicken coop
              </Link>
              <Link className="btn" href="/duck-coop-size-calculator">
                Duck coop
              </Link>
              <Link className="btn" href="/cost-per-egg-calculator">
                Cost per egg
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block" aria-labelledby="table-heading">
        <p className="kicker" aria-hidden="true">
          <CirclePlus size={16} />
          <span>02</span>&nbsp;&nbsp;Reference
        </p>
        <h2 id="table-heading">Hens needed by weekly egg target</h2>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Eggs wanted per week</th>
                <th>Heavy layers (6/wk)</th>
                <th>Average layers (5/wk)</th>
                <th>Light / heritage (4/wk)</th>
              </tr>
            </thead>
            <tbody>
              {TABLE.map(({ eggs }) => (
                <tr key={eggs}>
                  <td>{eggs} eggs</td>
                  <td>{Math.ceil(eggs / 6)} hens</td>
                  <td>{Math.ceil(eggs / 5)} hens</td>
                  <td>{Math.ceil(eggs / 4)} hens</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="table-note">
          Minimum hens, before the buffer hen. Add 1 to whichever column matches
          your breeds for a flock that keeps laying through moulting season.
        </p>
      </section>

      <section className="section-block" aria-labelledby="example-heading">
        <div className="prose-grid">
          <div>
            <p className="kicker" aria-hidden="true">
              <CirclePlus size={16} />
              <span>03</span>&nbsp;&nbsp;Example
            </p>
            <h2 id="example-heading">
              Worked example: a family of five that bakes
            </h2>
          </div>
          <div className="body-col">
            <p>
              A family of five gets through about 30 eggs a week once
              weekend baking joins the weekday breakfasts. They fancy
              heritage layers, which average 4 eggs a week in their prime
              years. The maths: 30 ÷ 4 = 7.5, rounded up to{" "}
              <strong>8 hens</strong> — then add the buffer hen, giving a
              working flock of <strong>9</strong>. That flock sets the
              build. Coop: 9 × 3.5 sq ft = <strong>31.5 sq ft</strong>,
              which a 5 × 7 ft or 6 × 6 ft build covers. Run: 9 × 10 sq
              ft = <strong>90 sq ft</strong> of outdoor space.
            </p>
            <p>
              Now run the same breakfast through hybrid layers at 6 eggs
              a week. Thirty eggs needs just 5 hens, plus the buffer
              makes <strong>6 hens</strong> — and 6 × 3.5 ={" "}
              <strong>21 sq ft of coop</strong>, a noticeably smaller and
              cheaper build, with a 60 sq ft run. Same omelettes, three
              fewer birds, ten fewer square feet of housing. That is the
              point worth taking from this example: breed choice is a
              housing decision, not just an egg decision. Pick the breed
              first, then size everything else with the{" "}
              <Link href="/chicken-coop-size-calculator">
                chicken coop size calculator
              </Link>{" "}
              before any timber is cut.
            </p>
          </div>
        </div>
      </section>

      <section className="section-block" aria-labelledby="reasoning-heading">
        <div className="prose-grid">
          <div>
            <p className="kicker" aria-hidden="true">
              <CirclePlus size={16} />
              <span>04</span>&nbsp;&nbsp;Reasoning
            </p>
            <h2 id="reasoning-heading">
              Why the weekly average flatters your flock
            </h2>
          </div>
          <div className="body-col">
            <p>
              The 4, 5 and 6 eggs-per-week rates in the calculator are
              prime-laying-year averages, and the word
              &ldquo;average&rdquo; is doing heavy lifting. A hen lays
              best in her first two years; from the third year the rate
              tapers a little more each season, so a flock bought all at
              once slowly slides down the columns of the table above
              even though nothing has gone wrong. An average also hides
              the calendar. Short winter days cut laying sharply — some
              heritage hens stop almost entirely between November and
              February — because laying is triggered by daylight, not by
              how well the hens are fed.
            </p>
            <p>
              Then there is the moult. Every hen drops out of lay for
              several weeks a year while she replaces her feathers, and
              a flock that moults together can go from full production
              to almost nothing in a fortnight. Add the occasional broody
              hen sitting on an empty nest for three weeks, and the
              &ldquo;average&rdquo; week turns out to be one of the
              better weeks. This is exactly why the calculator rounds up
              and then adds a buffer hen on top: rounding covers the
              fraction, and the buffer hen covers the biology. Together
              they are what turns a paper average into eggs in the
              kitchen every week of the year, rather than a surplus in
              May and a trip to the shop in December.
            </p>
          </div>
        </div>
      </section>

      <section className="section-block" aria-labelledby="mistakes-heading">
        <div className="prose-grid">
          <div>
            <p className="kicker" aria-hidden="true">
              <CirclePlus size={16} />
              <span>05</span>&nbsp;&nbsp;Mistakes
            </p>
            <h2 id="mistakes-heading">Four ways the hen count goes wrong</h2>
          </div>
          <div className="body-col">
            <p>
              <strong>Planning on peak lay.</strong> First-spring pullets
              lay like machines, and it is tempting to count the flock
              on those numbers. They do not last: the same hens in their
              third winter will lay noticeably less. If your household
              genuinely needs the eggs, plan on the breed&rsquo;s
              settled average and treat the pullet spring as a bonus to
              give away to neighbours.
            </p>
            <p>
              <strong>Starting with 2 hens.</strong> Two hens satisfy the
              maths for a small household and fail the biology.
              Chickens are flock animals with a pecking order; lose one
              of a pair — to a fox, an illness, simple old age — and you
              are left with a single, stressed hen and an urgent search
              for companions she may not accept. Start with at least 3,
              so the flock survives a loss as a flock.
            </p>
            <p>
              <strong>Forgetting winter.</strong> A flock counted exactly
              in May, when every hen is laying at her best, runs short
              by December, when short days and the moult arrive
              together. Count for the worst month you still want eggs
              in, or accept the buffer hen as the price of a year-round
              supply.
            </p>
            <p>
              <strong>Ignoring local limits.</strong> Many towns cap hen
              numbers — often at 4–6 birds — ban roosters outright, or
              set rules on how close a coop may sit to a boundary. None
              of that appears in any calculator. Check your local rules
              before the coop is built and the hens are ordered, not
              after a neighbour complains and the flock you planned no
              longer fits the limit.
            </p>
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} index="06" />
      <RelatedTools currentSlug={tool.slug} />
    </div>
  );
}
