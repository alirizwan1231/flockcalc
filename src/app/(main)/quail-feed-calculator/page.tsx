import type { Metadata } from "next";
import Link from "next/link";
import { CirclePlus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import QuailFeedCalc from "@/components/QuailFeedCalc";
import { CalcBadge } from "@/components/CalcChrome";
import FaqSection from "@/components/FaqSection";
import PageHead from "@/components/PageHead";
import RelatedTools from "@/components/RelatedTools";
import { ogImage, site, toolBySlug } from "@/lib/site";
import { breadcrumbSchema, faqSchema, toolSchema, type Faq } from "@/lib/schema";
import { fmt, quailFeed, r1 } from "@/lib/math";

const tool = toolBySlug("quail-feed-calculator");
const TITLE = `Quail Feed Calculator — Daily & Monthly Quail Feed`;
const DESC =
  "Free quail feed calculator: daily and monthly feed for quail chicks and adults in grams, kilos and pounds, with 50 lb bags per month and cost. No sign-up.";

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
    q: "How much feed does a quail eat per day?",
    a: "An adult Coturnix quail eats about 20–25 g of feed a day — this calculator uses 22 g. Chicks average around 12 g a day across their first weeks, starting on just a few grams and climbing quickly. In teaspoons that is roughly 4–5 teaspoons per adult bird per day, before spillage.",
  },
  {
    q: "How long does a 50 lb bag of quail feed last?",
    a: "A 50 lb (22.7 kg) bag holds about 1,000 adult-quail-days: a covey of 20 adults gets through it in roughly 7 weeks, and 50 adults in about 3 weeks. The calculator shows your exact bags-per-month figure.",
  },
  {
    q: "What protein level does quail feed need?",
    a: "Higher than chicken feed. Quail chicks are typically started on a game bird or turkey starter around 24–28% protein, and adult layers do best around 20–24% protein with added calcium. Standard 16% chicken layer feed is too low in protein for quail to lay and feather well.",
  },
  {
    q: "Can quail eat chicken feed?",
    a: "Adults can survive on it, but they will usually lay less and feather worse — the protein is too low and the calcium balance is aimed at hens. If game bird feed is unavailable, a 20%+ protein chick starter (unmedicated for layers) is a closer match than layer pellets. Chicks should never be raised on low-protein feed.",
  },
  {
    q: "Why is my quail feed use higher than the calculator says?",
    a: "Almost always spillage. Quail bill feed out of open dishes enthusiastically, and a tray-style feeder can lose a third of its contents to the cage floor. Feeders with narrow slots or a grill over the trough bring real-world use much closer to the calculated 22 g.",
  },
  {
    q: "How much feed do 10 quail eat?",
    a: "Ten adult quail eat 220 g of feed a day — 6.6 kg a month — so one 50 lb (22.7 kg) bag lasts them about three and a half months. That small appetite is exactly why quail suit keepers who are short on space and storage.",
  },
  {
    q: "What does it cost to feed quail for a month?",
    a: "Work it out in bags. Twenty adult quail eat 13.2 kg a month, which is 0.58 of a 50 lb bag — so the monthly cost is a little over half of whatever you pay for a bag of game bird feed. Fifty adults get through about 1.45 bags a month. Enter your own bag price in the calculator above for the exact figure.",
  },
  {
    q: "Do quail need grit or extra calcium?",
    a: "On a proper game bird layer feed, calcium is already covered, and quail eating only crumble or pellets don't need grit — they only need insoluble grit (small stones) if they eat whole grains, seeds or garden greens that must be ground in the gizzard. If your layers are on a grower ration instead, offer crushed oyster shell in a separate dish so the hens can top up their own calcium.",
  },
  {
    q: "How long does quail feed keep?",
    a: "Milled feed is at its best within about two to three months of milling — vitamins fade and the fats in the grain slowly turn rancid. Buy what the covey will eat in a month or two (the bags-per-month figure above tells you how much that is), store it sealed, cool and dry, and check the mill date printed on the bag rather than the date you bought it.",
  },
];

const TABLE_BIRDS = [6, 12, 20, 30, 50, 100];

export default function QuailFeedPage() {
  return (
    <div className="wrap">
      <JsonLd data={toolSchema(tool)} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(tool)} />

      <PageHead
        crumb="Quail Feed Calculator"
        title="Quail Feed Calculator"
        lede="Quail eat grams, not scoops. Enter your covey size and stage for daily and monthly feed in grams, kilos and pounds — and how far a feed bag actually goes."
      />

      <CalcBadge />
      <QuailFeedCalc />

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
              Two standard intakes drive everything:{" "}
              <strong>adults about 22 g of feed a day</strong> and{" "}
              <strong>chicks about 12 g a day</strong> averaged over the early
              weeks. Multiply by your birds for the daily total, by 30 for the
              month, and divide by the 22.7 kg in a standard 50 lb bag for
              bags per month.
            </p>
            <p>
              Worked example: 20 adult quail eat <strong>440 g a day</strong> —
              about a pound — which is 13.2 kg a month, or a little over half
              a 50 lb bag. That is the whole laying covey fed for roughly the
              cost of feeding two hens, which is why quail are the entry point
              so many keepers start with. The{" "}
              <Link href="/guides/quail-feed-per-month">
                quail feed per month guide
              </Link>{" "}
              breaks the monthly totals down by covey size.
            </p>
            <div className="btn-row">
              <Link className="btn" href="/chicken-feed-calculator">
                Chicken feed
              </Link>
              <Link className="btn" href="/quail-coop-size-calculator">
                Quail coop size
              </Link>
              <Link className="btn" href="/how-many-quail-do-i-need">
                How many quail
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
        <h2 id="table-heading">Adult quail feed by covey size</h2>
        <p>
          Adult Coturnix at 22 g per bird per day, bags counted at 50 lb
          (22.7 kg).
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Adult quail</th>
                <th>Per day</th>
                <th>Per day (lb)</th>
                <th>Per month</th>
                <th>Per month (lb)</th>
                <th>Bags / month</th>
              </tr>
            </thead>
            <tbody>
              {TABLE_BIRDS.map((b) => {
                const r = quailFeed({ birds: b, gPerDay: 22, bagPrice: 0 });
                return (
                  <tr key={b}>
                    <td>{b} quail</td>
                    <td>{fmt(r.perDayG)} g</td>
                    <td>{fmt(r1(r.perDayLb))} lb</td>
                    <td>{fmt(r1(r.perMonthKg))} kg</td>
                    <td>{fmt(r1(r.perMonthLb))} lb</td>
                    <td>{fmt(r1(r.bagsPerMonth))}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section-block" aria-labelledby="example-heading">
        <div className="prose-grid">
          <div>
            <p className="kicker" aria-hidden="true">
              <CirclePlus size={16} />
              <span>03</span>&nbsp;&nbsp;Example
            </p>
            <h2 id="example-heading">Worked example: from 30 chicks to a laying covey</h2>
          </div>
          <div className="body-col">
            <p>
              A keeper hatches 30 Coturnix chicks and plans to keep 24
              adults. The feed budget falls into two very different
              stages.
            </p>
            <p>
              Chick stage: 30 chicks × 12 g = <strong>360 g a day</strong>.
              Across the six weeks to adult size (42 days) that totals
              about <strong>15 kg</strong> — roughly two-thirds of one
              50 lb bag grows the entire batch, which is why a small bag
              of starter is the right buy even when the big bag looks
              better value. Adult stage: 24 birds × 22 g ={" "}
              <strong>528 g a day</strong>, or <strong>15.8 kg a month</strong>{" "}
              — about 0.7 of a 50 lb bag, so one bag lasts roughly six
              weeks (43 days).
            </p>
            <p>
              Notice the planning trap: the covey's monthly appetite
              barely changes between the chick month and the laying
              months, but the feed itself must — starter at 24–28%
              protein first, then a layer ration. The{" "}
              <Link href="/guides/quail-cage-size-guide">
                quail cage size and setup guide
              </Link>{" "}
              covers the housing side of the same first six weeks, and
              the{" "}
              <Link href="/how-many-quail-do-i-need">
                how many quail calculator
              </Link>{" "}
              works backwards from eggs to covey size if you are still
              deciding numbers.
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
            <h2 id="reasoning-heading">Why quail out-eat their size</h2>
          </div>
          <div className="body-col">
            <p>
              Twenty-two grams sounds trivial until you weigh the bird.
              A laying Coturnix hen weighs roughly 200–250 g and
              produces a 10–12 g egg on most days — proportionally a
              bigger daily output than a chicken manages, from a body a
              tenth of the size. Her daily feed is close to a tenth of
              her body weight, and it has to carry the protein for that
              egg plus one of the fastest growth curves in poultry:
              adult size by about six weeks, laying soon after.
            </p>
            <p>
              That is why the protein figures are non-negotiable —
              24–28% for chicks, 20–24% for layers, against 16% in
              chicken layer feed. The 12 g chick figure in this
              calculator is an average across the ramp: a day-old chick
              eats only a few grams, a five-week-old nearly the adult
              amount. Budgeting on the average is what makes the monthly
              totals come out right.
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
            <h2 id="mistakes-heading">Four quail feeding mistakes</h2>
          </div>
          <div className="body-col">
            <p>
              <strong>Chicken starter for quail chicks.</strong>{" "}
              Standard chick starter runs several points below the
              24–28% protein quail chicks need. They grow slowly on it,
              feather poorly and come into lay late. Game bird or turkey
              starter is the correct first bag.
            </p>
            <p>
              <strong>Crumble too coarse for day-olds.</strong> A newly
              hatched quail is tiny, and standard crumble pieces can be
              too big for it to manage in the first days. Grind the
              starter fine — a coffee grinder or a rolling pin does it —
              for the first week, or chicks can lose condition beside a
              full feeder.
            </p>
            <p>
              <strong>Budgeting per layer.</strong> Roosters and growing
              youngsters eat at adult rates and lay nothing. Budget on
              total beaks in the cage, not on the hens whose eggs you
              counted.
            </p>
            <p>
              <strong>Open dishes.</strong> Quail bill feed sideways
              out of open trays with real enthusiasm — a third of the
              bag can end up scratched into the bedding. Slot or
              grill-covered feeders pay for themselves within a bag or
              two.
            </p>
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} index="06" />
      <RelatedTools currentSlug={tool.slug} />
    </div>
  );
}
