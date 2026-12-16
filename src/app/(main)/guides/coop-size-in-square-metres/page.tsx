import type { Metadata } from "next";
import Link from "next/link";
import { CirclePlus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import FaqSection from "@/components/FaqSection";
import PageHead from "@/components/PageHead";
import { GuideCalcCards, GuideSection } from "@/components/Guide";
import { ogImage, site } from "@/lib/site";
import { faqSchema, type Faq } from "@/lib/schema";

const PATH = "/guides/coop-size-in-square-metres";
const TITLE = "Chicken Coop Size in Square Metres: The Metric Chart";
const DESC =
  "A standard hen needs about 0.37 m² of coop and 0.93 m² of run: the full metric chart for 4 to 25 hens, with metric build sizes, roost lengths in metres and box counts.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${site.url}${PATH}` },
  openGraph: {
    type: "website",
    url: `${site.url}${PATH}`,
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
    q: "How many square metres does a chicken need?",
    a: "About 0.37 m² of coop floor per standard hen (that is the 4 sq ft rule converted), plus about 0.93 m² of run per hen (10 sq ft). Bantams need roughly 0.2–0.28 m² of coop and about 0.75 m² of run each.",
  },
  {
    q: "How many chickens can I keep in a 6 m² coop?",
    a: "About 16 standard hens: 6 ÷ 0.37 ≈ 16. They would also need about 15 m² of run alongside it, roughly 4.9 m of roost in total, and 5 nesting boxes. The floor area alone is never the whole answer — run, roost and boxes scale with the same flock.",
  },
  {
    q: "What size coop do I need for 6 hens in metres?",
    a: "About 2.2 m² — a 1.2 × 1.8 m coop is the natural metric build — plus about 5.6 m² of run, 1.8 m of roost and 2 nesting boxes. Six hens also eat roughly 21 kg of feed a month, at about 115 g per hen per day.",
  },
  {
    q: "Is 0.37 m² per hen the minimum or the comfortable figure?",
    a: "It is the comfortable figure — the 4 sq ft planning rate most keepers and guides use. The tight end of the accepted range is about 0.33 m² per hen (3.5 sq ft), workable with a generous run. Below that, feather pecking, bullying and filthy bedding start to appear whatever the run looks like.",
  },
  {
    q: "How do I convert a coop plan from feet to metres?",
    a: "Convert the floor area you need, not the building: a square metre is roughly 10.8 square feet, so divide a square-foot figure by 10.8. A '4×8 ft coop' is 1.22 × 2.44 m — and metric sheet goods come in 2.4 × 1.2 m panels, so design the building out of the sheets you can actually buy, to the area the hens need.",
  },
  {
    q: "How much coop and run do 15 hens need in square metres?",
    a: "At the standard metric rates, 15 hens need 15 × 0.37 = 5.55 m² of coop — a 1.8 × 3.1 m build gives about 5.6 m² — and 15 × 0.93 = 13.95, so about 14 m² of run. Add 15 × 30 cm = 4.5 m of roost and 15 ÷ 3.5 = 4.29, rounded up to 5 nesting boxes.",
  },
  {
    q: "How do I convert square feet to square metres accurately?",
    a: "Multiply the square-foot figure by 0.0929, or divide it by about 10.8 — both give the same answer. So 100 sq ft of coop is 9.29 m², and 250 sq ft of run is about 23.2 m². Never use 0.3048 for an area: that is the linear feet-to-metres factor, and it will inflate the answer more than threefold.",
  },
  {
    q: "What are the square-metre rates for bantams?",
    a: "Bantams need about 0.2–0.28 m² of coop floor each and about 0.75 m² of run each — noticeably less than a standard hen’s 0.37 and 0.93 m², but not half. Roost and boxes do not shrink with the bird: allow roughly 30 cm of bar per bantam, and one nesting box per 3–4 hens, exactly as for standards.",
  },
  {
    q: "How much feed do 12 hens eat in a month, in kilograms?",
    a: "About 41 kg. The metric feed rate is roughly 115 g per hen per day, so 12 hens eat 12 × 115 g = 1.38 kg a day, and 1.38 × 30 = 41.4 kg across a 30-day month. Two 25 kg sacks therefore cover a month with a little to spare, as long as the bin keeps the second sack dry.",
  },
];

export default function GuidePage() {
  return (
    <div className="wrap">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: TITLE,
          description: DESC,
          url: `${site.url}${PATH}`,
          publisher: {
            "@type": "Organization",
            name: site.name,
            url: site.url,
          },
        }}
      />
      <JsonLd data={faqSchema(faqs)} />

      <PageHead
        crumb="Coop Size Guide"
        title="Coop Sizes in Square Metres"
        lede="Most coop advice is written in square feet — no help when your tape measure, your materials and your brain all work in metres. Here is the whole chart in metric, from the start."
      />

      <section className="section-block" aria-labelledby="g25-answer-heading">
        <p className="kicker" aria-hidden="true">
          <CirclePlus size={16} />
          <span>01</span>&nbsp;&nbsp;The numbers
        </p>
        <h2 id="g25-answer-heading">The short answer: 0.37 m² of coop per hen</h2>
        <p>
          The standard planning rates, converted exactly rather than roughly:{" "}
          <strong>about 0.37 m² of coop floor per standard hen</strong> and{" "}
          <strong>about 0.93 m² of run per hen</strong>, with roughly{" "}
          <strong>30 cm of roost per bird</strong> and one nesting box per
          3–4 hens. Bantams run smaller: about 0.2–0.28 m² of coop and 0.75 m²
          of run each.
        </p>
        <p>The full chart, metric builds included:</p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Hens</th>
                <th>Coop (m²)</th>
                <th>A build that fits</th>
                <th>Run (m²)</th>
                <th>Roost (m)</th>
                <th>Boxes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>4</td>
                <td>1.5</td>
                <td>1.2 × 1.2 m</td>
                <td>3.7</td>
                <td>1.2</td>
                <td>2</td>
              </tr>
              <tr>
                <td>6</td>
                <td>2.2</td>
                <td>1.2 × 1.8 m</td>
                <td>5.6</td>
                <td>1.8</td>
                <td>2</td>
              </tr>
              <tr>
                <td>8</td>
                <td>3.0</td>
                <td>1.5 × 2.0 m</td>
                <td>7.4</td>
                <td>2.4</td>
                <td>3</td>
              </tr>
              <tr>
                <td>10</td>
                <td>3.7</td>
                <td>1.8 × 2.1 m</td>
                <td>9.3</td>
                <td>3.0</td>
                <td>3</td>
              </tr>
              <tr>
                <td>12</td>
                <td>4.5</td>
                <td>1.8 × 2.4 m</td>
                <td>11.1</td>
                <td>3.7</td>
                <td>4</td>
              </tr>
              <tr>
                <td>16</td>
                <td>5.9</td>
                <td>2.0 × 3.0 m</td>
                <td>14.9</td>
                <td>4.9</td>
                <td>5</td>
              </tr>
              <tr>
                <td>20</td>
                <td>7.4</td>
                <td>2.4 × 3.0 m</td>
                <td>18.6</td>
                <td>6.1</td>
                <td>6</td>
              </tr>
              <tr>
                <td>25</td>
                <td>9.3</td>
                <td>3.0 × 3.0 m</td>
                <td>23.2</td>
                <td>7.6</td>
                <td>8</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="table-note">
          Every figure is the same planning rate the FlockCalc calculators
          use, in metres throughout: coop 0.37 m² per hen, run 0.93 m², roost
          30 cm, boxes at hens ÷ 3.5 rounded up.
        </p>
      </section>

      <GuideSection
        num="02"
        label="Working in metres"
        title="Worked examples, metric in and metric out"
        id="g25-examples-heading"
      >
        <p>
          From a plot: the garden offers a 2 × 3 m footprint for the building.
          That is 6 m² of coop — divide by 0.37 and the honest capacity is{" "}
          <strong>16 hens</strong>, with about 15 m² of run to find alongside
          it (a 3 × 5 m run), 4.9 m of roost and 5 boxes. From a flock: twelve
          hens need 4.5 m², so a 1.8 × 2.5 m coop, an 11 m² run and 3.7 m of
          roost. Neither answer needed a single imperial number.
        </p>
        <p>
          The{" "}
          <Link href="/chicken-coop-size-calculator">
            Chicken Coop Size Calculator
          </Link>{" "}
          toggles between imperial and metric natively — enter your flock in
          the units you think in and it works in m² rather than converting as
          an afterthought. Feed maths converts too: the ¼ lb per hen per day
          is about <strong>115 g</strong>, so six hens eat roughly{" "}
          <strong>21 kg a month</strong>.
        </p>
      </GuideSection>

      <GuideSection
        num="03"
        label="Materials"
        title="The one warning about translations"
        id="g25-materials-heading"
      >
        <p>
          If you read coop plans from US sources, remember the{" "}
          <em>rates</em> convert exactly but the <em>buildings</em>{" "}
          don&rsquo;t. A &ldquo;4×8 coop&rdquo; is 1.22 × 2.44 m, and American
          sheet goods come in 4×8 ft panels while metric sheets are
          2.4 × 1.2 m. Convert the floor area you need first, then design the
          building out of the sheets you can actually buy. The number of hens
          doesn&rsquo;t care which system measured their house.
        </p>
        <p>
          Two anchor conversions cover most on-the-spot checks: a square metre
          is roughly 10.8 square feet, and a metre of roost serves about three
          hens. With those two, any imperial plan can be sanity-checked
          standing in the run with a tape measure in one hand — and the
          imperial versions of these flock sizes live in our{" "}
          <Link href="/guides/chicken-coop-size-for-10-hens">
            chicken coop size chart
          </Link>{" "}
          if you ever need both.
        </p>
      </GuideSection>

      <GuideSection
        num="04"
        label="Worked example"
        title="Worked example: an 18-hen flock planned entirely in metres"
        id="g25-example-heading"
      >
        <p>
          Take Marta, who is stepping up to 18 laying hens to supply her
          household and two neighbours, and who thinks, measures and buys
          entirely in metric. Start with the floor. At the comfortable
          rate the sum is 18 × 0.37 = 6.66 m², so she builds 2.4 × 3.0 m =
          7.2 m² — a footprint that lands above the figure she needs and
          suits the 2.4 × 1.2 m sheets on sale locally. At the tight rate
          it would be 18 × 0.33 = 5.94 m², but the sheet-friendly build
          hands her the comfortable figure for free.
        </p>
        <p>
          Next, the run: 18 × 0.93 = 16.74 m², laid out as 4 × 4.2 m =
          16.8 m² beside the house and split across the middle, giving two
          halves of 8.4 m² each for rotation. Inside, roost comes to
          18 × 30 cm = 5.4 m, built as three level bars of 1.8 m. Boxes
          follow from 18 ÷ 3.5 = 5.14, rounded up to 6, set in one row
          along the short wall so egg collection is a single walk.
        </p>
        <p>
          Finally, feed: 18 × 115 g = 2.07 kg a day, and 2.07 × 30 =
          62.1 kg a month — about 62 kg, so a sealed bin holding a full
          month&rsquo;s supply is part of the plan, not an afterthought.
          Run your own flock size through the{" "}
          <Link href="/chicken-feed-calculator">Chicken Feed Calculator</Link>{" "}
          and the{" "}
          <Link href="/chicken-coop-size-calculator">
            Chicken Coop Size Calculator
          </Link>{" "}
          and every one of these sums comes back in m², metres and
          kilograms, with no imperial detour.
        </p>
      </GuideSection>

      <GuideSection
        num="05"
        label="Reasoning"
        title="Why the metric rates are not round numbers"
        id="g25-reasoning-heading"
      >
        <p>
          The rates look oddly precise — 0.37 and 0.93 — because they are
          exact conversions, not metric inventions: 4 sq ft × 0.0929 =
          0.37 m², and 10 sq ft × 0.0929 = 0.93 m². The hen&rsquo;s need
          did not change when the units did. That is also why rounding the
          rates for tidiness is a trap in both directions: planning at a
          neat 0.4 m² quietly inflates every build, while rounding down to
          0.3 m² drops below even the tight end of the accepted range,
          0.33 m², and the flock pays for the tidiness.
        </p>
        <p>
          Area and length convert differently, and keeping them apart is
          the whole game. A length converts once — 1 ft of roost becomes
          roughly 30 cm of bar — but an area converts by the square of the
          factor, which is why a square metre holds about 10.8 sq ft
          rather than 3.3. Keepers who convert a floor area with the
          length factor get a building that is wildly wrong in one
          direction or the other. Our{" "}
          <Link href="/guides/how-much-space-do-chickens-really-need">
            space guide
          </Link>{" "}
          explains what the rates themselves are protecting, in either
          unit system.
        </p>
        <p>
          In practice, metric sheet sizes rescue most plans from false
          precision anyway. Builds land on 1.2 m and 2.4 m increments, so
          the finished coop usually sits a little above the calculated
          minimum — and as the worked example shows, that margin is a
          feature in winter, not waste.
        </p>
      </GuideSection>

      <GuideSection
        num="06"
        label="Mistakes"
        title="Mistakes metric keepers make when converting coop sizes"
        id="g25-mistakes-heading"
      >
        <p>
          The commonest error is converting an area with the length
          factor: 100 sq ft × 0.3048 gives 30.48 m², when the true figure
          is 100 × 0.0929 = 9.29 m² — a coop costed at more than three
          times its real size, or, run the other way, a flock squeezed
          into a third of the floor it needs. The second is rounding
          0.37 down to 0.3 because it is easier maths: for 18 hens that
          hands over 5.4 m² instead of 6.66 m², under the tight rate
          before a single fitting goes in. Check any converted footprint
          in the{" "}
          <Link href="/chicken-run-size-calculator">
            Chicken Run Size Calculator
          </Link>{" "}
          before you order materials.
        </p>
        <p>
          The third mistake is copying an American plan&rsquo;s building
          instead of its area — ordering for a &ldquo;4×8 coop&rdquo;
          without noticing that metric sheets are 2.4 × 1.2 m, so the
          build fights the materials from the first cut. The fourth is
          converting the coop and stopping there: the run at 0.93 m² per
          hen, the roost at 30 cm per bird and the boxes at hens ÷ 3.5
          all scale with the same flock, and a metric coop beside an
          unconverted guess of a run is only half a plan.
        </p>
        <p>
          The last is measuring the building instead of the floor inside
          it. Outside dimensions flatter every coop, and on a small build
          the wall thickness, linings and a floor-standing feeder can take
          a meaningful share of the area the hens were promised. Measure
          wall to wall inside, and count what the birds can actually
          stand on.
        </p>
      </GuideSection>

      <FaqSection faqs={faqs} index="07" />

      <GuideSection
        num="08"
        label="Bottom line"
        title="The bottom line"
        id="g25-bottom-line-heading"
      >
        <p>
          Plan in the units you build in: <strong>0.37 m² of coop and
          0.93 m² of run per standard hen</strong>, 30 cm of roost, one box
          per 3–4 hens. Six hens: a 1.2 × 1.8 m coop and 5.6 m² of run.
          Sixteen: 6 m² and 15 m². The hens are housed to exactly the same
          standard as any flock measured in feet — the chart above just starts
          where a metric keeper starts.
        </p>
      </GuideSection>

      <GuideCalcCards
        num="09"
        slugs={[
          "chicken-coop-size-calculator",
          "chicken-run-size-calculator",
          "nesting-box-calculator",
        ]}
      />
    </div>
  );
}
