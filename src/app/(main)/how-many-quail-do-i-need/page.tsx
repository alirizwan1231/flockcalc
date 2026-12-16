import type { Metadata } from "next";
import Link from "next/link";
import { CirclePlus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import HowManyQuailCalc from "@/components/HowManyQuailCalc";
import { CalcBadge } from "@/components/CalcChrome";
import FaqSection from "@/components/FaqSection";
import PageHead from "@/components/PageHead";
import RelatedTools from "@/components/RelatedTools";
import { ogImage, site, toolBySlug } from "@/lib/site";
import { breadcrumbSchema, faqSchema, toolSchema, type Faq } from "@/lib/schema";
import { fmt, quailForEggs, r1, sqm } from "@/lib/math";

const tool = toolBySlug("how-many-quail-do-i-need");
const TITLE = `How Many Quail Do I Need? — Quail for Your Egg Target`;
const DESC =
  "Free reverse calculator: enter the quail eggs you want per week and get the Coturnix hens you need, their laying total and the cage space for them. No sign-up.";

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
    q: "How many eggs does a quail lay per week?",
    a: "A Coturnix (Japanese) quail hen in lay produces about 5 eggs a week on average — close to an egg a day at peak, with breaks for moulting and short winter days. Good laying strains kept under lights can hold a higher average through winter.",
  },
  {
    q: "How many quail do I need for a dozen eggs a week?",
    a: "About 3 hens. A Coturnix hen in season lays 5–6 eggs a week, so the maths at the standard 5 per hen is 12 ÷ 5 = 2.4, rounded up to 3; a hen at peak lay (6 a week) brings 2 hens close, but 3 covers off days and moults. In practice most people start with 6 or more — quail are social, eggs get used faster than expected, and a slightly bigger covey keeps the supply steady.",
  },
  {
    q: "Do I need a male quail for eggs?",
    a: "No. Hens lay unfertilised eggs without any male present, and for eating eggs a hen-only covey is quieter and simpler. Keep a male (rooster) only if you want fertile eggs for hatching — usually one male per 3–5 hens in a breeding group.",
  },
  {
    q: "How many quail eggs equal one chicken egg?",
    a: "About five. A Coturnix egg weighs roughly 10–12 g against 55–60 g for a large chicken egg, so recipes swap at around 5 quail eggs per chicken egg — or about 3 quail eggs for a medium one.",
  },
  {
    q: "When do quail start laying, and for how long?",
    a: "Coturnix mature fast: hens usually start laying at 6–8 weeks old. Laying is strongest in the first year and declines after about 18 months, so many keepers refresh part of the covey each year to keep production steady.",
  },
  {
    q: "How many quail do I need to replace a dozen chicken eggs a week?",
    a: "Twelve hens. A dozen chicken eggs is about 60 quail eggs by weight — roughly 5 quail eggs per chicken egg — and 60 ÷ 5 eggs per hen = 12 hens. Those 12 need just 12 sq ft of cage floor at 1 sq ft per bird, which is why quail suit households with no room for a chicken coop.",
  },
  {
    q: "Do quail stop laying in winter?",
    a: "Often, yes. Coturnix lay in response to daylight, and on short winter days without extra light many hens pause or drop to an egg every few days. The 5-a-week average assumes a normal laying season. Keepers who need winter eggs add a few hours of low light morning and evening; everyone else should size the covey on spring-to-autumn lay.",
  },
  {
    q: "How many quail fit in a 2 × 4 ft cage?",
    a: "Eight. The cage floor is 2 × 4 = 8 sq ft, and at the standard 1 sq ft per bird that is 8 quail — hens, or hens plus a male if you are breeding. Eight hens at 5 eggs a week give you about 40 eggs. Measure the floor the birds can actually stand on, not the outside of the frame.",
  },
  {
    q: "Should I keep more quail hens than the calculator says?",
    a: "A couple extra is sensible, yes. The calculator rounds up already, but it cannot allow for a hen going broody, moulting or simply ageing past her best — laying drops off after about 18 months. Two spare hens in a covey of ten cost 2 sq ft of cage and keep the weekly total steady while you raise replacements.",
  },
];

const TABLE_TARGETS = [6, 12, 24, 36, 60, 120];

export default function HowManyQuailPage() {
  return (
    <div className="wrap">
      <JsonLd data={toolSchema(tool)} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(tool)} />

      <PageHead
        crumb="How Many Quail Do I Need?"
        title="How Many Quail Do I Need?"
        lede="Start from the eggs, not the birds. Tell us how many quail eggs your household wants each week and we work backwards to the hens — and the cage — you need."
      />

      <CalcBadge />
      <HowManyQuailCalc />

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
              The maths runs in reverse:{" "}
              <strong>
                hens needed = your weekly egg target ÷ 5 eggs per hen
              </strong>
              , rounded up — you cannot keep 0.4 of a quail, and the spare
              eggs from rounding up cover a hen's off days. Cage space then
              follows the standard <strong>1 sq ft per bird</strong> used
              across this site.
            </p>
            <p>
              Worked example: for 30 eggs a week, 30 ÷ 5 ={" "}
              <strong>6 hens</strong>, needing just 6 sq ft of cage floor.
              That compactness is quail's whole appeal — a laying covey fits
              in a hutch where even two chickens would be crowded. The{" "}
              <Link href="/guides/quail-cage-size-guide">
                quail cage size guide
              </Link>{" "}
              covers cage dimensions, ceiling height and floor types in full. If you plan
              to hatch your own replacements, add one male per 3–5 hens on top
              of the hen count.
            </p>
            <div className="btn-row">
              <Link className="btn" href="/quail-coop-size-calculator">
                Quail cage size
              </Link>
              <Link className="btn" href="/quail-feed-calculator">
                Quail feed
              </Link>
              <Link className="btn" href="/egg-production-calculator">
                Egg production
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
        <h2 id="table-heading">Quail for common egg targets</h2>
        <p>
          Hens needed at 5 eggs per hen per week, and the cage floor they need
          at 1 sq ft per bird.
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Eggs per week</th>
                <th>Quail hens needed</th>
                <th>They will lay</th>
                <th>Cage floor</th>
                <th>Cage floor (m²)</th>
              </tr>
            </thead>
            <tbody>
              {TABLE_TARGETS.map((t) => {
                const r = quailForEggs(t);
                return (
                  <tr key={t}>
                    <td>{t} eggs</td>
                    <td>{r.hens} hens</td>
                    <td>{r.hens * 5} eggs</td>
                    <td>{fmt(r1(r.cageSqft))} sq ft</td>
                    <td>{fmt(r1(sqm(r.cageSqft)))} m²</td>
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
              Worked example: 60 eggs a week from 12 quail hens
            </h2>
          </div>
          <div className="body-col">
            <p>
              Take a household that uses the equivalent of a dozen
              chicken eggs a week. Quail eggs swap at about 5 to 1
              chicken egg, so the real target is 12 × 5 =
              <strong> 60 quail eggs a week</strong>. Step one, the hens:
              60 ÷ 5 eggs per hen = <strong>12 Coturnix hens</strong>,
              no rounding needed. Step two, the cage: 12 hens × 1 sq ft
              = <strong>12 sq ft of floor</strong> — a single 3 × 4 ft
              cage, about 1.1 square metres, holds the whole laying
              covey. That is the full footprint: no run, no coop, no
              roost, because caged quail live on that floor full time.
            </p>
            <p>
              Step three is the honest check. At peak lay — nearer 6
              eggs each — twelve hens would give 72 eggs in a good
              week; a moult or a dark week pulls the total below 60.
              Plan the fridge around the average. If
              this covey is also your breeding flock, add one male per
              3–5 hens on top: 3 males for 12 hens, each needing his
              own square foot, taking the cage to 15 sq ft. The{" "}
              <Link href="/quail-coop-size-calculator">
                Quail Cage Size Calculator
              </Link>{" "}
              works any cage or covey size in both directions.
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
            <h2 id="reasoning-heading">Why 5 eggs a hen and 1 sq ft a bird</h2>
          </div>
          <div className="body-col">
            <p>
              A Coturnix hen at peak lays almost daily — 6 eggs in a
              good week is normal — so why does the calculator divide
              by 5? Because peak is a season, not a year. Hens pause to
              moult, ease off on short winter days and slow after their
              first year, and the 5-a-week average folds all of that
              into one planning figure. Rounding up then does the rest:
              the fraction of a hen you cannot keep becomes a whole
              spare layer, whose eggs cover the covey&rsquo;s off days.
            </p>
            <p>
              The 1 sq ft cage figure follows the same logic. It is not
              the least space a quail can survive in — commercial units
              go tighter — it is the space at which a small covey stays
              calm, feathered and laying steadily, with room for a
              feeder, a drinker and a dust bath on the same floor.
              Quail also live socially: a covey spreads pecking and
              attention across the group, which is why most people keep
              6 or more even for a small target. The{" "}
              <Link href="/guides/quail-cage-size-guide">
                quail cage size guide
              </Link>{" "}
              covers heights, floors and tiered cages in full.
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
            <h2 id="mistakes-heading">Four mistakes when sizing a quail covey</h2>
          </div>
          <div className="body-col">
            <p>
              <strong>Planning on an egg a day.</strong> Seven eggs a
              week per hen happens only in short peak spells under long
              days. Divide your target by 7 and the covey under-delivers
              for most of the year. Divide by 5 — the seasonal average
              this calculator uses — and the target holds.
            </p>
            <p>
              <strong>Counting males as layers.</strong> In a mixed
              covey bought as &ldquo;12 quail&rdquo;, three or four may
              be males, and males lay nothing. Eight hens at 5 a week
              give 40 eggs, not the 60 you planned. Count hens for the
              egg target first, then add males — one per 3–5 hens —
              only if you want fertile eggs for hatching.
            </p>
            <p>
              <strong>Cramming below 1 sq ft.</strong> Quail tolerate a
              crowd quietly until they do not: feather-pecking, stressed
              hens and falling lay are the usual bill for a cage stocked
              by eye instead of by area. Measure the usable floor in
              square feet and stock to that number.
            </p>
            <p>
              <strong>Keeping a lone hen or a pair.</strong> The maths
              for a small target can point to 2 or 3 hens, but quail are
              covey birds and a pair is one accident away from a single,
              miserable hen. Start with at least 6: the cage is still
              only 6 sq ft, the eggs still get eaten, and the flock can
              absorb a loss without collapsing socially.
            </p>
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} index="06" />
      <RelatedTools currentSlug={tool.slug} />
    </div>
  );
}
