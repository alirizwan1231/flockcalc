import type { Metadata } from "next";
import Link from "next/link";
import { CirclePlus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import NestingCalc from "@/components/NestingCalc";
import { CalcBadge } from "@/components/CalcChrome";
import FaqSection from "@/components/FaqSection";
import PageHead from "@/components/PageHead";
import RelatedTools from "@/components/RelatedTools";
import { ogImage, site, toolBySlug } from "@/lib/site";
import { breadcrumbSchema, faqSchema, toolSchema, type Faq } from "@/lib/schema";
import { fmt, nestingAndRoost, r1 } from "@/lib/math";

const tool = toolBySlug("nesting-box-calculator");
const TITLE = `Chicken Nesting Box Calculator — Boxes & Roost Space Per Hen`;
const DESC =
  "Free chicken nesting box calculator: how many nesting boxes your hens need at 1 per 3–4 hens, plus total roost length at about 1 ft per bird, in feet and metres.";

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
    q: "How many nesting boxes do I need per chicken?",
    a: "One box per 3–4 hens is the standard allowance, with a minimum of one box even for a tiny flock. Hens share happily and lay mostly in the morning, so 12 hens need 4 boxes — adding more mostly gives you more empty boxes while the flock queues for a favourite.",
  },
  {
    q: "How many nesting boxes for 10 hens?",
    a: "Three. At the standard allowance of one box per 3–4 hens, the calculator's maths is 10 ÷ 3.5 = 2.9, rounded up to 3 boxes. A row of three boxes takes about 3 ft of wall, and in practice the whole flock will still queue for one favourite box most mornings.",
  },
  {
    q: "How big should a nesting box be?",
    a: "About 12 × 12 × 12 inches (30 cm cube) suits most standard breeds; go a couple of inches larger for heavy breeds like Orpingtons. Bigger is not better — an oversized box invites two hens to squeeze in together, which is how eggs get broken.",
  },
  {
    q: "How much roost space does a chicken need?",
    a: "Plan about 1 ft (30 cm) of roost bar per standard bird — 10 inches is the tight minimum and bantams need a little less. In summer hens spread out and use every inch; in winter they huddle and use half of it, but size for summer so nobody gets pushed off the end.",
  },
  {
    q: "Should roosts be higher than the nesting boxes?",
    a: "Yes. Chickens instinctively sleep at the highest comfortable point, so if the boxes are higher than the roosts, hens will sleep in the boxes — and dirty them overnight. Put roosts above box height and both problems disappear.",
  },
  {
    q: "What is the best shape for a roost bar?",
    a: "A wide, flat-ish perch suits chicken feet best — a 2×4 laid flat (wide side up) or a rounded-corner plank about 2–4 inches wide lets them sit with toes flat and covered by feathers in winter, which prevents frostbitten toes. Thin round poles are the least comfortable option.",
  },
  {
    q: "How many nesting boxes do 20 hens need?",
    a: "Six — 20 ÷ 3.5 = 5.7, rounded up to 6 boxes. Allow about 6 ft of wall for the row, and plan 20 ft of roost to go with it.",
  },
  {
    q: "How much roost space do bantams need?",
    a: "A little less than standard hens — about 8–10 inches per bird, so ten bantams need roughly 8 ft of bar. Nesting boxes follow the same one-per-3.5 ratio as larger hens.",
  },
  {
    q: "Does a rooster need roost space too?",
    a: "Yes for roost — he sleeps on the bar like everyone else and, being bigger, takes at least his 12 inches, so count him in the flock total. No nesting box: only hens lay.",
  },
  {
    q: "How many nesting boxes do 4 hens need?",
    a: "Two — 4 ÷ 3.5 rounds up to 2. The second box is the spare that saves you when one is occupied at peak time or a hen goes broody in it.",
  },
];

const TABLE_HENS = [4, 6, 8, 10, 12, 16, 20, 24, 30];

export default function NestingBoxPage() {
  return (
    <div className="wrap">
      <JsonLd data={toolSchema(tool)} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(tool)} />

      <PageHead
        crumb="Nesting Box & Roost Calculator"
        title="Nesting Box & Roost Calculator"
        lede="The two fittings every coop needs, sized in seconds: nesting boxes at one per 3–4 hens, and the full roost length your flock will claim every night."
      />

      <CalcBadge />
      <NestingCalc />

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
              This chicken nesting box calculator works from two standard
              allowances: <strong>nesting boxes = hens ÷ 3.5</strong> (rounded
              up, minimum one), and{" "}
              <strong>roost length = hens × 12 inches</strong>. A row of boxes
              takes about a foot of wall per box, since each box is roughly 12
              inches wide.
            </p>
            <p>
              Worked example: 12 hens need <strong>4 nesting boxes</strong>{" "}
              and <strong>12 ft of roost</strong> (144 inches, about 3.66 m) —
              usually built as two 6 ft bars or one long bar with a mid
              support. If your coop plan gives you only 8 ft of roost wall,
              the maths is telling you the coop honestly fits about 8 hens
              at roosting time, whatever the floor area says.
            </p>
            <div className="btn-row">
              <Link className="btn" href="/chicken-coop-size-calculator">
                Chicken coop size
              </Link>
              <Link className="btn" href="/chicken-run-size-calculator">
                Chicken run size
              </Link>
              <Link className="btn" href="/how-many-chickens-do-i-need">
                How many chickens
              </Link>
              <Link className="btn" href="/duck-coop-size-calculator">
                Duck coop size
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
        <h2 id="table-heading">Nesting boxes & roost by flock size</h2>
        <p>
          For common flock sizes — boxes at 1 per 3–4 hens, roost at 1 ft
          per bird.
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Hens</th>
                <th>Nesting boxes</th>
                <th>Roost length</th>
                <th>Roost (m)</th>
                <th>Box row width</th>
              </tr>
            </thead>
            <tbody>
              {TABLE_HENS.map((h) => {
                const r = nestingAndRoost(h);
                return (
                  <tr key={h}>
                    <td>{h} hens</td>
                    <td>
                      {r.boxes} {r.boxes === 1 ? "box" : "boxes"}
                    </td>
                    <td>{fmt(r1(r.roostFeet))} ft</td>
                    <td>{fmt(r1(r.roostMeters))} m</td>
                    <td>about {fmt(r1(r.boxes))} ft</td>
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
              Worked example: 18 hens in a converted shed
            </h2>
          </div>
          <div className="body-col">
            <p>
              A keeper converting a 6 × 8 ft shed for 18 hens sketched
              just 3 nesting boxes into the plan, reasoning &ldquo;they
              share, don&rsquo;t they?&rdquo; They do share — but not
              that much. Run the real maths first. Boxes: 18 ÷ 3.5 =
              5.14, rounded up to <strong>6 boxes</strong>. Roost: 18 ×
              12 inches = <strong>18 ft of bar</strong> (about 5.5 m),
              most easily built as two 9 ft bars or three 6 ft bars
              along the shed walls. The box row itself takes about 6 ft
              of wall, which the 8 ft wall handles comfortably once the
              door swing is allowed for.
            </p>
            <p>
              The demand check shows why 3 boxes would have failed. On
              a typical day around 15 of the 18 hens lay, and each one
              occupies a box for roughly 25–30 minutes while she settles,
              lays and sits a while afterwards. That is about 7
              box-hours of demand, and most of it lands inside a
              four-hour morning peak. Three boxes offer only 12
              box-slots in that window before queuing even starts — and
              because the flock crowds into a favourite or two, the
              effective capacity is lower still. Hens queue, get
              impatient, and start laying on the floor or in corners.
              Six boxes leave genuine slack: even if two are ignored as
              unfashionable, four working boxes cover the peak. For box
              dimensions and placement, see the{" "}
              <Link href="/guides/nesting-box-size-guide">
                nesting box size guide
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
              <span>04</span>&nbsp;&nbsp;Reasoning
            </p>
            <h2 id="reasoning-heading">Why one box per 3.5 hens is enough</h2>
          </div>
          <div className="body-col">
            <p>
              One box per 3.5 hens sounds stingy until you watch how
              laying actually spreads through a day. Hens do not lay to
              a timetable all at once: the laying cycle runs slightly
              longer than 24 hours, so each hen&rsquo;s laying time
              drifts later day by day, and visits are staggered across
              the whole morning. Each visit is also short — half an hour
              in the box is a long stay. A single box can therefore
              serve several hens in sequence before the morning is out,
              which is why flocks on this ratio are not queuing from
              dawn to dusk.
            </p>
            <p>
              So why not one box per 6 hens? Because of the favourite-box
              effect. Hens strongly prefer one or two boxes — the
              darkest, quietest, or simply the one the top hen uses —
              and will queue for it while identical boxes sit empty.
              Demand is never spread evenly, so the ratio has to carry
              spare capacity for the boxes the flock refuses to use. The
              roost figure follows the same honest logic. Twelve inches
              is the width of a settled hen, tail included: that is the
              space one bird physically occupies on the bar. In winter
              hens huddle together by choice and use half the bar, but
              huddling is a choice they can reverse. In summer they
              spread out, hold their wings slightly away from their
              bodies and use every inch — so summer spreading, not
              winter huddling, is the case you design for.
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
            <h2 id="mistakes-heading">Four nesting and roost mistakes</h2>
          </div>
          <div className="body-col">
            <p>
              <strong>One box per hen.</strong> It feels generous and
              achieves almost nothing: the favourite box still wins,
              the rest sit empty, and you have multiplied the bedding to
              change and the surfaces to clean. Worse, a surplus of
              cosy, undisturbed boxes can encourage hens to sleep in
              them overnight. Spend the money on roost length instead.
            </p>
            <p>
              <strong>Roosts lower than the boxes.</strong> Hens sleep
              at the highest comfortable point they can reach. If the
              boxes sit higher than the bars, the flock will roost in
              the boxes, foul the bedding overnight and lay the next
              morning&rsquo;s eggs into the mess. The{" "}
              <Link href="/guides/chicken-roost-bar-guide">
                chicken roost bar guide
              </Link>{" "}
              covers heights in detail — the short version is simply to
              set every roost clearly above box height.
            </p>
            <p>
              <strong>Forgetting the wall.</strong> Boxes are not just a
              count, they are a row: at roughly 12 inches wide each, a
              row needs about 1 ft of clear wall per box. A 4-box row
              does not fit a 3 ft wall, however neatly the arithmetic
              worked on paper. Measure the wall first, then decide
              whether the row runs straight, turns a corner, or stacks
              in two tiers.
            </p>
            <p>
              <strong>Counting unusable roost.</strong> Not every inch
              of bar you install is an inch a hen can use. Ends jammed
              hard into corners, stretches blocked by a door swing, and
              sections a hen can only reach by walking along the bar
              past six settled flockmates all count for less than they
              measure. When you check a coop, measure the clear,
              reachable bar — that is the number to compare against 12
              inches per bird.
            </p>
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} index="06" />
      <RelatedTools currentSlug={tool.slug} />
    </div>
  );
}
