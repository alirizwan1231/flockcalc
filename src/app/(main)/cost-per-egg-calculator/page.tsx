import type { Metadata } from "next";
import Link from "next/link";
import { CirclePlus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import EggCostCalc from "@/components/EggCostCalc";
import { CalcBadge } from "@/components/CalcChrome";
import FaqSection from "@/components/FaqSection";
import PageHead from "@/components/PageHead";
import RelatedTools from "@/components/RelatedTools";
import { ogImage, site, toolBySlug } from "@/lib/site";
import { breadcrumbSchema, faqSchema, toolSchema, type Faq } from "@/lib/schema";
import { eggCost, fmt, money, r2 } from "@/lib/math";

const tool = toolBySlug("cost-per-egg-calculator");
const TITLE = `Cost Per Egg Calculator — What a Dozen Backyard Eggs Really Costs`;
const DESC =
  "Free cost per egg calculator: enter hens, laying rate and your feed bag price to see your true cost per egg and per dozen, and whether you beat the store price.";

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
    q: "How much feed does a laying hen eat?",
    a: "About 0.25 lb (roughly 110 g) of layer feed per day — around 1.75 lb a week and 7.5 lb a month. That is the standard planning figure used by feed companies and extension guides, and it is what this calculator uses.",
  },
  {
    q: "What does one backyard egg cost?",
    a: "With 6 hens laying 5 eggs a week and a $25 bag of feed, the worked example on this page gives about $0.22 per egg, or $2.60 per dozen, feed only. Your number moves with your feed price, laying rate and how many extra costs you include.",
  },
  {
    q: "Why are my home eggs sometimes more expensive than store eggs?",
    a: "Scale. Commercial farms buy feed by the tonne and house thousands of hens per worker, so their cost per egg is very low. A backyard flock wins on freshness, taste, food miles and enjoyment — and often beats free-range or organic store prices, even when it cannot beat the cheapest battery eggs.",
  },
  {
    q: "Which costs should I include besides feed?",
    a: "Feed is usually 70–80% of the running cost. Bedding, grit, oyster shell, treats and the occasional replacement hen make up most of the rest. Add them in the optional monthly costs field for a fuller picture. One-off setup costs (coop, fencing) are not included — spread over years of eggs, they add a few cents per egg.",
  },
  {
    q: "Does cost per egg change through the year?",
    a: "Yes. Hens eat roughly the same amount all year but lay fewer eggs in winter and during moulting, so your cost per egg rises in those months and falls in spring. The calculator uses your average laying rate, so use a realistic yearly average (4–5 eggs a week for most breeds) rather than a spring peak.",
  },
  {
    q: "How can I lower my cost per egg?",
    a: "Buy feed in larger bags or on offer, store it dry so none is wasted, choose productive breeds, and keep hens through their best laying years. Reducing feed waste — raised feeders, rodent-proof storage — is usually the single biggest saving.",
  },
  {
    q: "How much does one hen cost to feed for a year?",
    a: "At 0.25 lb a day, one hen eats 7.5 lb a month and about 90 lb a year. Priced from a $25, 40 lb bag — about $0.63 a pound — that is roughly $56 a year in feed. Laying 5 eggs a week she returns about 260 eggs for it, which is exactly where the $2.60 cost per dozen comes from.",
  },
  {
    q: "How much does cost per dozen rise when laying drops to 4 eggs a week?",
    a: "By about a quarter. Six hens eat the same 45 lb of feed ($28.13) whatever they lay, but at 4 eggs per hen per week the monthly total falls from 130 eggs to 104. Cost per egg rises from about $0.22 to $0.27, and the dozen from $2.60 to about $3.25 — the main reason winter eggs cost more than spring eggs.",
  },
  {
    q: "Does keeping more hens make each egg cheaper?",
    a: "Not on feed alone: cost per dozen stays at about $2.60 for 2 hens or 20, because each hen brings her own appetite and her own eggs. A bigger flock does spread the fixed extras thinner — $10 a month of bedding and grit adds about $0.92 per dozen over 6 hens' 130 monthly eggs, but only about $0.46 per dozen over 12 hens' 260.",
  },
  {
    q: "What feed price do I need to beat a $4 store dozen?",
    a: "Work backwards from the eggs. Six hens laying 5 a week give 130 eggs a month, so a $4 dozen — $0.33 an egg — allows a monthly feed bill of about $43. At 45 lb a month that means feed at up to roughly $0.96 a pound, about $38 for a 40 lb bag, before extras. Keepers paying $25 a bag are comfortably inside it.",
  },
];

const TABLE_HENS = [2, 4, 6, 8, 10, 12, 20];

export default function EggCostPage() {
  return (
    <div className="wrap">
      <JsonLd data={toolSchema(tool)} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(tool)} />

      <PageHead
        crumb="Cost Per Egg Calculator"
        title="Cost Per Egg Calculator"
        lede={
          <>
            &ldquo;Free eggs&rdquo; are not quite free — the feed bag sees to
            that. Enter your flock size, laying rate and feed price to find your
            honest cost per egg and per dozen, and how it compares with the
            store.
          </>
        }
      />

      <CalcBadge />
      <EggCostCalc />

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
              A laying hen eats about{" "}
              <strong>
                <Link href="/chicken-feed-calculator">
                  0.25 lb of feed a day
                </Link>
              </strong>
              , which
              is <strong>7.5 lb a month</strong> — the standard planning figure in
              extension poultry guides. The calculator multiplies that by your
              hens, prices it from your feed bag, adds any extra monthly costs you
              enter, and divides by the eggs you collect (
              <strong>hens × eggs per week × 52 ÷ 12</strong> for a monthly total).
            </p>
            <p>
              Worked example with the default values: 6 hens eat 45 lb of feed a
              month, costing $28.13 from a $25 / 40 lb bag. They lay about 130 eggs
              a month, so each egg costs about $0.22 — <strong>$2.60 per dozen</strong>,
              against a $4 store dozen. Change any input above and your own numbers
              update instantly.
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
              <Link className="btn" href="/how-many-chickens-do-i-need">
                How many chickens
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
        <h2 id="table-heading">Cost per egg by flock size</h2>
        <p>
          Using the default feed price ($25 per 40 lb bag) and 5 eggs per hen
          per week, feed only:
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Hens</th>
                <th>Feed per month</th>
                <th>Feed cost per month</th>
                <th>Eggs per month</th>
                <th>Cost per dozen</th>
              </tr>
            </thead>
            <tbody>
              {TABLE_HENS.map((h) => {
                const r = eggCost({
                  hens: h,
                  eggsPerHenWeek: 5,
                  bagPrice: 25,
                  bagWeightLb: 40,
                  extraMonthly: 0,
                });
                return (
                  <tr key={h}>
                    <td>{h} hens</td>
                    <td>{fmt(r.monthlyFeedLb)} lb</td>
                    <td>{money(r2(r.feedCost))}</td>
                    <td>about {fmt(Math.round(r.monthlyEggs))}</td>
                    <td>{money(r2(r.costPerDozen))}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="table-note">
          Notice the cost per dozen stays flat — feed and eggs both scale with
          flock size. What actually moves your cost per egg is the feed price
          and the laying rate, not the number of hens. Not sure how many hens
          you need? Start with the{" "}
          <Link href="/how-many-chickens-do-i-need">
            how many chickens calculator
          </Link>
          .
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
              Worked example: 10 hens on a $30 feed bag
            </h2>
          </div>
          <div className="body-col">
            <p>
              Say you keep 10 hens laying 5 eggs a week each, and your
              layer feed costs $30 for a 40 lb bag. Feed first: each hen
              eats 0.25 lb a day, which is 7.5 lb a month, so the flock
              eats 10 × 7.5 = <strong>75 lb a month</strong>. The bag
              price per pound is $30 ÷ 40 = $0.75, so monthly feed costs
              75 × $0.75 = <strong>$56.25</strong>. Eggs next: 10 hens ×
              5 eggs × 52 ÷ 12 = about <strong>217 eggs a month</strong>.
              Feed cost per egg is $56.25 ÷ 217 = about $0.26 —{" "}
              <strong>$3.12 per dozen</strong>.
            </p>
            <p>
              Now add the extras most keepers actually pay: $10 a month
              for bedding, grit and oyster shell. The monthly total
              becomes $66.25, and the cost per egg rises to $66.25 ÷ 217
              = about $0.31 — <strong>$3.67 per dozen</strong>. That is
              the honest figure to compare with your store&rsquo;s
              free-range dozen: on a 10-hen flock, $10 of extras adds
              about 55 cents to every dozen. The same flock on the $25 default bag
              would come in at $2.60 a dozen feed-only, so bag price
              alone swings the answer by half a dollar.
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
              Why feed price and laying rate set the cost, not flock size
            </h2>
          </div>
          <div className="body-col">
            <p>
              Look at the table above: 2 hens or 20, the cost per dozen
              barely moves. That is because feed and eggs scale together
              — every added hen brings her own 7.5 lb monthly appetite
              and her own eggs to divide it by. The per-egg figure is
              really a per-hen figure: one hen&rsquo;s monthly feed cost
              divided by one hen&rsquo;s monthly eggs. Flock size cancels
              out, which leaves exactly two levers that matter: what a
              pound of feed costs you, and how many eggs each hen
              actually lays.
            </p>
            <p>
              Both levers are stronger than they look. Drop the laying
              rate from 5 to 4 eggs a week — a normal winter dip — and
              the default 6-hen flock still eats its 45 lb and $28.13 of
              feed, but spread over 104 eggs instead of 130: the dozen
              climbs from $2.60 to about $3.25. Feed price works in
              reverse: a 40 lb bag at $20 instead of $25 cuts the pound
              price from about $0.63 to $0.50, and the dozen falls to
              about $2.08. That is why the{" "}
              <Link href="/chicken-feed-calculator">
                chicken feed calculator
              </Link>
              &rsquo;s waste habits — dry, rodent-proof storage, raised
              feeders — show up directly in this answer.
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
            <h2 id="mistakes-heading">Four cost-per-egg mistakes</h2>
          </div>
          <div className="body-col">
            <p>
              <strong>Using the spring laying rate all year.</strong>{" "}
              Six eggs a week in May is real, but it is not an average:
              hens slow in winter and stop while moulting, so 4–5 eggs a
              week across the year is the honest figure for most breeds.
              Cost the flock at its spring peak and you understate the
              true cost per egg by a fifth or more — the feed bill, at
              0.25 lb per hen per day, never takes a month off.
            </p>
            <p>
              <strong>Forgetting that non-layers eat too.</strong> The
              hen who is moulting, the older hen in semi-retirement and
              any rooster in the pen all eat the same 0.25 lb a day and
              lay nothing. If three of your nine birds are not laying,
              your feed is divided by six hens&rsquo; eggs, not nine.
              Count every bird eating from the bag when you judge the
              flock&rsquo;s real laying rate.
            </p>
            <p>
              <strong>Pricing feed by the bag instead of the pound.</strong>{" "}
              A $12 bag sounds cheap until you notice it holds 10 lb —
              $1.20 a pound, nearly double the $0.63 a pound of a $25,
              40 lb bag. Same hens, same eggs, but the small-bag
              flock&rsquo;s cost per dozen jumps from $2.60 to roughly
              $5.00. Always convert to price per pound before comparing
              bags, brands or shops.
            </p>
            <p>
              <strong>
                Loading the whole coop into one month — or leaving extras
                at zero.
              </strong>{" "}
              Feed is 70–80% of the running cost, so bedding, grit and
              oyster shell belong in the extras field; leave them out and
              the answer flatters you. The opposite error is charging the
              entire coop build to this year&rsquo;s eggs: spread over
              five-plus years of laying it adds a few cents per egg. Not
              sure how many hens your egg habit justifies? Start with
              the{" "}
              <Link href="/how-many-chickens-do-i-need">
                how many chickens calculator
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} index="06" />
      <RelatedTools currentSlug={tool.slug} />
    </div>
  );
}
