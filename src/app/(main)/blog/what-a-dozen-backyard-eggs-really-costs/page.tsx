import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import FaqSection from "@/components/FaqSection";
import PageHead from "@/components/PageHead";
import { GuideCalcCards, GuideSection } from "@/components/Guide";
import { ogImage, site } from "@/lib/site";
import { faqSchema, type Faq } from "@/lib/schema";

const PATH = "/blog/what-a-dozen-backyard-eggs-really-costs";
const TITLE = "What a Dozen Backyard Eggs Really Costs";
const DESC =
  "Feed-only maths puts a backyard dozen at about $2.60. The honest all-in figure is $2–4. Here is every hidden cost between the two numbers — and how to pull yours down.";
const DATE = "2026-11-06";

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
    q: "How much does one backyard egg cost in feed alone?",
    a: "About $0.22. A laying hen eats roughly a quarter pound of feed a day, and a hen in lay produces around 5 eggs a week in season. Work a typical 6-hen flock through a month — about 45 lb of feed for roughly 130 eggs — and the feed inside each egg comes to roughly 22 cents, or about $2.60 a dozen.",
  },
  {
    q: "Are backyard eggs cheaper than store-bought eggs?",
    a: "Usually not, once everything is counted. The cheapest supermarket dozen can undercut a backyard flock's honest all-in cost of $2–4 a dozen, because the coop, bedding, equipment and non-laying months all have to be paid for by the eggs that do arrive. What the backyard dozen wins on is freshness, yolk quality and knowing exactly how the hens live.",
  },
  {
    q: "What is the biggest hidden cost of backyard eggs?",
    a: "Time spent not laying. Pullets eat for 18–24 weeks before their first egg, hens slow down or stop through the winter moult while still eating their quarter pound a day, and older hens lay less each year while eating the same. Those eggs that never arrive still carry feed costs, and they push the real cost per dozen up more than any single purchase does.",
  },
  {
    q: "How can I lower my cost per dozen?",
    a: "Cut feed waste first — a flock clearing far more than a quarter pound per bird per day is usually feeding wild birds or scattering pellets, and feeder design fixes that cheaper than a bigger feed budget. Then right-size the flock to the eggs your household actually eats, and favour productive laying breeds if eggs are the main goal.",
  },
];

export default function BlogPostPage() {
  return (
    <div className="wrap">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: TITLE,
          description: DESC,
          url: `${site.url}${PATH}`,
          datePublished: DATE,
          author: { "@type": "Organization", name: site.name, url: site.url },
          publisher: {
            "@type": "Organization",
            name: site.name,
            url: site.url,
          },
        }}
      />
      <JsonLd data={faqSchema(faqs)} />

      <PageHead
        crumb="Blog · Egg Costs"
        title="What a Dozen Backyard Eggs Really Costs"
        lede="“Free eggs” is the first myth of chicken keeping. Here is the second: that the feed bill is the whole story."
      />
      <p className="byline">By the FlockCalc team · 6 November 2026</p>

      <GuideSection
        num="01"
        label="The feed-only number"
        title="The feed-only number: about $2.60 a dozen"
        id="b1-feed-only-heading"
      >
        <p>
          Every egg-cost conversation starts from one small, reliable figure: a
          laying hen eats about a quarter of a pound of feed a day. It is not
          glamorous, but everything in backyard egg economics is just that
          number multiplied by birds and days.
        </p>
        <p>
          Run it through a typical small flock. Six hens eat about 1.5 lb a day
          between them, which is roughly 45 lb a month. At $25 for a 40 lb bag
          of layer feed, that is about $28 of feed a month. In season, those
          same six hens, laying around 5 eggs each per week, produce roughly
          130 eggs a month. Divide the feed bill by the eggs and you land at
          about <strong>$0.22 per egg — roughly $2.60 a dozen, feed only</strong>.
        </p>
        <p>
          When we built the{" "}
          <Link href="/cost-per-egg-calculator">Cost Per Egg Calculator</Link>,
          we kept that feed-only figure as its own separate line, because it is
          genuinely useful: feed is the cost a keeper controls most directly,
          through bag price, wastage and how much ends up feeding the local
          sparrows. But it is a benchmark, not an answer. Stopping at $2.60 is
          how “free eggs” survives as an idea — the number is real, it is just
          not the whole bill.
        </p>
      </GuideSection>

      <GuideSection
        num="02"
        label="The missing costs"
        title="What the feed-only number leaves out"
        id="b1-missing-heading"
      >
        <p>
          Start with the consumables that are not feed. Hens need bedding in
          the coop and nest boxes, and it is replaced on a rhythm whether eggs
          arrive or not. Layers need grit and oyster shell available — cheap
          per bag, but a permanent line item. There are feeders and drinkers
          that crack, split or simply wear out, and the occasional health
          expense: mite treatment, wormer, a hen that needs isolating and
          extra care.
        </p>
        <p>
          Then there is the structure itself. A coop, run and fencing might
          cost anything from a couple of hundred dollars for a modest build to
          well past a thousand for a handsome one. However it was paid for, the
          honest way to count it is spread across its working life: a $600
          setup that serves for ten years is $60 a year — $5 a month — that
          the eggs quietly have to cover. Nobody writes that cheque monthly,
          which is exactly why it disappears from the mental maths.
        </p>
        <p>
          Add those lines to the feed bill for our 6-hen flock and the monthly
          total climbs from about $28 towards $35–45, depending on how grand
          the housing is and how it is counted. The eggs did not change. The
          honesty did.
        </p>
      </GuideSection>

      <GuideSection
        num="03"
        label="The delayed costs"
        title="The costs that arrive on a delay"
        id="b1-delayed-heading"
      >
        <p>
          The sneakiest costs in egg maths are not purchases at all. They are
          stretches of time when feed goes in and no eggs come out.
        </p>
        <p>
          A pullet eats for roughly 18 to 24 weeks before her first egg. Six
          pullets raised from chicks consume months of feed — and the brooder
          electricity, bedding and chick starter that go with them — before
          the egg account receives a single deposit. Then, every year, laying
          follows daylight: the same hens that gave 5 eggs a week at peak slow
          down or pause through the darkest months and the annual moult, while
          still eating their quarter pound a day. And laying steps down with
          age, so a beloved four-year-old hen may produce half her first-year
          total on a full-price diet.
        </p>
        <p>
          None of this is a reason not to keep hens. It is a reason the annual
          figures matter more than the peak ones. Our guide to{" "}
          <Link href="/guides/cost-to-keep-6-hens-for-a-year">
            what it costs to keep 6 hens for a full year
          </Link>{" "}
          works the same flock across all twelve months — 540 lb of feed and
          about 1,560 eggs — which is where the feed-only cost and the all-in
          cost finally meet reality.
        </p>
      </GuideSection>

      <GuideSection
        num="04"
        label="The honest figure"
        title="So what does a dozen really cost? $2–4, all in"
        id="b1-honest-heading"
      >
        <p>
          Put it together — feed, bedding, consumables, equipment and housing
          spread over its life, and the non-laying stretches averaged in — and
          a well-run small flock lands at roughly{" "}
          <strong>$2 to $4 per dozen, all in</strong>. Tidy, efficient setups
          with modest housing sit at the low end; elaborate coops, small
          flocks carrying big fixed costs, and flocks kept mostly for pleasure
          sit at the high end.
        </p>
        <p>
          That range invites an obvious question: the cheapest supermarket
          dozen can cost less than that. True — and worth saying out loud.
          Backyard eggs rarely win a spreadsheet fight against the bottom
          shelf. What they win on is everything the spreadsheet cannot price:
          eggs collected the day they were laid, yolks from hens you can watch
          from the kitchen window, shells and whites with real structure, and
          a flock that turns kitchen scraps and garden time into breakfast.
          The honest framing is not “free eggs” or “expensive eggs”. It is a
          fairly priced hobby, with breakfast included.
        </p>
        <p>
          Your own figure depends on your flock size, your bag price and what
          you count — which is exactly the calculation the{" "}
          <Link href="/cost-per-egg-calculator">Cost Per Egg Calculator</Link>{" "}
          is built to do: feed-only and all-in side by side, from your real
          numbers rather than ours.
        </p>
      </GuideSection>

      <GuideSection
        num="05"
        label="Pulling it down"
        title="Three levers that actually lower your cost per dozen"
        id="b1-levers-heading"
      >
        <p>
          If the all-in number bothers you, these are the levers that move it,
          in the order they usually pay:
        </p>
        <ul className="tight">
          <li>
            <strong>Attack feed waste.</strong> A flock consistently clearing
            well above a quarter pound per bird per day is usually not eating
            the difference — it is scattering it, or feeding wild birds. A
            better feeder, feed stored dry and sealed, and pellets instead of
            easily billed-out mash can cut the biggest line item without a
            single hen noticing. The{" "}
            <Link href="/chicken-feed-calculator">Chicken Feed Calculator</Link>{" "}
            shows what your flock <em>should</em> be getting through, which is
            the baseline that exposes the waste.
          </li>
          <li>
            <strong>Right-size the flock.</strong> Fixed costs spread across
            more hens make each dozen cheaper — but only up to the eggs your
            household actually eats. Surplus eggs given away are lovely; they
            are not a cost saving. The cheapest dozen is the one from a flock
            sized to your real consumption, which the{" "}
            <Link href="/egg-production-calculator">
              Egg Production Calculator
            </Link>{" "}
            can forecast before you add birds.
          </li>
          <li>
            <strong>Choose layers, not ornaments.</strong> If eggs are the
            point, productive laying breeds will out-lay decorative ones by a
            wide margin on the same feed. If eggs are not the point, that is
            fine too — just price the dozen as entertainment, and it will feel
            cheap again.
          </li>
        </ul>
      </GuideSection>

      <FaqSection faqs={faqs} index="06" />

      <GuideSection
        num="07"
        label="Bottom line"
        title="The bottom line"
        id="b1-bottom-line-heading"
      >
        <p>
          A dozen backyard eggs costs about $2.60 in feed and $2–4 once
          everything honest is counted. Neither figure makes the eggs free,
          and neither makes them a rip-off. Run your own flock through the{" "}
          <Link href="/cost-per-egg-calculator">Cost Per Egg Calculator</Link>{" "}
          and you will know which end of the range your breakfast sits at —
          and exactly which lever to pull if you want it lower.
        </p>
      </GuideSection>

      <GuideCalcCards
        num="08"
        slugs={[
          "cost-per-egg-calculator",
          "chicken-feed-calculator",
          "egg-production-calculator",
        ]}
      />
    </div>
  );
}
