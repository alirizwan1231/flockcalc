import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import FaqSection from "@/components/FaqSection";
import PageHead from "@/components/PageHead";
import { GuideCalcCards, GuideSection } from "@/components/Guide";
import { ogImage, site } from "@/lib/site";
import { faqSchema, type Faq } from "@/lib/schema";

const PATH = "/guides/cost-to-keep-6-hens-for-a-year";
const TITLE = "How Much Does It Cost to Keep 6 Hens for a Year?";
const DESC =
  "What does it really cost to keep 6 hens for a year? Feed maths at 0.25 lb a day, eggs per year, and your true cost per egg and per dozen worked out in full.";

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
    q: "How much feed does a laying hen eat per day?",
    a: "About 0.25 lb (roughly 110 g) of layer feed per day — around 1.75 lb a week and 7.5 lb a month. That is the standard planning figure used by feed companies and extension guides, and it is what the FlockCalc calculators use.",
  },
  {
    q: "How much does it cost to keep 6 hens for a year?",
    a: "In feed alone, about $337.50 a year in the worked example on this page: 6 hens eat 540 lb of feed a year, which is 13.5 bags of 40 lb at $25 a bag, or $28.13 a month. Bedding, grit, oyster shell and treats are extra — add your real monthly spend on top.",
  },
  {
    q: "What does one backyard egg cost?",
    a: "With 6 hens laying 5 eggs a week and a $25 bag of feed, the worked example gives about $0.22 per egg, or $2.60 per dozen, feed only. Your number moves with your feed price, your laying rate, and how many extra costs you include.",
  },
  {
    q: "Why are home eggs sometimes more expensive than store eggs?",
    a: "Scale. Commercial farms buy feed by the tonne and house thousands of hens per worker, so their cost per egg is very low. A backyard flock wins on freshness, taste, food miles and enjoyment — and often beats free-range or organic store prices, even when it cannot beat the cheapest store eggs.",
  },
  {
    q: "Does cost per egg change through the year?",
    a: "Yes. Hens eat roughly the same amount all year but lay fewer eggs in winter and during moulting, so your cost per egg rises in those months and falls in spring. Use a realistic yearly average laying rate, not a spring peak, when you budget.",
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
        crumb="Egg Costs Guide"
        title="How Much Does It Cost to Keep 6 Hens for a Year?"
        lede="“Free eggs” is the joke every chicken keeper hears, usually while carrying a bag of feed that was not free at all."
      />

      <GuideSection
        num="01"
        label="Feed maths"
        title="The one number that drives almost everything: feed"
        id="g2-feed-heading"
      >
        <p>
          &ldquo;Free eggs&rdquo; is the joke every chicken keeper hears,
          usually while carrying a bag of feed that was not free at all. So what
          does a small flock actually cost to run for a year — and what does
          that make each egg worth?
        </p>
        <p>
          This guide answers with the most common backyard setup: 6 laying hens.
          It uses the same figures as the FlockCalc calculators throughout. A
          laying hen eats about 0.25 lb of feed a day, which is about 7.5 lb a
          month. The worked example prices feed at $25 for a 40 lb bag and uses
          a laying rate of 5 eggs per hen per week. Change those two inputs for
          your own prices and breeds and the method stays exactly the same.
        </p>
        <p>
          Feed is the running cost. Everything else — bedding, grit, oyster
          shell, treats, the occasional replacement hen — matters, but feed is
          usually 70–80% of the running cost. Get the feed maths right and your
          yearly estimate will be close.
        </p>
        <p>
          The planning figure is steady across feed companies and extension
          guides: a laying hen in lay eats about{" "}
          <strong>0.25 lb (roughly 110 g) of layer feed per day</strong>. That
          is about 1.75 lb a week and 7.5 lb a month, per hen.
        </p>
        <p>For 6 hens, multiply up:</p>
        <ul className="tight">
          <li>
            Per day: 6 × 0.25 lb = <strong>1.5 lb</strong>
          </li>
          <li>
            Per month: 6 × 7.5 lb = <strong>45 lb</strong>
          </li>
          <li>
            Per year: 45 × 12 = <strong>540 lb</strong>
          </li>
        </ul>
        <p>
          That yearly figure surprises people, but spread over 365 days it is
          just that same 1.5 lb a day, whether the hens lay well that week or
          not. Hens eat roughly the same amount all year — it is the eggs that
          vary, which is why your cost per egg moves with the seasons.
        </p>
        <p>
          For comparison, younger birds eat less. The feed rates used in the{" "}
          <Link href="/chicken-feed-calculator">Chicken Feed Calculator</Link>{" "}
          are about 0.08 lb a day for chicks up to 6 weeks and about 0.16 lb a
          day for growers from 7 to 17 weeks, before they reach the layer rate
          at 18 weeks and over. If you raise your hens from chicks, your
          first-year feed bill will be a little lower — but you will also get no
          eggs until they come into lay, so most keepers budget on the layer
          figures.
        </p>
      </GuideSection>

      <GuideSection
        num="02"
        label="Worked example"
        title="Worked example: 6 hens, one full year, feed only"
        id="g2-example-heading"
      >
        <p>
          Here is the complete calculation, step by step, using the default
          prices from the calculator so you can check it against your own feed
          store.
        </p>
        <p>
          <strong>Step 1 — Feed used.</strong> 6 hens × 7.5 lb per month = 45 lb
          per month. Over 12 months that is 540 lb.
        </p>
        <p>
          <strong>Step 2 — Bags needed.</strong> Bags are 40 lb in this example,
          so 540 ÷ 40 = 13.5 bags per year. In practice you will buy 14 bags and
          end the year with a part bag in the bin — a good problem to have.
        </p>
        <p>
          <strong>Step 3 — Feed cost.</strong> 13.5 bags × $25 ={" "}
          <strong>$337.50 per year</strong>, or $28.13 per month. That monthly
          figure is the one the calculator shows: 45 lb of feed priced from a
          $25 / 40 lb bag is $28.13.
        </p>
        <p>
          <strong>Step 4 — Eggs collected.</strong> At 5 eggs per hen per week:
          6 × 5 = 30 eggs per week, about 130 eggs per month, and 30 × 52 ={" "}
          <strong>1,560 eggs per year</strong>. That is 130 dozen.
        </p>
        <p>
          <strong>Step 5 — Cost per egg.</strong> $28.13 a month ÷ about 130
          eggs a month = about <strong>$0.22 per egg</strong>, which is{" "}
          <strong>$2.60 per dozen</strong>, feed only.
        </p>
        <p>
          So the headline answer is: keeping 6 hens costs about $337.50 a year
          in feed at these prices, and produces eggs at about $2.60 a dozen
          before you count any extras. Against a $4 store dozen, that is the
          comparison the calculator makes — and it is an honest one only if you
          also think about the extras in the next section.
        </p>
        <p>
          Run your own bag price and laying rate through the{" "}
          <Link href="/cost-per-egg-calculator">Cost Per Egg Calculator</Link>{" "}
          and you will get your version of every figure above in one go, per egg
          and per dozen.
        </p>
      </GuideSection>

      <GuideSection
        num="03"
        label="Beyond feed"
        title="The costs beyond the feed bag"
        id="g2-extras-heading"
      >
        <p>
          Feed only is a useful baseline, but it is not the whole bill. The
          calculator has an optional monthly costs field precisely for this:
          bedding, grit, oyster shell, and treats make up most of the rest of
          the running cost, along with the occasional replacement hen.
        </p>
        <p>
          The clean way to handle these is to add what you actually spend as a
          monthly extra, because bedding use depends on your coop system and
          treats depend on your self-control. For example, $10 a month of extras
          makes your total $38.13 a month, about $457.50 a year, and lifts your
          cost per dozen from $2.60 to about $3.52 at the same laying rate.
          Small monthly extras move your cost per dozen a lot, because they are
          divided by the same eggs.
        </p>
        <p>
          One-off setup costs — the coop, fencing, feeders and drinkers — are
          deliberately not included in the calculator. Spread over years of
          eggs, they add a few cents per egg, but in your first year they will
          dwarf the feed bill. That is normal, and it is why honest keepers
          separate &ldquo;what the flock costs to set up&rdquo; from &ldquo;what
          the flock costs to run.&rdquo; This article is about the running cost.
        </p>
      </GuideSection>

      <GuideSection
        num="04"
        label="Laying rate"
        title="Why your laying rate matters more than your flock size"
        id="g2-laying-heading"
      >
        <p>
          Look at the cost table on the calculator page and you will notice
          something odd: whether you keep 2 hens or 20, the cost per dozen stays
          flat at the same feed price and laying rate. Feed and eggs both scale
          with flock size, so they cancel out. What actually moves your cost per
          egg is the feed price and the laying rate — not the number of hens.
        </p>
        <p>
          The laying-rate presets used in the{" "}
          <Link href="/egg-production-calculator">
            Egg Production Calculator
          </Link>{" "}
          show how wide that swing is:
        </p>
        <ul className="tight">
          <li>
            <strong>High producers</strong> — hybrid layers and Leghorns —
            average about 5.5 eggs per week.
          </li>
          <li>
            <strong>Standard layers</strong> — most backyard breeds — average
            about 4.5 eggs per week.
          </li>
          <li>
            <strong>Heritage and dual-purpose breeds</strong> average about 3.5
            eggs per week.
          </li>
        </ul>
        <p>
          Take the same 6 hens and $28.13 monthly feed bill, and drop the rate
          from 5 eggs a week to the standard 4.5: monthly eggs fall from about
          130 to about 117, and cost per dozen rises from $2.60 to about $2.89.
          At the heritage rate of 3.5, you collect about 91 eggs a month and
          each dozen costs about $3.71. Breed choice is a bigger lever on your
          egg price than flock size ever will be.
        </p>
        <p>
          It also changes through the year. Hens eat roughly the same in winter
          but lay fewer eggs then and during moulting, so cost per egg rises in
          those months and falls in spring. Use a realistic yearly average — 4
          to 5 eggs a week for most breeds — rather than a spring peak, or you
          will budget for eggs that never arrive.
        </p>
      </GuideSection>

      <GuideSection
        num="05"
        label="Saving money"
        title="How to lower your cost per egg"
        id="g2-lower-heading"
      >
        <p>
          You cannot negotiate with a hen&rsquo;s appetite, but the
          calculator&rsquo;s guidance points to where savings actually live:
        </p>
        <ul className="tight">
          <li>
            <strong>Buy feed in larger bags or on offer.</strong> The bag price
            is one of only two numbers that move your cost per egg, so a cheaper
            bag is a direct saving on every egg.
          </li>
          <li>
            <strong>
              Store feed dry and rodent-proof, and cut waste.
            </strong>{" "}
            Feed that spills, gets wet, or feeds the local mice is feed you paid
            for that made no eggs. Raised feeders and sealed storage are usually
            the single biggest saving available.
          </li>
          <li>
            <strong>Choose productive breeds</strong> if cheap eggs are the goal
            — or accept the higher per-dozen figure as the fair price of keeping
            heritage birds you enjoy. Both are legitimate; just know which one
            you are doing.
          </li>
          <li>
            <strong>Keep hens through their best laying years</strong>, knowing
            a young flock&rsquo;s feed bill arrives before its eggs do.
          </li>
        </ul>
        <p>
          What will not help is adding more hens to spread costs. The per-dozen
          figure does not fall with flock size: more hens means more eggs at the
          same unit cost — great if your household eats them, a false economy if
          it does not.
        </p>
      </GuideSection>

      <FaqSection faqs={faqs} index="06" />

      <GuideSection
        num="07"
        label="Bottom line"
        title="The bottom line"
        id="g2-bottom-line-heading"
      >
        <p>
          Six hens eat 540 lb of feed a year. At $25 for a 40 lb bag, that is
          about $337.50 a year, producing about 1,560 eggs at 5 eggs per hen per
          week — roughly $2.60 a dozen before extras. Add your extras honestly,
          use your real bag price, and pick a realistic laying rate. Then check
          your version in the{" "}
          <Link href="/cost-per-egg-calculator">Cost Per Egg Calculator</Link> —
          under a minute, and it beats finding out from your feed receipts in
          December.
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
