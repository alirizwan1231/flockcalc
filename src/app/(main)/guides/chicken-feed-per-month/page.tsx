import type { Metadata } from "next";
import Link from "next/link";
import { CirclePlus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import FaqSection from "@/components/FaqSection";
import PageHead from "@/components/PageHead";
import { GuideCalcCards, GuideSection } from "@/components/Guide";
import { ogImage, site } from "@/lib/site";
import { faqSchema, type Faq } from "@/lib/schema";

const PATH = "/guides/chicken-feed-per-month";
const TITLE = "Chicken Feed Per Month: How Much Feed Do Chickens Eat?";
const DESC =
  "How much feed do chickens eat per month? A laying hen eats 7.5 lb a month: daily, monthly and bag figures for chicks, growers and layers by flock size.";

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
    q: "How much feed does a chicken eat per day?",
    a: "An adult laying hen eats about 0.25 lb (roughly 110 g) of feed a day — around 1.75 lb a week and 7.5 lb a month. Growers eat about 0.16 lb a day and young chicks about 0.08 lb a day averaged over their first six weeks. Appetite rises in cold weather and dips in heat.",
  },
  {
    q: "How much feed do 6 chickens eat per month?",
    a: "About 45 lb — just under one standard 50 lb bag. Six layers at 7.5 lb each per month is the standard planning figure, and it holds whether the hens are laying well or taking a winter break, because hens eat roughly the same all year.",
  },
  {
    q: "How long does a 50 lb bag of chicken feed last?",
    a: "For layers at 0.25 lb per bird per day, a 50 lb bag holds 200 bird-days: 10 hens finish it in about 20 days, 6 hens in about 33 days, and 20 hens in about 10 days. The Chicken Feed Calculator gives bags per month for your exact flock.",
  },
  {
    q: "How much does it cost to feed chickens per month?",
    a: "With the defaults used on this site — 10 layers and a $22, 50 lb bag — about $33 a month. Your figure moves with flock size and local feed prices; enter your own bag price in the calculator for an exact number. Feed is typically the largest running cost of keeping chickens.",
  },
  {
    q: "Do free-range chickens eat less feed?",
    a: "A little, in the growing season. Hens with good forage may get 10–20% of their intake from the range in spring and summer. Treat it as a bonus, not a plan: keep layer feed available free-choice year-round, because forage alone is short on the protein and calcium laying needs.",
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
        crumb="Chicken Feed Guide"
        title="Chicken Feed Per Month: How Much Feed Do Chickens Eat?"
        lede="A laying hen eats about 0.25 lb of feed a day — roughly 7.5 lb a month — and that one figure unlocks everything else."
      />

      <section className="section-block" aria-labelledby="g6-rates-heading">
        <p className="kicker" aria-hidden="true">
          <CirclePlus size={16} />
          <span>01</span>&nbsp;&nbsp;Daily rates
        </p>
        <h2 id="g6-rates-heading">The daily rates everything is built on</h2>
        <p>
          Ask a feed store how much feed your flock will eat and you will get a
          shrug. But chicken appetites are remarkably predictable. Feed use is
          quoted per day because that is how hens experience it, and it scales
          cleanly. These are the same rates the FlockCalc calculators use:
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Stage</th>
                <th>Age</th>
                <th>Feed per bird per day</th>
                <th>Feed per bird per month</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Chicks</td>
                <td>0–6 weeks</td>
                <td>about 0.08 lb</td>
                <td>about 2.4 lb</td>
              </tr>
              <tr>
                <td>Growers</td>
                <td>7–17 weeks</td>
                <td>about 0.16 lb</td>
                <td>about 4.8 lb</td>
              </tr>
              <tr>
                <td>Layers</td>
                <td>18+ weeks</td>
                <td>about 0.25 lb (110 g)</td>
                <td>about 7.5 lb</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="table-note">
          The layer rate is the only one most keepers live with for long, and it
          is steady: about 1.75 lb a week, 7.5 lb a month, roughly 90 lb a year
          per hen. Appetite is not perfectly flat — it rises in cold weather,
          when birds burn more energy staying warm, and dips in heat — so your
          real monthly use will wobble a little around the planning rates
          rather than landing exactly on them.
        </p>
      </section>

      <GuideSection
        num="02"
        label="Flock table"
        title="Monthly feed by flock size (layers)"
        id="g6-flock-heading"
      >
        <p>Multiply the layer rate up and the feed-store trips plan themselves:</p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Laying hens</th>
                <th>Per day</th>
                <th>Per month</th>
                <th>50 lb bags per month</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>4</td>
                <td>1 lb</td>
                <td>30 lb</td>
                <td>0.6</td>
              </tr>
              <tr>
                <td>6</td>
                <td>1.5 lb</td>
                <td>45 lb</td>
                <td>0.9</td>
              </tr>
              <tr>
                <td>10</td>
                <td>2.5 lb</td>
                <td>75 lb</td>
                <td>1.5</td>
              </tr>
              <tr>
                <td>12</td>
                <td>3 lb</td>
                <td>90 lb</td>
                <td>1.8</td>
              </tr>
              <tr>
                <td>20</td>
                <td>5 lb</td>
                <td>150 lb</td>
                <td>3</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          The most common backyard flock — 6 hens — gets through 45 lb a month,
          which is just under one standard 50 lb bag. That is a useful rhythm:
          roughly a bag a month, every month, whether the hens are laying well
          or taking a winter break. Hens eat about the same in the months they
          lay badly, which is why feed is a fixed cost and eggs are the variable
          one. In metric, the layer rate is about 3.4 kg per hen per month, so
          10 hens need about 34 kg a month.
        </p>
      </GuideSection>

      <GuideSection
        num="03"
        label="Bag life"
        title="How long does a bag actually last?"
        id="g6-bag-heading"
      >
        <p>
          Bag life is the same maths seen from the other end. A 50 lb bag of
          layer feed holds about <strong>200 bird-days</strong> at 0.25 lb per
          bird per day:
        </p>
        <ul className="tight">
          <li>
            <strong>6 hens</strong> finish a 50 lb bag in about{" "}
            <strong>33 days</strong>
          </li>
          <li>
            <strong>10 hens</strong> finish it in about <strong>20 days</strong>
          </li>
          <li>
            <strong>20 hens</strong> finish it in about <strong>10 days</strong>
          </li>
        </ul>
        <p>
          If your bag is emptying noticeably faster than that, the feed is
          going somewhere other than into hens: spillage around the feeder,
          wild birds and rodents helping themselves, or feed that got wet and
          was thrown away. If it lasts much longer, check the birds are
          actually eating well. Either way, expected bag life is a cheap
          health-and-waste monitor you get for free. Smaller bags change
          nothing but the trip count: a 40 lb bag holds 160 bird-days, so 6
          hens finish one in about 27 days.
        </p>
      </GuideSection>

      <GuideSection
        num="04"
        label="Worked example"
        title="Worked example: 10 layers for one month"
        id="g6-example-heading"
      >
        <p>
          The{" "}
          <Link href="/chicken-feed-calculator">Chicken Feed Calculator</Link>{" "}
          defaults make a clean worked example:
        </p>
        <ul className="tight">
          <li>
            <strong>Birds:</strong> 10 laying hens at 0.25 lb a day each
          </li>
          <li>
            <strong>Per day:</strong> 10 × 0.25 = <strong>2.5 lb</strong>
          </li>
          <li>
            <strong>Per week:</strong> 2.5 × 7 = <strong>17.5 lb</strong>
          </li>
          <li>
            <strong>Per month:</strong> 10 × 7.5 = <strong>75 lb</strong>
          </li>
          <li>
            <strong>Bags:</strong> 75 ÷ 50 = <strong>1.5 bags per month</strong>
          </li>
          <li>
            <strong>Cost:</strong> at $22 for a 50 lb bag, 1.5 × $22 ={" "}
            <strong>$33 a month</strong>
          </li>
        </ul>
        <p>
          Run the same flock as growers instead and the month looks different:
          10 growers at 0.16 lb a day eat 48 lb a month — about one 50 lb bag.
          Ten chicks average 24 lb a month across their first six weeks. And
          what does the layers&rsquo; $33 buy in eggs? At the standard rate of
          4.5 eggs per hen per week, 10 hens lay about 45 eggs a week — roughly
          195 eggs a month. The{" "}
          <Link href="/cost-per-egg-calculator">Cost Per Egg Calculator</Link>{" "}
          divides the feed bill by those eggs if you want the per-egg figure.
        </p>
      </GuideSection>

      <GuideSection
        num="05"
        label="Mistakes"
        title="The mistakes that make feed maths lie"
        id="g6-mistakes-heading"
      >
        <p>
          <strong>Restricting feed to save money.</strong> Layers are normally
          fed free-choice, with feed available all day, and healthy hens
          regulate their own intake well — a laying hen stops at roughly what
          she needs. Restricting feed reduces laying before it reduces anything
          else, so the &ldquo;saving&rdquo; costs eggs.
        </p>
        <p>
          <strong>Budgeting on free-range.</strong> Hens with good forage may
          get 10–20% of their intake from the range in spring and summer. Treat
          that as a bonus, not a plan: forage alone is short on the protein and
          calcium laying needs, so layer feed stays available free-choice
          year-round.
        </p>
        <p>
          <strong>Losing feed after you buy it.</strong> Spilled, wet or
          rodent-eaten feed is feed you paid for that made no eggs. Raised
          feeders, sealed dry storage and not overfilling are usually the
          single biggest saving available to a small flock — bigger than any
          price difference between brands.
        </p>
        <p>
          <strong>Feeding the wrong stage.</strong> The three rates exist
          because the feeds differ, not just the amounts. Chicks, growers and
          layers each get a feed mixed for that stage; the amounts in this
          guide assume the right feed in the hopper.
        </p>
      </GuideSection>

      <FaqSection faqs={faqs} index="06" />

      <GuideSection
        num="07"
        label="Bottom line"
        title="The bottom line"
        id="g6-bottom-line-heading"
      >
        <p>
          One hen, 7.5 lb a month. Everything else is multiplication: 6 hens
          need 45 lb, 10 hens need 75 lb, a 50 lb bag holds 200 bird-days, and
          bags per month is just your flock&rsquo;s monthly total divided by
          the bag size. Feed your birds free-choice, store the bags dry and
          sealed, and put your own flock size and bag price into the{" "}
          <Link href="/chicken-feed-calculator">Chicken Feed Calculator</Link> —
          then check the result against your real bag life once, and you will
          know whether the difference is waste, weather or wild birds.
        </p>
      </GuideSection>

      <GuideCalcCards
        num="08"
        slugs={["chicken-feed-calculator", "cost-per-egg-calculator"]}
      />
    </div>
  );
}
