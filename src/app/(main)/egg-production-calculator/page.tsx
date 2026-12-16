import type { Metadata } from "next";
import Link from "next/link";
import { CirclePlus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import EggProductionCalc from "@/components/EggProductionCalc";
import { CalcBadge } from "@/components/CalcChrome";
import FaqSection from "@/components/FaqSection";
import PageHead from "@/components/PageHead";
import RelatedTools from "@/components/RelatedTools";
import { ogImage, site, toolBySlug } from "@/lib/site";
import { breadcrumbSchema, faqSchema, toolSchema, type Faq } from "@/lib/schema";
import { eggProduction, fmt, r1 } from "@/lib/math";

const tool = toolBySlug("egg-production-calculator");
const TITLE = `Egg Production Calculator — Eggs Per Week, Month & Year`;
const DESC =
  "Free egg production calculator: how many eggs your hens will lay per week, month and year, by flock size and laying rate — in eggs and dozens. No sign-up.";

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
    q: "How many eggs does a hen lay per week?",
    a: "A good hybrid layer in her first season lays about 5–6 eggs a week. Most standard backyard breeds average around 4–5, and heritage or dual-purpose breeds around 3–4. All breeds lay less in winter and pause while moulting, so treat these as laying-season averages, not guarantees.",
  },
  {
    q: "How many eggs does a hen lay per year?",
    a: "A productive first-year layer gives roughly 250–300 eggs: top Leghorn-type hens reach about 280, common dual-purpose breeds like Rhode Island Reds and Plymouth Rocks land near 250, heavier Orpingtons around 200, and ornamental breeds like Silkies only about 120. Expect production to fall by roughly 15–20% in each following year, with winter and moulting pauses on top.",
  },
  {
    q: "How many eggs will 10 hens lay?",
    a: "At the standard rate of 4.5 eggs per hen per week, 10 hens lay about 45 eggs a week — roughly 3.75 dozen, about 195 eggs a month and around 2,340 a year before winter slowdowns are counted.",
  },
  {
    q: "Why is my actual egg count lower than the calculator says?",
    a: "Usually one of four things: short winter days (laying is driven by daylight), moulting, age — production peaks in the first laying year and declines each year after — or a hidden stress such as mites, bullying or a feed change. A sudden drop in a previously steady flock is worth investigating; a gradual seasonal one is normal.",
  },
  {
    q: "Do hens lay every day?",
    a: "Even the best layers do not lay daily year-round. A hen's laying cycle runs a little over 24 hours, so laying time drifts later each day until she skips a day and restarts. Five to six eggs a week from a top layer already reflects those skipped days.",
  },
  {
    q: "How can I get more eggs from the same hens?",
    a: "Light is the biggest lever — layers need about 14 hours of light, which is why production dips in winter. Beyond that: a proper layer feed with enough calcium, constant clean water, and low stress. No feed or supplement makes a heritage breed out-lay a hybrid, though; breed sets the ceiling.",
  },
  {
    q: "How many hens do I need for a dozen eggs a week?",
    a: "At the standard rate of 4.5 eggs per hen per week, a dozen eggs a week needs 12 ÷ 4.5 — about 2.7, so 3 hens in full lay. In practice keep 4: short winter days or one hen going broody can cut a small flock's output by a third, and the extra hen is cheap insurance against an empty egg box.",
  },
  {
    q: "Do hens lay fewer eggs in their second year?",
    a: "Yes. Laying peaks in the first year and falls by roughly 15–20% each year after: a hen who laid about 250 eggs in year one might manage around 200–210 in year two and 170 or so in year three. Keepers who want a steady supply add a few pullets each spring so the flock's ages are staggered instead of all ageing together.",
  },
  {
    q: "Does keeping a rooster increase egg production?",
    a: "No. Hens lay on the same cycle whether a rooster is present or not — he only makes the eggs fertile. If anything, an over-attentive rooster can cost eggs by stressing his favourite hens. Keep one for fertile eggs, flock protection or the dawn chorus, not for a bigger breakfast.",
  },
  {
    q: "How many eggs will 6 hens lay?",
    a: "At the standard 4.5 eggs per hen per week, 6 hens lay 27 eggs a week — about 2.25 dozen — roughly 117 a month and around 1,400 a year in season. A heritage flock at 3.5 a week gives about 21 eggs a week; high-producing hybrids at 5.5 give about 33.",
  },
];

const TABLE_HENS = [4, 6, 8, 10, 12, 20];

export default function EggProductionPage() {
  return (
    <div className="wrap">
      <JsonLd data={toolSchema(tool)} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(tool)} />

      <PageHead
        crumb="Egg Production Calculator"
        title="Egg Production Calculator"
        lede="How many eggs will your hens actually lay? Enter your flock size and how well they lay to see eggs per week, month and year — and how many dozen that really is."
      />

      <CalcBadge />
      <EggProductionCalc />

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
              The formula is simple multiplication:{" "}
              <strong>hens × eggs per hen per week = eggs per week</strong>.
              Months multiply the week by 4.33 (the average number of weeks in
              a month) and years by 52. Dozens are the weekly total divided by
              12.
            </p>
            <p>
              Worked example: 10 hens at the standard 4.5 eggs per week lay{" "}
              <strong>45 eggs a week</strong> — about 3.75 dozen, roughly 195
              eggs a month and around 2,340 a year. The honest catch is the
              rate: it assumes hens in lay. If yours have not started yet,
              the guide to{" "}
              <Link href="/guides/when-do-chickens-start-laying-eggs">
                when chickens start laying eggs
              </Link>{" "}
              gives the age to expect for each breed type. First-year hybrids really do
              average 5–5.5 eggs a week in season; a mixed backyard flock on
              short winter days may manage half that, which is why the
              heritage preset exists.
            </p>
            <div className="btn-row">
              <Link className="btn" href="/how-many-chickens-do-i-need">
                How many chickens
              </Link>
              <Link className="btn" href="/cost-per-egg-calculator">
                Cost per egg
              </Link>
              <Link className="btn" href="/chicken-feed-calculator">
                Chicken feed
              </Link>
              <Link className="btn" href="/how-many-ducks-do-i-need">
                How many ducks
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
        <h2 id="table-heading">Eggs per week by flock size</h2>
        <p>
          Weekly eggs at the three preset laying rates. Use the column that
          matches your breed — most mixed backyard flocks sit in the middle.
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Hens</th>
                <th>Heritage (3.5/wk)</th>
                <th>Standard (4.5/wk)</th>
                <th>High producer (5.5/wk)</th>
                <th>Standard, per year</th>
              </tr>
            </thead>
            <tbody>
              {TABLE_HENS.map((h) => {
                const std = eggProduction(h, 4.5);
                return (
                  <tr key={h}>
                    <td>{h} hens</td>
                    <td>{fmt(eggProduction(h, 3.5).perWeek)} eggs</td>
                    <td>
                      {fmt(std.perWeek)} eggs ({fmt(r1(std.dozensPerWeek))} dozen)
                    </td>
                    <td>{fmt(eggProduction(h, 5.5).perWeek)} eggs</td>
                    <td>about {fmt(Math.round(std.perYear))} eggs</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section-block" aria-labelledby="breed-heading">
        <p className="kicker" aria-hidden="true">
          <CirclePlus size={16} />
          <span>03</span>&nbsp;&nbsp;By breed
        </p>
        <h2 id="breed-heading">Eggs per week by breed</h2>
        <p>
          Typical laying rates for common backyard breeds — laying-season
          averages for first-year hens in lay. Individual birds vary, and
          every breed slows down in winter.
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Breed</th>
                <th>Eggs per week</th>
                <th>Eggs in the first year</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Leghorn</td>
                <td>5–6</td>
                <td>about 280</td>
              </tr>
              <tr>
                <td>Rhode Island Red</td>
                <td>about 5</td>
                <td>about 250</td>
              </tr>
              <tr>
                <td>Plymouth Rock</td>
                <td>4–5</td>
                <td>about 250</td>
              </tr>
              <tr>
                <td>Orpington</td>
                <td>3–4</td>
                <td>about 200</td>
              </tr>
              <tr>
                <td>Silkie</td>
                <td>2–3</td>
                <td>about 120</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="table-note">
          Ranges are typical published figures for each breed, not promises —
          feed, light and age move any individual hen up or down from her
          breed's average.
        </p>
      </section>

      <section className="section-block" aria-labelledby="example-heading">
        <div className="prose-grid">
          <div>
            <p className="kicker" aria-hidden="true">
              <CirclePlus size={16} />
              <span>04</span>&nbsp;&nbsp;Example
            </p>
            <h2 id="example-heading">Worked example: eggs for a family of five</h2>
          </div>
          <div className="body-col">
            <p>
              Say your household gets through about 30 eggs a week —
              breakfasts, baking and the odd cake — and you are deciding
              between 8 and 12 hens. Your birds are Rhode Island Reds, so
              the standard rate of 4.5 eggs per hen per week is the honest
              pick.
            </p>
            <p>
              With 12 hens the steps run like this. Weekly: 12 × 4.5 ={" "}
              <strong>54 eggs</strong>. Monthly: 54 × 4.33 = about{" "}
              <strong>234 eggs</strong>. Yearly: 54 × 52 ={" "}
              <strong>2,808 eggs</strong>. In dozens that is 4.5 dozen a
              week against the 2.5 dozen your family eats — a surplus of
              about 2 dozen a week for neighbours, gifts or the gate-side
              honesty box.
            </p>
            <p>
              Now stress-test it. In midwinter, short days drag the same
              flock toward the heritage rate of 3.5: 12 × 3.5 = 42 eggs a
              week, still comfortably above 30. In year two, knock off
              15–20% and the in-season figure is about 45 a week. Run the
              same test with 8 hens and winter output falls to 28 a week —
              just under what the family eats. That is the real use of
              this calculator: not the headline number, but whether the
              flock still covers you in its worst month. Once you know
              the eggs, the{" "}
              <Link href="/cost-per-egg-calculator">
                cost per egg calculator
              </Link>{" "}
              turns them into a price per dozen.
            </p>
          </div>
        </div>
      </section>

      <section className="section-block" aria-labelledby="reasoning-heading">
        <div className="prose-grid">
          <div>
            <p className="kicker" aria-hidden="true">
              <CirclePlus size={16} />
              <span>05</span>&nbsp;&nbsp;Reasoning
            </p>
            <h2 id="reasoning-heading">Why no hen lays seven eggs a week</h2>
          </div>
          <div className="body-col">
            <p>
              An egg takes a little over a day to make. The yolk is
              released, then spends around 20 hours in the shell gland
              acquiring its shell, so the whole cycle runs to roughly
              25–26 hours. That is why a hen lays a bit later each day,
              then skips a day and restarts — and why five or six eggs a
              week is already an excellent hen, not a lazy one.
            </p>
            <p>
              Each egg is also a genuine export of resources: about 6 g
              of protein and roughly 2 g of calcium leave the hen's body
              in every shell. Laying is switched on and off by daylight —
              around 14 hours of light keeps production going, which is
              why the winter dip is about day length, not cold. And the
              rate is front-loaded: the first laying year is the peak,
              with a decline of about 15–20% a year afterwards. The
              calculator's three presets are just those three realities —
              hybrid, standard and heritage — turned into numbers.
            </p>
          </div>
        </div>
      </section>

      <section className="section-block" aria-labelledby="mistakes-heading">
        <div className="prose-grid">
          <div>
            <p className="kicker" aria-hidden="true">
              <CirclePlus size={16} />
              <span>06</span>&nbsp;&nbsp;Mistakes
            </p>
            <h2 id="mistakes-heading">Four ways egg forecasts go wrong</h2>
          </div>
          <div className="body-col">
            <p>
              <strong>Counting pullets as layers.</strong> Young hens
              start laying somewhere between about 18 and 26 weeks, and
              pullets who reach that age in autumn often wait for spring
              light before laying a single egg. Until the first egg
              appears, a pullet contributes nothing to the forecast — the
              guide to{" "}
              <Link href="/guides/when-do-chickens-start-laying-eggs">
                when chickens start laying eggs
              </Link>{" "}
              gives the realistic ages by breed type.
            </p>
            <p>
              <strong>Planning on the headline number all year.</strong>{" "}
              Breed charts quote peak-season, first-year laying. Moulting
              hens stop for weeks while they regrow feathers, and winter
              trims everyone. A forecast that ignores both will overshoot
              by a quarter or more.
            </p>
            <p>
              <strong>Letting the whole flock age together.</strong> Six
              hens bought on the same day decline on the same schedule,
              and in year three the eggs fall off a cliff. Staggering
              ages — a few new pullets each year — smooths the curve.
            </p>
            <p>
              <strong>Assuming every hen pulls her weight.</strong> A
              broody hen lays nothing for weeks, an elderly hen may
              manage one egg a week, and a hidden nest in the hedge can
              make a good layer look like a freeloader. The calculator
              gives the flock average; individual birds scatter widely
              around it.
            </p>
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} index="07" />
      <RelatedTools currentSlug={tool.slug} />
    </div>
  );
}
