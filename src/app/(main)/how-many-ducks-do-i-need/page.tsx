import type { Metadata } from "next";
import Link from "next/link";
import { CirclePlus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import HowManyDucksCalc from "@/components/HowManyDucksCalc";
import { CalcBadge } from "@/components/CalcChrome";
import FaqSection from "@/components/FaqSection";
import PageHead from "@/components/PageHead";
import RelatedTools from "@/components/RelatedTools";
import { ogImage, site, toolBySlug } from "@/lib/site";
import { breadcrumbSchema, faqSchema, toolSchema, type Faq } from "@/lib/schema";
import { ducksForEggs, fmt, r1, sqm } from "@/lib/math";

const tool = toolBySlug("how-many-ducks-do-i-need");
const TITLE = `How Many Ducks Do I Need? — Ducks for Your Egg Target`;
const DESC =
  "Free reverse calculator: enter the duck eggs you want per week to get the duck hens you need, plus the coop and run space that flock requires. No sign-up.";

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
    q: "How many eggs does a duck lay per week?",
    a: "About 4 eggs a week averaged across the laying season for a typical laying duck. Purpose-bred layers such as Khaki Campbells and Welsh Harlequins can do better in their prime years, while many breeds pause in midwinter — the average used here sits honestly between those poles.",
  },
  {
    q: "How many eggs does a duck lay per year?",
    a: "About 200 a year for a typical laying duck — the 4-eggs-a-week average this calculator uses, across the laying season. Purpose-bred layers such as Khaki Campbells can reach around 300 in a prime year, while heavier breeds lay fewer and most ducks pause or slow in midwinter.",
  },
  {
    q: "How many ducks do I need for a dozen eggs a week?",
    a: "Three duck hens: 12 ÷ 4 = 3 exactly. Most people keep at least 3–4 ducks anyway, because ducks are strongly social birds and a pair is an unhappy minimum if one is lost.",
  },
  {
    q: "Do ducks lay year-round like chickens can?",
    a: "Many duck breeds are more seasonal than production chickens, laying strongly from late winter through summer and easing off in the darkest months. Some laying strains, especially Campbells, keep going well into autumn. Plan your flock size on the 4-a-week average and treat winter eggs as a bonus.",
  },
  {
    q: "Do I need a drake for duck eggs?",
    a: "No — females lay unfertilised eggs without a drake, and a drake adds nothing but fertilisation (and appetite). Keep one only if you plan to hatch ducklings, at roughly one drake per 4–6 females.",
  },
  {
    q: "Are duck eggs very different from chicken eggs?",
    a: "They are larger, with a bigger, richer yolk and slightly more protein and fat — which is why bakers love them for cakes and sponges. One duck egg replaces one large chicken egg in most recipes. Some people with a chicken-egg allergy tolerate duck eggs, though that is a question for a doctor, not a calculator.",
  },
  {
    q: "How many ducks do I need for 30 eggs a week?",
    a: "Eight duck hens: 30 ÷ 4 = 7.5, rounded up to 8, and 8 × 4 = 32 eggs a week at the seasonal average, so you have a small buffer. House them at the standard rate — 8 × 4 = 32 sq ft of coop and at least 80 sq ft of run, or 120 sq ft at the kinder recommended rate — with 2 floor nesting spots.",
  },
  {
    q: "Can I keep just two ducks for eggs?",
    a: "You can, and two hens lay about 8 eggs a week at the 4-a-week average — but it is a fragile flock. Ducks are strongly social, and if one bird is lost the other is left alone, which ducks cope with badly. Three or four hens lay 12–16 eggs, need only 12–16 sq ft of coop, and give the flock resilience.",
  },
  {
    q: "Does breed change how many ducks I need?",
    a: "Yes, at both ends. Light laying breeds such as Khaki Campbells can beat the 4-a-week average in their prime, so fewer hens may hit your target. Heavy breeds lay fewer eggs and need more room — 5 sq ft of coop each instead of 4 — so allow an extra hen and a bigger house. This calculator plans on the honest standard-breed middle.",
  },
  {
    q: "How many nesting spots do ducks need?",
    a: "One spot per 4 ducks, rounded up, at floor level: 6 ducks need 2 spots and 10 ducks need 3. Ducks never roost and lay on the ground, so a spot is simply a quiet, straw-lined corner or a low open box. Expect a favourite to get most of the eggs anyway — the spare spots are what stop eggs appearing in the mud.",
  },
];

const TABLE_TARGETS = [6, 12, 20, 24, 36, 60];

export default function HowManyDucksPage() {
  return (
    <div className="wrap">
      <JsonLd data={toolSchema(tool)} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(tool)} />

      <PageHead
        crumb="How Many Ducks Do I Need?"
        title="How Many Ducks Do I Need?"
        lede="Work backwards from breakfast. Enter the duck eggs your household wants each week and get the flock size — plus the coop and run those ducks will need."
      />

      <CalcBadge />
      <HowManyDucksCalc />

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
              The calculation reverses the laying rate:{" "}
              <strong>
                ducks needed = weekly egg target ÷ 4 eggs per duck
              </strong>
              , rounded up. Housing then follows the standard duck figures —
              <strong>4 sq ft of coop</strong> and <strong>at least 10 sq ft
              of run per duck</strong> — the same rates as the duck coop
              calculator, where you can re-plan with the kinder 15 sq ft run.
            </p>
            <p>
              Worked example: 20 eggs a week ÷ 4 = <strong>5 duck hens</strong>,
              needing 20 sq ft of coop and at least 50 sq ft of run. That is
              a modest footprint for two dozen rich eggs a week at peak — the
              real space cost with ducks is not the coop, it is the splash
              zone around their water. The{" "}
              <Link href="/guides/duck-run-size-guide">
                duck run size guide
              </Link>{" "}
              covers that splash zone and the rest of the run in detail.
            </p>
            <div className="btn-row">
              <Link className="btn" href="/duck-coop-size-calculator">
                Duck coop size
              </Link>
              <Link className="btn" href="/egg-production-calculator">
                Egg production
              </Link>
              <Link className="btn" href="/chicken-coop-size-calculator">
                Chicken coop size
              </Link>
              <Link className="btn" href="/how-many-quail-do-i-need">
                How many quail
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
        <h2 id="table-heading">Ducks for common egg targets</h2>
        <p>
          Duck hens needed at 4 eggs per duck per week, and the housing that
          flock needs.
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Eggs per week</th>
                <th>Duck hens needed</th>
                <th>They will lay</th>
                <th>Coop (4 sq ft/duck)</th>
                <th>Run, min (10 sq ft/duck)</th>
              </tr>
            </thead>
            <tbody>
              {TABLE_TARGETS.map((t) => {
                const r = ducksForEggs(t);
                return (
                  <tr key={t}>
                    <td>{t} eggs</td>
                    <td>{r.ducks} ducks</td>
                    <td>{r.ducks * 4} eggs</td>
                    <td>
                      {fmt(r1(r.coopSqft))} sq ft ({fmt(r1(sqm(r.coopSqft)))} m²)
                    </td>
                    <td>
                      {fmt(r1(r.runSqft))} sq ft ({fmt(r1(sqm(r.runSqft)))} m²)
                    </td>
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
            <h2 id="example-heading">
              Worked example: 24 eggs a week from 6 duck hens
            </h2>
          </div>
          <div className="body-col">
            <p>
              Say a household gets through two dozen duck eggs a week.
              Work backwards
              in three steps. Step one, the hens: 24 ÷ 4 eggs per duck =
              <strong> 6 duck hens</strong>, with no rounding needed. At
              the seasonal average those six lay 6 × 4 = 24 eggs a week,
              exactly on target. Step two, the coop: these are standard
              laying ducks, so 6 × 4 sq ft = <strong>24 sq ft</strong> —
              a simple 4 × 6 ft shed, floor space only, because ducks
              sleep on the floor and never roost. Step three, the laying
              spots: 6 ÷ 4 = 1.5, rounded up to <strong>2 spots</strong>,
              both straw-lined corners at ground level.
            </p>
            <p>
              The run is the bigger decision. The minimum is 6 × 10 =
              60 sq ft, but the recommended rate gives 6 × 15 =
              <strong> 90 sq ft</strong> — a 6 × 15 ft pen, about 8.4
              square metres — and ducks repay the extra ground faster
              than chickens do, because every bucket of water becomes a
              splash zone. Check a different target or breed size in the{" "}
              <Link href="/duck-coop-size-calculator">
                Duck Coop Size Calculator
              </Link>
              , which works the housing figures forwards from any flock
              size.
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
            <h2 id="reasoning-heading">Why the maths uses 4 eggs, not the best week</h2>
          </div>
          <div className="body-col">
            <p>
              A good laying duck in full season can manage 5 or 6 eggs
              in her best week, so dividing by 4 can look pessimistic.
              It is deliberate. The 4-a-week figure is an average across
              the whole laying season: it already absorbs the slow
              late-winter start, the midwinter pause most breeds take,
              and ordinary off days. Size the flock on the best week and
              you are short for most of the year; size it on the average
              and good weeks simply fill the fridge.
            </p>
            <p>
              The housing figures follow the same honest pattern. Four
              square feet of coop sounds modest, but a duck spends the
              night settled on the floor, not spread along a roost bar,
              so floor area is the whole question — and light breeds
              manage on 3 sq ft while heavy breeds need 5. The run
              works the other way: 10 sq ft is a floor, not a target,
              because ducks wet and churn the ground around them. The
              recommended 15 sq ft is what keeps a fixed pen workable
              through a wet month, which is why the{" "}
              <Link href="/guides/duck-run-size-guide">
                duck run size guide
              </Link>{" "}
              treats the extra space as mud control, not luxury.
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
            <h2 id="mistakes-heading">Four mistakes when sizing a duck flock</h2>
          </div>
          <div className="body-col">
            <p>
              <strong>Planning on peak lay.</strong> Dividing your
              target by 6 because a catalogue promises up to 300 eggs a
              year gives you a flock that only delivers in its best
              weeks. That 300 figure is a prime-year ceiling for the
              best laying strains, not a planning rate. Divide by the
              4-a-week seasonal average instead.
            </p>
            <p>
              <strong>Counting the drake.</strong> A drake lays nothing
              and still needs his 4 sq ft of coop and his share of run.
              Include a drake in your six and you have five layers and
              a 20-egg week, not 24. Count hens for eggs first, then add
              a drake — one per 4–6 hens — only if you want ducklings.
            </p>
            <p>
              <strong>Building chicken fittings.</strong> Roost bars and
              raised nesting boxes are wasted carpentry for ducks: they
              never roost, and they lay at floor level. Spend the effort
              on dry floor litter and low, quiet nesting spots instead.
            </p>
            <p>
              <strong>Sizing the run to the minimum.</strong> Ten square
              feet per duck keeps a flock legal on paper and muddy in
              practice, because ducks carry water everywhere they go. A
              pen built exactly to the minimum turns to bare, churned
              ground within a season. Build towards 15 sq ft per duck,
              or plan to move the pen.
            </p>
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} index="06" />
      <RelatedTools currentSlug={tool.slug} />
    </div>
  );
}
