import type { Metadata } from "next";
import Link from "next/link";
import { CirclePlus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import FaqSection from "@/components/FaqSection";
import PageHead from "@/components/PageHead";
import { GuideCalcCards, GuideSection } from "@/components/Guide";
import { ogImage, site } from "@/lib/site";
import { faqSchema, type Faq } from "@/lib/schema";

const PATH = "/guides/quail-feed-per-month";
const TITLE = "Quail Feed Per Month: How Much Do Coturnix Quail Eat?";
const DESC =
  "How much feed do Coturnix quail eat per month? Adults eat 22 g a day, about 0.66 kg a month each: covey size tables, bag life and the spillage problem.";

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
    q: "How much feed does a quail eat per day?",
    a: "An adult Coturnix quail eats about 20–25 g of feed a day — the calculators use 22 g. Chicks average around 12 g a day across their first weeks, starting on just a few grams and climbing quickly. In teaspoons that is roughly 4–5 teaspoons per adult bird per day, before spillage.",
  },
  {
    q: "How much feed do 12 quail eat per month?",
    a: "About 7.9 kg. Twelve adults at 22 g a day each is 264 g a day, and over a 30-day month that is 7.92 kg — roughly a third of a standard 50 lb (22.7 kg) bag. The Quail Feed Calculator gives the same figure in pounds and bags for any covey size.",
  },
  {
    q: "How long does a 50 lb bag of quail feed last?",
    a: "A 50 lb (22.7 kg) bag holds about 1,000 adult-quail-days: a covey of 20 adults gets through it in roughly 7 weeks, and 50 adults in about 3 weeks. A small 12-bird covey makes one bag last about 12 weeks.",
  },
  {
    q: "What protein level does quail feed need?",
    a: "Higher than chicken feed. Quail chicks are typically started on a game bird or turkey starter around 24–28% protein, and adult layers do best around 20–24% protein with added calcium. Standard 16% chicken layer feed is too low in protein for quail to lay and feather well.",
  },
  {
    q: "Why is my quail feed use higher than the calculator says?",
    a: "Almost always spillage. Quail bill feed out of open dishes enthusiastically, and a tray-style feeder can lose a third of its contents to the cage floor. Feeders with narrow slots or a grill over the trough bring real-world use much closer to the calculated 22 g a day.",
  },
  {
    q: "How much feed do 30 quail eat per month?",
    a: "About 19.8 kg. Thirty adults at 22 g a day each is 660 g a day, and over a 30-day month that comes to 19.8 kg — roughly 0.87 of a standard 50 lb (22.7 kg) bag. So one bag lasts a 30-bird covey a little over a month, which makes budgeting for a mid-size covey a simple one-bag-a-month habit.",
  },
  {
    q: "How much feed does a quail chick eat before it is grown?",
    a: "About half a kilo in total. Chicks average around 12 g a day across their first weeks — starting on just a few grams and climbing fast — so over the roughly six weeks it takes a Coturnix to reach adult size that adds up to about 500 g per chick, provided the feed is a proper 24–28% protein game bird starter.",
  },
  {
    q: "Can quail just eat chicken feed?",
    a: "They can survive on it, but they will not thrive on it. Standard chicken layer feed is 16% protein, while adult quail do best at 20–24% protein with added calcium, and chicks need 24–28%. On chicken feed expect fewer eggs and poorer feathering. A game bird feed is the proper match, and the amounts on this page assume it.",
  },
  {
    q: "Do quail eat more in winter?",
    a: "A little. The 22 g figure is an average across the real 20–25 g range: laying hens and birds in cold weather sit towards the top of it, and resting or non-laying birds towards the bottom. The difference is only a few grams per bird, so monthly budgets barely move — spillage changes the feed bill far more than the season does.",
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
        crumb="Quail Feed Guide"
        title="Quail Feed Per Month: How Much Do Coturnix Quail Eat?"
        lede="An adult Coturnix quail eats about 22 g of feed a day — roughly 0.66 kg a month. Small per bird; the covey multiplies quietly."
      />

      <section className="section-block" aria-labelledby="g10-rates-heading">
        <p className="kicker" aria-hidden="true">
          <CirclePlus size={16} />
          <span>01</span>&nbsp;&nbsp;Daily rates
        </p>
        <h2 id="g10-rates-heading">The daily rates: 22 g for adults, 12 g for chicks</h2>
        <p>
          Quail eat grams, not scoops, and that is exactly why their feed maths
          surprises people in both directions. Two rates drive everything on
          this page — the same ones the{" "}
          <Link href="/quail-feed-calculator">Quail Feed Calculator</Link>{" "}
          uses:
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Stage</th>
                <th>Feed per bird per day</th>
                <th>Feed per bird per month</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Chicks</td>
                <td>about 12 g</td>
                <td>about 0.36 kg</td>
              </tr>
              <tr>
                <td>Adults / layers</td>
                <td>about 22 g</td>
                <td>about 0.66 kg</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="table-note">
          The adult figure averages the 20–25 g range a Coturnix hen actually
          eats — in teaspoons, roughly 4–5 teaspoons per bird per day before
          spillage. Chicks start on just a few grams and climb quickly; by the
          time a fast-maturing Coturnix is laying at 6–8 weeks old, she is
          eating as an adult. In pounds, an adult&rsquo;s 22 g is about
          0.05 lb a day, roughly 1.5 lb per bird per month — which matters
          because quail feed is often sold in the same 50 lb bags as chicken
          feed.
        </p>
      </section>

      <GuideSection
        num="02"
        label="Covey table"
        title="Monthly feed by covey size"
        id="g10-covey-heading"
      >
        <p>Multiply 22 g out across real coveys:</p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Adult quail</th>
                <th>Per day</th>
                <th>Per month</th>
                <th>50 lb (22.7 kg) bags per month</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>6</td>
                <td>132 g</td>
                <td>about 4.0 kg</td>
                <td>0.17</td>
              </tr>
              <tr>
                <td>12</td>
                <td>264 g</td>
                <td>about 7.9 kg</td>
                <td>0.35</td>
              </tr>
              <tr>
                <td>20</td>
                <td>440 g</td>
                <td>about 13.2 kg</td>
                <td>0.58</td>
              </tr>
              <tr>
                <td>24</td>
                <td>528 g</td>
                <td>about 15.8 kg</td>
                <td>0.70</td>
              </tr>
              <tr>
                <td>50</td>
                <td>1,100 g</td>
                <td>about 33 kg</td>
                <td>1.45</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          A typical starter covey of 12 adults eats about 7.9 kg a month — a
          third of a standard bag. Even a serious 50-bird laying covey gets
          through only about a bag and a half a month. Compare chickens, where
          6 hens eat 45 lb (about 20 kg) a month: quail are cheap to run, which
          is half their appeal. Still choosing a covey size? The{" "}
          <Link href="/how-many-quail-do-i-need">
            How Many Quail Do I Need?
          </Link>{" "}
          calculator works backwards from the eggs you want each week.
        </p>
      </GuideSection>

      <GuideSection
        num="03"
        label="Bag life"
        title="How long does a 50 lb bag last a covey?"
        id="g10-bag-heading"
      >
        <p>
          A standard quail feed bag is <strong>50 lb (22.7 kg)</strong>, and at
          22 g per adult per day it holds about{" "}
          <strong>1,000 adult-quail-days</strong>:
        </p>
        <ul className="tight">
          <li>
            <strong>12 adults</strong> make a bag last about{" "}
            <strong>12 weeks</strong>
          </li>
          <li>
            <strong>20 adults</strong> get through a bag in roughly{" "}
            <strong>7 weeks</strong>
          </li>
          <li>
            <strong>50 adults</strong> finish one in about{" "}
            <strong>3 weeks</strong>
          </li>
        </ul>
        <p>
          That long bag life for small coveys cuts both ways. One bag a quarter
          is cheap and convenient — but feed stored for months in a warm shed
          loses freshness. Buy the bag size your covey finishes in a couple of
          months, store it sealed and dry, and let the bags-per-month figure
          tell you which side of that line you are on. Cost is the same figure
          with your price attached: bags per month × your bag price.
        </p>
      </GuideSection>

      <GuideSection
        num="04"
        label="Protein"
        title="The protein question: quail are not small chickens"
        id="g10-protein-heading"
      >
        <p>
          The amounts above assume the right feed, and for quail the feed
          itself is where beginners go wrong. Quail need{" "}
          <strong>higher protein than chickens</strong>:
        </p>
        <ul className="tight">
          <li>
            <strong>Chicks:</strong> a game bird or turkey starter at around{" "}
            <strong>24–28% protein</strong>
          </li>
          <li>
            <strong>Adult layers:</strong> around{" "}
            <strong>20–24% protein</strong>, with added calcium
          </li>
          <li>
            Standard <strong>16% chicken layer feed is too low in protein</strong>{" "}
            for quail to lay and feather well
          </li>
        </ul>
        <p>
          Adults can survive on chicken layer feed, but they will usually lay
          less and feather worse — the protein is too low and the calcium
          balance is aimed at hens. If game bird feed is unavailable, a 20%+
          protein chick starter (unmedicated for layers) is a closer match
          than layer pellets. Chicks should never be raised on low-protein
          feed: the 12 g a day only builds a quail if the protein is in it.
        </p>
      </GuideSection>

      <GuideSection
        num="05"
        label="Spillage"
        title="Why your real feed use is higher than 22 g: spillage"
        id="g10-spillage-heading"
      >
        <p>
          If your bag is emptying faster than the tables say, the birds are
          probably not eating the difference — they are wearing it. Quail bill
          feed out of open dishes enthusiastically, scattering it through the
          cage floor, and a tray-style feeder can lose{" "}
          <strong>a third of its contents</strong> to the floor. Feeders with
          narrow slots or a grill over the trough bring real-world use much
          closer to the calculated 22 g.
        </p>
        <p>
          So work out how long a bag <em>should</em> last your covey from the
          table above, and if the real bag life is weeks shorter, fix the
          feeder before you blame the birds&rsquo; appetites. Spilled feed is
          also feed you paid for that made no eggs.
        </p>
      </GuideSection>

      <GuideSection
        num="06"
        label="Worked example"
        title="Worked example: a 12-hen laying covey for one month"
        id="g10-example-heading"
      >
        <ul className="tight">
          <li>
            <strong>Birds:</strong> 12 adult Coturnix hens at 22 g a day each
          </li>
          <li>
            <strong>Per day:</strong> 12 × 22 g = <strong>264 g</strong>
          </li>
          <li>
            <strong>Per month:</strong> 264 × 30 ={" "}
            <strong>7.92 kg — call it 7.9 kg</strong> (about 17.5 lb)
          </li>
          <li>
            <strong>Bags:</strong> 7.9 ÷ 22.7 ={" "}
            <strong>0.35 of a 50 lb bag per month</strong> — one bag lasts
            about a quarter
          </li>
          <li>
            <strong>Eggs for that feed:</strong> at about 5 eggs per hen per
            week, roughly <strong>60 eggs a week, about 260 a month</strong>
          </li>
        </ul>
        <p>
          Set against a chicken flock, the contrast is the whole quail pitch:
          a similar egg count from hens would take about 45 lb of chicken feed
          a month — quail do it on under 8 kg, in 12 sq ft of cage at the
          standard 1 sq ft per bird. The{" "}
          <Link href="/quail-coop-size-calculator">
            Quail Cage Size Calculator
          </Link>{" "}
          covers the housing side of that comparison.
        </p>
      </GuideSection>

      <GuideSection
        num="07"
        label="Worked example"
        title="Worked example: a 30-hen laying covey with replacements coming on"
        id="g10-example2-heading"
      >
        <p>
          Take a keeper a step up from the starter covey: 30 adult Coturnix
          hens laying for the house and the neighbours, with chicks in the
          brooder as next season&rsquo;s replacements. Start with the hens.
          At the adult rate the sum is 30 × 22 g = 660 g a day. Across a
          30-day month that is 660 × 30 = 19,800 g — 19.8 kg, about 43.6 lb.
          In bags, 19.8 ÷ 22.7 = 0.87 of a 50 lb bag — one bag a month is
          the honest budget, and at about 1,000 adult-quail-days per bag
          each lasts roughly 33 days.
        </p>
        <p>
          Now the chicks: 24 of them, averaging the chick rate of 12 g a
          day, eat 24 × 12 g = 288 g a day, and 288 × 30 = 8,640 g — about
          8.6 kg over the month, from their own starter bag. The whole
          setup eats 660 + 288 = 948 g a day — 28.4 kg a month across the
          two feeds. Note the step coming: at
          6–8 weeks those chicks join the adult rate, and if all 24 are kept
          the covey becomes 54 adults eating 54 × 22 g = 1,188 g a day —
          about 35.6 kg a month.
        </p>
        <p>
          What does the 19.8 kg buy? At about 5 eggs per hen per week, 30
          hens lay roughly 150 eggs a week — around 650 a month — on less
          feed than a single bag. Attach your own bag price in the{" "}
          <Link href="/quail-feed-calculator">Quail Feed Calculator</Link>{" "}
          and the cost per dozen stops being a guess; the{" "}
          <Link href="/how-many-quail-do-i-need">
            How Many Quail Do I Need?
          </Link>{" "}
          calculator works the same sums backwards from the eggs you want.
        </p>
      </GuideSection>

      <GuideSection
        num="08"
        label="Reasoning"
        title="Why one rate — 22 g — scales from 6 birds to 60"
        id="g10-reasoning-heading"
      >
        <p>
          A single per-bird rate only works because quail are so uniform.
          A Coturnix adult weighs roughly 200 g and, in lay, produces a
          10–12 g egg nearly every day — a far larger share of her body
          weight than a hen&rsquo;s egg is of hers. That output, plus a
          small bird&rsquo;s fast metabolism, dominates her appetite, and
          since every adult does roughly the same job, appetite per bird
          barely varies. That is why the covey sum is a straight
          multiplication rather than a curve.
        </p>
        <p>
          The 20–25 g range around the rate is real, though: laying hens
          and birds in cold weather sit at the top of it, males and resting
          birds at the bottom. The 22 g planning figure sits in the middle,
          which makes the monthly maths honest for a mixed covey, and the
          bag maths falls out of it directly: 22.7 kg ÷ 22 g is about 1,000
          adult-quail-days, so 1,000 ÷ covey size gives the bag life in
          days. For contrast, a hen eats
          0.25 lb — about 113 g, five times a quail&rsquo;s ration — as our{" "}
          <Link href="/guides/chicken-feed-per-month">
            chicken feed per month guide
          </Link>{" "}
          works through.
        </p>
        <p>
          One condition: the grams only deliver if the protein is in them.
          Twenty-two grams of a 20–24% protein game bird feed and 22 g of a
          16% chicken layer feed are the same weight — and very different
          rations. The rate assumes the right feed.
        </p>
      </GuideSection>

      <GuideSection
        num="09"
        label="Mistakes"
        title="Mistakes quail keepers make with the feed maths"
        id="g10-mistakes-heading"
      >
        <p>
          The commonest error is feeding standard 16% chicken layer feed
          because the amounts look identical. The grams are right and the
          ration is wrong: protein that low costs eggs and feathering all
          season. The second mistake is the open tray feeder. A covey that
          bills out a third of its feed empties the bag weeks early, and
          the keeper blames the birds&rsquo; appetites instead of the
          feeder.
        </p>
        <p>
          The third is buying the biggest bag for the smallest covey. A
          12-bird covey takes about three months to finish a 50 lb bag, and
          feed stored that long in a warm shed loses freshness; buy the
          size your covey finishes in a couple of months. The fourth is
          raising chicks on whatever the adults eat. Twelve grams a day
          only builds a quail if it carries 24–28% protein — chicks on
          low-protein feed grow slowly and feather poorly.
        </p>
        <p>
          The last is forgetting the step-up. Chicks join the adult rate at
          6–8 weeks, so the month the youngsters mature, the covey&rsquo;s
          bill jumps — a keeper who hatches 24 chicks on a 30-hen budget is
          really budgeting for 54 adults by the second month. Run the covey
          you will have, not the one you have today, through the{" "}
          <Link href="/quail-feed-calculator">Quail Feed Calculator</Link>{" "}
          before the hatch, not after it.
        </p>
      </GuideSection>

      <FaqSection faqs={faqs} index="10" />

      <GuideSection
        num="11"
        label="Bottom line"
        title="The bottom line"
        id="g10-bottom-line-heading"
      >
        <p>
          An adult quail eats 22 g a day, about 0.66 kg a month; a covey of 12
          eats about 7.9 kg a month and makes a 50 lb bag last a quarter. Keep
          the protein at game-bird levels (24–28% for chicks, 20–24% for
          layers), fix the feeder before you question the appetite, and run
          your own covey through the{" "}
          <Link href="/quail-feed-calculator">Quail Feed Calculator</Link> for
          the exact grams, kilos and bags.
        </p>
      </GuideSection>

      <GuideCalcCards
        num="12"
        slugs={[
          "quail-feed-calculator",
          "how-many-quail-do-i-need",
          "quail-coop-size-calculator",
        ]}
      />
    </div>
  );
}
