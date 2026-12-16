import type { Metadata } from "next";
import Link from "next/link";
import { CirclePlus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import ChickenRunCalc from "@/components/ChickenRunCalc";
import { CalcBadge } from "@/components/CalcChrome";
import FaqSection from "@/components/FaqSection";
import PageHead from "@/components/PageHead";
import RelatedTools from "@/components/RelatedTools";
import { ogImage, site, toolBySlug } from "@/lib/site";
import { breadcrumbSchema, faqSchema, toolSchema, type Faq } from "@/lib/schema";
import { fmt, r1, runShapes, sqm } from "@/lib/math";

const tool = toolBySlug("chicken-run-size-calculator");
const TITLE = `Chicken Run Size Calculator — Run Area & Fencing Needed`;
const DESC =
  "Free chicken run size calculator: total run area by flock size and breed, buildable square and rectangle dimensions, and fencing length for the pen. No sign-up.";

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
    q: "How much run space does a chicken need?",
    a: "About 10 sq ft of run per standard hen as a minimum — roughly 8 sq ft per bantam and 12 sq ft per large breed. So 6 hens need 60 sq ft of run, 10 hens need 100 sq ft and 20 hens need 200 sq ft. More is always better: the run is where chickens spend their waking hours, and extra space keeps the ground (and the flock) in better shape.",
  },
  {
    q: "How big should a chicken run be per chicken?",
    a: "The standard planning figure is 10 sq ft of run per standard hen, about 8 sq ft per bantam and 12 sq ft per large breed. That is a floor, not a target: runs are where chickens spend the day, and more space means the ground survives, parasites build up more slowly and the birds stay calmer.",
  },
  {
    q: "Is 8 sq ft per chicken enough for a run?",
    a: "It can work for birds that also free-range part of the day, but a permanently stocked run at 8 sq ft per standard hen usually goes bare and muddy fast. If the run is their whole outdoor world, 10 sq ft is the honest minimum and 15+ is noticeably easier to manage.",
  },
  {
    q: "How much fencing do I need for a chicken run?",
    a: "It depends on shape: for the same area, a square has the shortest perimeter and a long thin rectangle the longest. For a 2:1 rectangle — a common side-yard shape — the fencing is six times the short side. The calculator gives the exact perimeter for the 2:1 layout; add a little for gates and corner overlaps.",
  },
  {
    q: "Does the coop count toward run space?",
    a: "No. Run space is outdoor scratching and exercise area, counted separately from the coop floor. If the coop sits inside the run's footprint on legs, the shaded area underneath it is bonus space the hens will use, but don't count it toward either total when planning.",
  },
  {
    q: "What height should run fencing be?",
    a: "Most laying breeds are content behind 4–6 ft of mesh — lighter, flightier breeds may clear 6 ft unless a wing is clipped or the run is covered. Height matters less than security: a buried or skirted bottom edge keeps diggers out, and a roof or net keeps climbers and hawks out.",
  },
  {
    q: "Should I rest or rotate the run?",
    a: "Yes — splitting the run in two and alternating the flock between halves every few weeks is one of the best things you can do for the ground. The rested half regrows its grass, and the break interrupts the build-up of worm eggs and coccidia in the soil, which thrive where birds scratch the same ground every day. Just don't let rotation become an excuse to halve the flock's everyday space: each half in use should still be generous.",
  },
  {
    q: "What is the best surface for a chicken run floor?",
    a: "Grass, until the flock wears it out — which at minimum stocking rates it eventually will. The usual fix is a deep layer of wood chips: it drains after rain, gives the hens something to scratch through and slowly composts down, so you top it up a few times a year. Sand drains well in dry climates but compacts and needs raking. Whatever you choose, drainage matters more than the material — no surface survives being the lowest, wettest corner of the garden.",
  },
  {
    q: "Does a roofed run need less space?",
    a: "The space counts exactly the same, but a roofed run earns more from it: the ground stays dry, the hens use all of it in winter and feed stays out of the rain. An unroofed run often loses its muddiest stretch for weeks at a time, so the birds are effectively living in a smaller run than you built. Don't reduce the per-bird figure for a roof — just expect a covered run to feel bigger in practice.",
  },
  {
    q: "How wide does a chicken run need to be?",
    a: "There is no per-bird rule for width, but about 5–6 ft is a practical minimum: two hens can pass each other, and you can get in with a rake and a wheelbarrow. Very narrow strips create single-file bottlenecks, and the far end of a long thin run is exactly where a bullied hen gets cornered. A narrow side yard still works — the worked example above uses an 8 ft strip — as long as you add perches and obstacles as escape routes.",
  },
];

const TABLE_BIRDS = [4, 6, 8, 10, 12, 20];

export default function ChickenRunPage() {
  return (
    <div className="wrap">
      <JsonLd data={toolSchema(tool)} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(tool)} />

      <PageHead
        crumb="Chicken Run Size Calculator"
        title="Chicken Run Size Calculator"
        lede="The run is your flock's living room. Enter your bird count and breed size for the total area, three buildable layouts, and the fencing length for the most popular shape."
      />

      <CalcBadge />
      <ChickenRunCalc />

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
              Area first: <strong>birds × sq ft per bird = run area</strong>,
              using the extension-guidance rates — bantam 8, standard 10,
              large 12 sq ft. Dimensions then come from the square root of
              the area: a square's side is √area, a 2:1 rectangle's short side
              is √(area ÷ 2), and a 3:1's is √(area ÷ 3). Fencing is the full
              perimeter of the 2:1 layout.
            </p>
            <p>
              Worked example: 8 standard hens need <strong>80 sq ft</strong> of
              run — a square about 8.9 × 8.9 ft, a 2:1 rectangle of about
              12.6 × 6.3 ft needing roughly 38 ft of fencing, or a long
              16.4 × 5.5 ft side-yard strip. Round every measurement up when
              you build; nobody's hens ever complained about the extra inches.
            </p>
            <div className="btn-row">
              <Link className="btn" href="/chicken-coop-size-calculator">
                Chicken coop size
              </Link>
              <Link className="btn" href="/nesting-box-calculator">
                Nesting boxes & roost
              </Link>
              <Link className="btn" href="/duck-coop-size-calculator">
                Duck coop size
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
        <h2 id="table-heading">Chicken run size chart (standard breeds)</h2>
        <p>
          Run area at 10 sq ft per standard hen, with the 2:1 rectangle —
          the most common garden layout — worked out for each flock size.
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Chickens</th>
                <th>Run area</th>
                <th>Run area (m²)</th>
                <th>Square run</th>
                <th>2:1 rectangle</th>
                <th>Fencing (2:1)</th>
              </tr>
            </thead>
            <tbody>
              {TABLE_BIRDS.map((b) => {
                const area = b * 10;
                const s = runShapes(area);
                return (
                  <tr key={b}>
                    <td>{b} chickens</td>
                    <td>{fmt(r1(area))} sq ft</td>
                    <td>{fmt(r1(sqm(area)))} m²</td>
                    <td>
                      {fmt(r1(s.square.l))} × {fmt(r1(s.square.w))} ft
                    </td>
                    <td>
                      {fmt(r1(s.rect2.l))} × {fmt(r1(s.rect2.w))} ft
                    </td>
                    <td>about {fmt(r1(s.fencingFt))} ft</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section-block" aria-labelledby="quick-heading">
        <p className="kicker" aria-hidden="true">
          <CirclePlus size={16} />
          <span>03</span>&nbsp;&nbsp;Quick answers
        </p>
        <h2 id="quick-heading">Run size for 6, 10 and 20 hens</h2>
        <p>
          The three most common flock sizes, at the standard 10 sq ft of run
          per hen:
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Hens</th>
                <th>Run area needed</th>
                <th>Run area (m²)</th>
              </tr>
            </thead>
            <tbody>
              {[6, 10, 20].map((h) => (
                <tr key={h}>
                  <td>{h} hens</td>
                  <td>{fmt(h * 10)} sq ft</td>
                  <td>{fmt(r1(sqm(h * 10)))} m²</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section-block" aria-labelledby="example-heading">
        <div className="prose-grid">
          <div>
            <p className="kicker" aria-hidden="true">
              <CirclePlus size={16} />
              <span>04</span>&nbsp;&nbsp;Example
            </p>
            <h2 id="example-heading">Worked example: 12 hens in a narrow side yard</h2>
          </div>
          <div className="body-col">
            <p>
              A keeper with 12 standard hens has one usable strip of
              garden: the 8 ft-wide side yard between house and fence.
              The flock needs 12 × 10 = <strong>120 sq ft</strong> of
              run.
            </p>
            <p>
              In an 8 ft strip, the length is 120 ÷ 8 ={" "}
              <strong>15 ft</strong>, giving an 8 × 15 ft run. Fencing is
              the perimeter: 2 × (8 + 15) = <strong>46 ft</strong> of
              mesh, plus a little extra for the gate. Compare the square
              option — about 11 × 11 ft with a 44 ft perimeter: the long
              strip costs barely 2 ft more fencing and fits land that
              would otherwise go unused.
            </p>
            <p>
              Two details make a narrow run work. Put the dust bath and
              a low perch partway down, so the strip is not one long
              corridor, and site the feeder near the coop end so a
              dominant hen cannot guard the whole food supply from the
              middle. If the flock grows to 16 hens, the same maths
              extends the strip to 20 ft — 160 sq ft — without changing
              the width. The standards behind these figures are dug into
              properly in the guide to{" "}
              <Link href="/guides/how-much-space-do-chickens-really-need">
                how much space chickens really need
              </Link>
              .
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
            <h2 id="reasoning-heading">Why 10 sq ft is about the ground, not just the birds</h2>
          </div>
          <div className="body-col">
            <p>
              A hen crosses her run thousands of times a day, scratching,
              dust-bathing and manuring as she goes. The per-bird area
              mostly decides how fast that ground can cope. Droppings
              carry worm eggs and coccidia that build up in the soil;
              the more square feet each bird ranges over, the slower the
              concentration rises and the longer the ground stays
              healthy. Space is, in effect, parasite control you build
              once.
            </p>
            <p>
              It is also grass control. At around 10 sq ft per bird a
              fixed run is on the edge — the grass usually survives in
              patches; much below it, the run goes bare within a season
              and turns to mud in winter. And it is behaviour control:
              hens keep a personal distance, and a hen who can put a
              few metres between herself and a bully rarely gets pecked
              at all. Ten square feet is the floor where all three —
              soil, grass and tempers — just about hold together;
              fifteen is noticeably easier.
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
            <h2 id="mistakes-heading">Four run mistakes that shrink the space you built</h2>
          </div>
          <div className="body-col">
            <p>
              <strong>Never resting the ground.</strong> A fixed run
              stocked at the minimum, year after year, goes bare, then
              muddy, then sour — and the parasite load climbs each
              season. Rest half at a time, reseed, or plan a deep
              wood-chip surface from the start.
            </p>
            <p>
              <strong>No shade, no cover.</strong> Hens avoid open
              ground in hot sun and under a clear sky where hawks hunt.
              A run with no shade cloth, shrubs or cover is a run the
              flock only half uses — the far half might as well not
              exist.
            </p>
            <p>
              <strong>The dead-end trap.</strong> A long bare run with
              one sheltered corner is a bullying arena: a low-ranking
              hen chased into the corner has nowhere to go. Perches,
              pallets, a dust-bath box and a couple of visual barriers
              break up sightlines and give her an escape route.
            </p>
            <p>
              <strong>Building on the wet patch.</strong> The spare
              corner is usually spare because it floods. A run on the
              lowest ground is a mud bath from November to March; pick
              the best-drained spot you have, or spend the money on
              drainage and wood chip before the birds arrive.
            </p>
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} index="07" />
      <RelatedTools currentSlug={tool.slug} />
    </div>
  );
}
