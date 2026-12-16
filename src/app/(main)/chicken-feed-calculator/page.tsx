import type { Metadata } from "next";
import Link from "next/link";
import { CirclePlus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import ChickenFeedCalc from "@/components/ChickenFeedCalc";
import { CalcBadge } from "@/components/CalcChrome";
import FaqSection from "@/components/FaqSection";
import PageHead from "@/components/PageHead";
import RelatedTools from "@/components/RelatedTools";
import { ogImage, site, toolBySlug } from "@/lib/site";
import { breadcrumbSchema, faqSchema, toolSchema, type Faq } from "@/lib/schema";
import { chickenFeed, fmt, kg, money, r1, r2 } from "@/lib/math";

const tool = toolBySlug("chicken-feed-calculator");
const TITLE = `Chicken Feed Calculator — Daily & Monthly Feed Amounts`;
const DESC =
  "Free chicken feed calculator: daily, weekly and monthly feed for chicks, growers and layers in lb and kg, plus bags per month and feeding cost. No sign-up.";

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
    q: "Can I use this as a poultry feed calculator for other birds?",
    a: "The rates on this page are chicken rates — about 0.25 lb per layer per day — and they are a fair estimate for similar-sized laying poultry kept the same way. Ducks eat noticeably more (roughly 0.3–0.35 lb per bird per day) and quail far less (about 22 g a day, which the Quail Feed Calculator is built on), so treat this page's numbers as chicken numbers.",
  },
  {
    q: "How much feed does a chicken eat per day?",
    a: "An adult laying hen eats about 0.25 lb (roughly 110 g) of feed a day — around 1.75 lb a week and 7.5 lb a month. Growers eat about 0.16 lb a day and young chicks about 0.08 lb a day averaged over their first six weeks. Appetite rises in cold weather and dips in heat.",
  },
  {
    q: "How long does a 50 lb bag of chicken feed last?",
    a: "For layers at 0.25 lb per bird per day, a 50 lb bag holds 200 bird-days: 10 hens finish it in about 20 days, 6 hens in about 33 days, and 20 hens in about 10 days. The calculator above gives bags per month for your exact flock.",
  },
  {
    q: "How much does it cost to feed chickens per month?",
    a: "With the defaults on this page — 10 layers and a $22, 50 lb bag — feed costs about $33 a month. Your figure moves with flock size and local feed prices; enter your own bag price for an exact number. Feed is typically the largest running cost of keeping chickens.",
  },
  {
    q: "Do free-range chickens eat less feed?",
    a: "A little, in the growing season. Hens with good forage — grass, insects, seeds — may get 10–20% of their intake from the range in spring and summer. Treat it as a bonus, not a plan: keep layer feed available free-choice year-round, because forage alone is short on the protein and calcium laying needs.",
  },
  {
    q: "Should I restrict how much feed my chickens get?",
    a: "No — layers are normally fed free-choice, with feed available all day. Hens regulate their own intake well; a healthy layer stops at roughly what she needs. Restricting feed reduces laying before it reduces weight. The exception is meat birds, which are sometimes limit-fed under a managed programme.",
  },
  {
    q: "How much feed do 6 hens eat?",
    a: "Six layers at 0.25 lb each eat 1.5 lb of feed a day — 45 lb a month, just under one standard 50 lb bag. At the $22 default bag price above, that is about $20 a month. Growers and chicks eat less per bird (0.16 and 0.08 lb a day), so a young flock of six costs noticeably less until they come into lay.",
  },
  {
    q: "How much feed does one pullet eat before she starts laying?",
    a: "Budget about 19 lb of feed per pullet from hatch to first egg. The chick stage uses roughly 3.4 lb over the first six weeks (0.08 lb a day), and the grower stage about 15.7 lb from week 7 to week 20 (0.16 lb a day). A batch of 10 pullets therefore gets through roughly 190 lb — about four 50 lb bags — before any of them lays.",
  },
  {
    q: "Why do my chickens eat more than the calculator says?",
    a: "Usually one of four things: spillage (hens bill feed out of low, open feeders), theft (wild birds and rodents can take a surprising share from an open feed store), weather (cold snaps push appetite up as hens burn more energy keeping warm), or breed — heavy dual-purpose hens eat more than light Leghorn types. A hanging feeder set at back height and a sealed metal storage bin close most of the gap.",
  },
  {
    q: "Can I mix scratch grain into the main feeder?",
    a: "No — keep scratch out of the main feeder. Hens pick the tasty grains first and leave the balanced pellets behind, so mixing quietly unbalances the whole diet: protein and calcium drop, and laying follows. Scatter scratch separately, as a treat, at no more than about 10% of the day's intake — a small handful per hen.",
  },
];

const TABLE_BIRDS = [4, 6, 10, 12, 20, 30];

export default function ChickenFeedPage() {
  return (
    <div className="wrap">
      <JsonLd data={toolSchema(tool)} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(tool)} />

      <PageHead
        crumb="Chicken Feed Calculator"
        title="Chicken Feed Calculator"
        lede="How much feed will your flock get through — and how often will you be buying bags? Enter your bird count and stage for daily, weekly and monthly amounts in pounds and kilos."
      />

      <CalcBadge />
      <ChickenFeedCalc />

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
              Each stage of life has a standard daily intake:{" "}
              <strong>chicks about 0.08 lb a day</strong> averaged over the
              first six weeks, <strong>growers about 0.16 lb</strong>, and{" "}
              <strong>layers about 0.25 lb</strong> — the planning figures used
              in extension poultry guides. The calculator multiplies by your
              birds, then by 7 for a week and 30 for a month, and divides the
              monthly total by your bag size for bags per month.
            </p>
            <p>
              Worked example: 10 laying hens eat 2.5 lb a day, which is 75 lb a
              month — <strong>1.5 fifty-pound bags</strong>, or about $33 a
              month at $22 a bag. Spillage and the local sparrow population
              are not in the maths, sadly; hanging feeders and rodent-proof
              storage close most of that gap. For the same figures broken
              down by age — chicks, growers and layers — see the{" "}
              <Link href="/guides/chicken-feed-per-month">
                chicken feed per month guide
              </Link>
              .
            </p>
            <div className="btn-row">
              <Link className="btn" href="/cost-per-egg-calculator">
                Cost per egg
              </Link>
              <Link className="btn" href="/quail-feed-calculator">
                Quail feed
              </Link>
              <Link className="btn" href="/egg-production-calculator">
                Egg production
              </Link>
              <Link className="btn" href="/brooder-planner">
                Brooder planner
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
        <h2 id="table-heading">Layer feed by flock size</h2>
        <p>
          Laying hens at 0.25 lb per bird per day, with 50 lb bags at $22 for
          the cost column.
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Layers</th>
                <th>Per day</th>
                <th>Per month</th>
                <th>Per month (kg)</th>
                <th>50 lb bags / month</th>
                <th>Cost / month</th>
              </tr>
            </thead>
            <tbody>
              {TABLE_BIRDS.map((b) => {
                const r = chickenFeed({
                  birds: b,
                  lbPerDay: 0.25,
                  bagPrice: 22,
                  bagWeightLb: 50,
                });
                return (
                  <tr key={b}>
                    <td>{b} layers</td>
                    <td>{fmt(r1(r.perDayLb))} lb</td>
                    <td>{fmt(r1(r.perMonthLb))} lb</td>
                    <td>{fmt(kg(r.perMonthLb))} kg</td>
                    <td>{fmt(r1(r.bagsPerMonth))}</td>
                    <td>{money(r2(r.monthlyCost))}</td>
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
            <h2 id="example-heading">Worked example: a winter feed budget for 15 layers</h2>
          </div>
          <div className="body-col">
            <p>
              A keeper with 15 laying hens wants to know how much feed
              to order before winter, and what it will cost. Using the
              layer rate of 0.25 lb per bird per day:
            </p>
            <p>
              Daily: 15 × 0.25 = <strong>3.75 lb</strong>. Weekly: 3.75
              × 7 = <strong>26.25 lb</strong>. Monthly: 3.75 × 30 ={" "}
              <strong>112.5 lb</strong>, which is{" "}
              <strong>2.25 fifty-pound bags</strong> — so in practice she
              orders 5 bags every two months with a little carried over.
              Cost: 2.25 × $22 = <strong>$49.50 a month</strong>. Expect
              the real figure to sit at the top of that range in a cold
              snap, when hens eat more to keep warm, and to dip in a
              heatwave.
            </p>
            <p>
              The same flock shows why stage matters. As chicks, those
              15 birds ate 0.08 lb each per day — about 50 lb of starter
              across the whole six-week chick stage, a single bag. The
              feed bill of a laying flock is a different animal
              entirely, which is why the year-round figures in the{" "}
              <Link href="/guides/cost-to-keep-6-hens-for-a-year">
                cost of keeping hens guide
              </Link>{" "}
              are dominated by the layer months.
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
            <h2 id="reasoning-heading">Where a quarter-pound of feed actually goes</h2>
          </div>
          <div className="body-col">
            <p>
              A laying hen needs roughly 300 kcal a day, and she eats to
              meet that energy target first — which is why intake rises
              in cold weather (she is burning fuel to hold a body
              temperature of about 41 °C) and why low-energy feed bulked
              out with scratch makes hens eat more yet lay worse. The
              0.25 lb figure is simply what a typical 16%-protein layer
              ration weighs when it delivers those calories.
            </p>
            <p>
              On top of maintenance, she manufactures an egg of about
              55–60 g almost every day: protein and fat for the yolk and
              white, and around 2 g of calcium for the shell — hence the
              roughly 4% calcium in layer feed. Chicks and growers eat
              less by weight because they are smaller, but their rations
              are denser in protein, because growing tissue is protein
              in a way maintenance is not. Every rate in this calculator
              is that biology, averaged into a daily planning number.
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
            <h2 id="mistakes-heading">Four feeding mistakes that cost eggs or money</h2>
          </div>
          <div className="body-col">
            <p>
              <strong>Scratch as a staple.</strong> Corn and scratch
              grains carry about half the protein of layer feed and
              almost no calcium. A flock filling up on scratch is
              quietly on a low-protein diet: laying thins out and shells
              get fragile. Treats stay under about a tenth of intake.
            </p>
            <p>
              <strong>Portion-feeding layers.</strong> Measured rations
              assume every hen eats her share — but the pecking order
              disagrees, and the hens at the bottom get what is left.
              Layers are fed free-choice for a reason: a healthy hen
              regulates her own intake well.
            </p>
            <p>
              <strong>The wrong bag for the stage.</strong> Pullets left
              on low-calcium grower feed as they come into lay produce
              soft, shell-less eggs; chicks fed high-calcium layer feed
              get more calcium than young kidneys handle well. Switch
              feeds when the stage changes, not when the old bag runs
              out.
            </p>
            <p>
              <strong>Buying feed like it keeps forever.</strong> Milled
              feed stales: vitamins fade within a few months and damp
              storage invites mould and weevils. Buy roughly a month's
              worth at a time — the bags-per-month figure above is also
              your order size — and store it sealed, dry and off the
              floor.
            </p>
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} index="06" />
      <RelatedTools currentSlug={tool.slug} />
    </div>
  );
}
