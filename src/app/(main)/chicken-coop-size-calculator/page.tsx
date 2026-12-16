import type { Metadata } from "next";
import Link from "next/link";
import { CirclePlus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import CoopCalc from "@/components/CoopCalc";
import { CalcBadge } from "@/components/CalcChrome";
import FaqSection from "@/components/FaqSection";
import PageHead from "@/components/PageHead";
import RelatedTools from "@/components/RelatedTools";
import { ogImage, site, toolBySlug } from "@/lib/site";
import { breadcrumbSchema, faqSchema, toolSchema, type Faq } from "@/lib/schema";
import { chickenSpace, fmt, r1, sqm } from "@/lib/math";

const tool = toolBySlug("chicken-coop-size-calculator");
const TITLE = `Chicken Coop Size Calculator — Coop & Run Space Per Bird`;
const DESC =
  "Free chicken coop size calculator: coop and run space for bantam, standard and large breeds, roost length, nesting boxes and ready-made coop sizes that fit.";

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
    q: "How many square feet per chicken in a coop?",
    a: "For standard breeds, plan on 3.5–4 sq ft of coop floor per chicken; bantams need about 2 sq ft and large, heavy breeds about 4.5 sq ft. Anything under about 2 sq ft per standard bird invites stress, feather-pecking and disease, whatever the seller of a flat-pack coop claims.",
  },
  {
    q: "How much run space do chickens need?",
    a: "10 sq ft of outdoor run per standard chicken is the widely used recommendation (about 8 sq ft for bantams, 12 for large breeds). Birds that free-range for much of the day can manage with less run, because the run is not their only outdoor space.",
  },
  {
    q: "How many chickens fit in a 4 × 8 ft coop?",
    a: "A 4 × 8 ft coop has 32 sq ft of floor. At 3.5 sq ft per standard bird that houses 9 chickens comfortably — not the 16–20 some sellers advertise, figures that assume factory-farm minimums. At bantam rates (2 sq ft) it fits 16; at large-breed rates, 7.",
  },
  {
    q: "How much roost space does a chicken need?",
    a: "Allow about 1 ft (30 cm) of roost bar per bird — more in hot climates, where birds spread out to cool down. For 10 hens that is 10 ft of roost, which can be split across two parallel bars.",
  },
  {
    q: "How many nesting boxes do I need?",
    a: "One nesting box per 3–4 hens is plenty — hens happily share, and most flocks use one or two favourite boxes whatever you provide. Ten hens need 3 boxes; twenty hens need 6.",
  },
  {
    q: "Is a bigger coop always better?",
    a: "Within reason, yes. Extra space reduces bullying, keeps litter drier and means birds cope better on days they stay inside (storms, snow, flock-downs). The main cost of oversizing is money and cleaning time, not the birds' welfare — nobody's flock ever suffered from too much room.",
  },
  {
    q: "How many chickens fit in a 6 × 8 ft coop?",
    a: "A 6 × 8 ft coop has 48 sq ft of floor. At 3.5 sq ft per standard hen that is 13 hens — the exact division gives 13.7, and since birds don't come in fractions you round down and keep the spare space as a bonus. Bantams at 2 sq ft fit 24, and large breeds at 4.5 sq ft fit 10. Those 13 standard hens still need about 130 sq ft of run, roughly 13 ft of roost and 4 nesting boxes.",
  },
  {
    q: "If my hens free-range all day, can the coop be smaller?",
    a: "Free-ranging relaxes the run figure, not the coop figure. However much they roam by day, every bird still sleeps in the coop, needs her 12 inches of roost, and lays in a nest box — and on storm days, snow days and predator lockdowns the whole flock may spend 24 hours indoors. Size the coop to the standard rate and take any savings in the run instead.",
  },
  {
    q: "How tall should a chicken coop be?",
    a: "There is no per-bird height rule, but two things set the minimum. Ventilation should sit above the roosts, so hens are not sleeping in a draught at head height — that needs wall height above the bars. And you have to clean it: a coop you can stand in, or at least reach every corner of, gets cleaned properly, while a knee-high box with a small door quietly doesn't. When in doubt, build taller; nobody regrets headroom.",
  },
  {
    q: "How much space do 2 chickens need?",
    a: "The maths for 2 standard hens is 7 sq ft of coop, 20 sq ft of run, 2 ft of roost and 1 nesting box. In practice, start with at least 3 hens anyway: chickens are flock animals, and if one of a pair dies you are left with a single, stressed hen and an emergency trip to find her companions.",
  },
];

const TABLE_BIRDS = [2, 4, 6, 8, 10, 12, 20, 30, 50];

export default function CoopPage() {
  return (
    <div className="wrap">
      <JsonLd data={toolSchema(tool)} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(tool)} />

      <PageHead
        crumb="Chicken Coop Size Calculator"
        title="Chicken Coop Size Calculator"
        lede={
          <>
            The honest coop maths, adjusted for your birds&rsquo; size. Enter
            your flock and get coop and run area, roost length and nesting boxes
            — and see how many birds the ready-made coop sizes really hold.
          </>
        }
      />

      <CalcBadge />
      <CoopCalc />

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
              Space per bird depends on bird size, following the allowances used
              in university extension poultry guides:{" "}
              <strong>bantams 2 sq ft coop / 8 sq ft run</strong>,{" "}
              <strong>standard breeds 3.5 sq ft / 10 sq ft</strong>, and{" "}
              <strong>large breeds 4.5 sq ft / 12 sq ft</strong>. Multiply by your
              flock size for the totals. Roost length is 12 inches (1 ft) per
              bird, and nesting boxes work out at one per 3–4 hens.
            </p>
            <p>
              A word of honesty about minimums: some sources quote 2–3 sq ft per
              bird indoors, and factory standards go lower still. Those figures
              assume birds spend nearly all day outdoors and are managed
              commercially. Backyard keepers who size to 3.5–4 sq ft indoors see
              calmer flocks and far less feather-pecking — which is why this
              calculator plans around the comfortable figures and labels them as
              such. Planning a flock from scratch? Work out{" "}
              <Link href="/how-many-chickens-do-i-need">
                how many chickens you actually need
              </Link>{" "}
              first, then come back and size the coop.
            </p>
            <div className="btn-row">
              <Link className="btn" href="/quail-coop-size-calculator">
                Quail coop
              </Link>
              <Link className="btn" href="/duck-coop-size-calculator">
                Duck coop
              </Link>
              <Link className="btn" href="/cost-per-egg-calculator">
                Cost per egg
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
        <h2 id="table-heading">Chicken coop size chart (standard breeds)</h2>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Chickens</th>
                <th>Coop (3.5 sq ft/bird)</th>
                <th>Coop in m²</th>
                <th>Run (10 sq ft/bird)</th>
                <th>Run in m²</th>
                <th>Roost length</th>
                <th>Nesting boxes</th>
              </tr>
            </thead>
            <tbody>
              {TABLE_BIRDS.map((b) => {
                const s = chickenSpace(b, "standard");
                return (
                  <tr key={b}>
                    <td>{b} chickens</td>
                    <td>{fmt(r1(s.coopSqft))} sq ft</td>
                    <td>{fmt(r1(sqm(s.coopSqft)))} m²</td>
                    <td>{fmt(r1(s.runSqft))} sq ft</td>
                    <td>{fmt(r1(sqm(s.runSqft)))} m²</td>
                    <td>{fmt(r1(s.roostFeet))} ft</td>
                    <td>{s.nestingBoxes}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section-block" aria-labelledby="printable-heading">
        <div className="prose-grid">
          <div>
            <p className="kicker" aria-hidden="true">
              <CirclePlus size={16} />
              <span>03</span>&nbsp;&nbsp;Printable
            </p>
            <h2 id="printable-heading">Take it to the coop</h2>
          </div>
          <div className="body-col">
            <p>
              The same numbers as a free one-page A4 chart — coop and run
              space, roost length and nesting boxes for 4 to 12 hens, plus
              the bantam figures. Print it for the workshop wall or save it
              to your phone for the timber yard; no sign-up needed.
            </p>
            <div className="btn-row">
              <a className="btn btn-primary" href="/free-coop-chart.pdf" download>
                Download the free chart (PDF)
              </a>
              <Link className="btn" href="/free-printable-coop-chart">
                About the chart
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block" aria-labelledby="example-heading">
        <div className="prose-grid">
          <div>
            <p className="kicker" aria-hidden="true">
              <CirclePlus size={16} />
              <span>04</span>&nbsp;&nbsp;Example
            </p>
            <h2 id="example-heading">
              Worked example: sizing for next year's flock, not this one
            </h2>
          </div>
          <div className="body-col">
            <p>
              A keeper has 10 Plymouth Rocks and knows she will add 4
              pullets next spring. Sizing for today's 10 would mean
              rebuilding in a year, so she plans for 14 standard hens
              from the start.
            </p>
            <p>
              Coop: 14 × 3.5 sq ft = <strong>49 sq ft</strong> — a 7 × 7
              ft shed, exactly. Run: 14 × 10 sq ft ={" "}
              <strong>140 sq ft</strong>, say a 10 × 14 ft pen. Roost:
              14 × 12 inches = <strong>14 ft of bar</strong>, most easily
              fitted as two parallel 7 ft roosts. Nesting boxes: 14 ÷
              3.5 = <strong>4 boxes</strong>, exactly. Compare the coop
              she nearly built: a 5 × 7 ft house (35 sq ft) is perfect
              for 10 hens and overcrowded the morning the pullets move
              in.
            </p>
            <p>
              The indoor half is only half the job — run the outdoor
              half through the{" "}
              <Link href="/chicken-run-size-calculator">
                chicken run size calculator
              </Link>{" "}
              to turn the 140 sq ft into buildable pen dimensions and a
              fencing length.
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
            <h2 id="reasoning-heading">Why the allowance is 3.5 sq ft, not 2</h2>
          </div>
          <div className="body-col">
            <p>
              The per-bird figure is not really about standing room — at
              night hens are on the roost, shoulder to shoulder by
              choice. Floor area earns its keep in three other ways. It
              dilutes the droppings load, so litter stays drier and
              ammonia lower. It lets a hen at the bottom of the pecking
              order eat, drink and dust-bathe out of the top hen's
              reach. And it decides how the flock copes on the days it
              never leaves the coop — snow, storms, or a fox working the
              fence line at dawn.
            </p>
            <p>
              The supporting figures follow the same logic. Twelve
              inches of roost is the width of a settled hen, tail
              included; in hot weather birds spread out, so spare inches
              are summer comfort. One nesting box per 3.5 hens works
              because laying is spread across the morning and hens are
              happy to queue for a favourite box — provide one per bird
              and most would still sit empty. The 2 sq ft figures on
              some coop packaging come from commercial minimums, where
              birds are managed in ways no backyard keeper would copy.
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
            <h2 id="mistakes-heading">Four coop mistakes that are hard to undo</h2>
          </div>
          <div className="body-col">
            <p>
              <strong>Trusting the number on the box.</strong> Flat-pack
              coops are commonly rated at commercial densities: a house
              "for 12 hens" may offer under 2 sq ft each. Measure the
              inside floor yourself — length × width of the space the
              birds actually stand in — and run it through this
              calculator before you believe any label.
            </p>
            <p>
              <strong>Measuring the outside.</strong> External
              dimensions include wall thickness and the nest-box
              overhang that sticks out of the side. The birds live in
              the interior, which is always smaller; more than one
              keeper has bought a "4 × 8" coop and discovered about
              3.5 × 7.5 ft of usable floor.
            </p>
            <p>
              <strong>Roosts lower than the nest boxes.</strong> Hens
              sleep at the highest comfortable point they can find. If
              the boxes sit higher or cosier than the bars, the flock
              will roost in the boxes — and you will collect dirty eggs
              from bedding full of overnight droppings. Set the roosts
              above box height.
            </p>
            <p>
              <strong>Building exactly to today's flock.</strong>{" "}
              Flocks grow: replacements, a broody's chicks, the friend
              rehoming two hens. A coop built to the bird is outgrown
              within a couple of seasons, and extending a coop costs far
              more than the extra timber would have at the start.
            </p>
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} index="07" />
      <RelatedTools currentSlug={tool.slug} />
    </div>
  );
}
