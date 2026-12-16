import type { Metadata } from "next";
import Link from "next/link";
import { CirclePlus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import QuailCalc from "@/components/QuailCalc";
import { CalcBadge } from "@/components/CalcChrome";
import FaqSection from "@/components/FaqSection";
import PageHead from "@/components/PageHead";
import RelatedTools from "@/components/RelatedTools";
import { ogImage, site, toolBySlug } from "@/lib/site";
import { breadcrumbSchema, faqSchema, toolSchema, type Faq } from "@/lib/schema";
import { fmt, r1, sqm } from "@/lib/math";

const tool = toolBySlug("quail-coop-size-calculator");
const TITLE = `Quail Cage Size Calculator — How Much Space Do Quail Need?`;
const DESC =
  "Free quail cage size calculator: floor space for Coturnix quail at 1 sq ft per bird, cage sizes for your covey, and a reverse mode for the cage or coop you already own.";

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
    q: "How much space do quail need per bird?",
    a: "Adult Coturnix (Japanese) quail need about 1 square foot of floor space per bird in a cage or coop. 0.75 sq ft per bird is the tight commercial minimum, and 1.25 sq ft per bird is a comfortable, roomy allowance that reduces pecking and stress.",
  },
  {
    q: "How many quail can I keep in a 2 × 4 ft cage?",
    a: "A 2 × 4 ft cage has 8 sq ft of floor. At the standard 1 sq ft per bird that is 8 quail; at the minimum rate about 10, and at the roomy rate 6. Use the reverse mode in the calculator above for any other cage size.",
  },
  {
    q: "How tall should a quail cage or coop be?",
    a: "Either low or tall — avoid the middle. Quail flush straight upward when startled, so low cages around 12 inches (30 cm) stop them building up speed, while tall aviaries of 6 ft (1.8 m) or more let them fly up and land safely. Ceilings between about 2 and 4 ft are where head injuries happen.",
  },
  {
    q: "Do quail need an outdoor run?",
    a: "No — unlike chickens, quail do well in fully enclosed housing as long as the floor space is right and the cage has good ventilation and light. Many keepers use stacked cages, rabbit-hutch style coops or a floor aviary. If you do give them a run, its floor area counts toward their total space.",
  },
  {
    q: "Does this calculator work for bobwhite or other quail species?",
    a: "The figures are for Coturnix (Japanese) quail, the species most backyard keepers raise for eggs and meat. Bobwhite and other game species are flightier and need noticeably more space and height, so treat these numbers as a floor, not a target, for them.",
  },
  {
    q: "How many quail fit in a 3 × 2 ft hutch?",
    a: "A 3 × 2 hutch has 6 sq ft of floor: 6 quail at the standard 1 sq ft rate, about 8 at the tight minimum, and 4–5 at the roomy rate.",
  },
  {
    q: "Do quail need nesting boxes?",
    a: "No — Coturnix quail lay on the floor of the cage, usually in a sheltered corner. Give them a covered corner or dust-bath area and collect eggs from the floor daily; boxes designed for chickens go unused.",
  },
  {
    q: "Can quail live in a chicken coop with chickens?",
    a: "It is not recommended. Chickens are big enough to injure quail at a feeder scuffle, and chickens can carry diseases that hit quail much harder. House quail separately, in their own cage or hutch.",
  },
  {
    q: "How much space does a breeding group of quail need?",
    a: "The same 1 sq ft per bird. A typical breeding group is one male with 4–5 females, so a cage section of about 5–6 sq ft is the practical minimum per group, with groups kept apart so males do not fight.",
  },
];

const TABLE_BIRDS = [6, 12, 18, 24, 36, 48];

export default function QuailPage() {
  return (
    <div className="wrap">
      <JsonLd data={toolSchema(tool)} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(tool)} />

      <PageHead
        crumb="Quail Cage Size Calculator"
        title="Quail Cage Size Calculator"
        lede="Coturnix quail need about 1 sq ft of floor space per bird. Enter your covey size for the exact floor area, cage sizes that fit — or flip it around and check how many quail fit in the cage you already own."
      />

      <CalcBadge />
      <QuailCalc />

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
              The maths is one multiplication:{" "}
              <strong>birds × space per bird = floor space needed</strong>. The
              standard planning figure for adult Coturnix quail is{" "}
              <strong>1 sq ft (about 0.09 m²) per bird</strong> — the allowance
              commonly cited in university extension quail guides, including the
              poultry programmes of US land-grant universities published through
              extension.org. Commercial cage systems run tighter, around 0.75 sq
              ft per bird, which we show as the minimum; 1.25 sq ft per bird is
              the roomy option most backyard keepers are happiest with.
            </p>
            <p>
              Floor space is what matters for quail — they live on the ground and
              do not roost, so perches and vertical space do not count toward the
              total. The one exception is height for safety: keep ceilings either
              low (about 12 inches) or aviary-tall (6 ft+), as explained in the
              calculator above.
            </p>
            <div className="btn-row">
              <Link className="btn" href="/chicken-coop-size-calculator">
                Chicken coop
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
        <h2 id="table-heading">Quail cage size chart</h2>
        <p>
          Ready-made floor space for common covey sizes. Standard (1 sq ft per
          bird) is the column most keepers should plan around.
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Quail</th>
                <th>Minimum (0.75 sq ft/bird)</th>
                <th>Standard (1 sq ft/bird)</th>
                <th>Standard in m²</th>
                <th>Roomy (1.25 sq ft/bird)</th>
              </tr>
            </thead>
            <tbody>
              {TABLE_BIRDS.map((b) => (
                <tr key={b}>
                  <td>{b} quail</td>
                  <td>{fmt(r1(b * 0.75))} sq ft</td>
                  <td>{fmt(r1(b * 1))} sq ft</td>
                  <td>{fmt(r1(sqm(b)))} m²</td>
                  <td>{fmt(r1(b * 1.25))} sq ft</td>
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
              <span>03</span>&nbsp;&nbsp;Example
            </p>
            <h2 id="example-heading">
              Worked example: 24 Coturnix in a garage corner
            </h2>
          </div>
          <div className="body-col">
            <p>
              A keeper wants 24 Coturnix quail in the corner of a garage.
              At the standard rate the maths is a single multiplication:
              24 × 1 sq ft = <strong>24 sq ft of floor</strong>. Because
              quail housing stacks, that does not need a 24 sq ft
              footprint. Built as two stacked 3 × 4 ft cages — 12 sq ft
              each, holding 12 birds a tier — the whole covey stands on
              a 3 × 4 ft patch of garage floor, with each tier kept low
              at around 12 inches high so startled birds cannot hurt
              themselves on the ceiling.
            </p>
            <p>
              It is worth seeing what the other rates would mean for the
              same 24 birds. At the roomy 1.25 sq ft rate the covey
              wants <strong>30 sq ft</strong> — a 5 × 6 ft floor pen, or
              a third stacked tier. At the 0.75 sq ft commercial minimum
              the figure drops to <strong>18 sq ft</strong>, but that
              rate exists for short-cycle commercial units, and we show
              it for comparison rather than recommend it as the plan for
              birds you keep long term. If you are still deciding how
              many birds you want, work through{" "}
              <Link href="/how-many-quail-do-i-need">
                how many quail you need
              </Link>{" "}
              first, then kit the cages out following the{" "}
              <Link href="/guides/quail-cage-size-guide">
                quail cage size and setup guide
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
            <h2 id="reasoning-heading">
              Why floor area is the whole game for quail
            </h2>
          </div>
          <div className="body-col">
            <p>
              Quail are ground birds. They do not roost, they barely
              climb, and they spend their lives walking, feeding,
              dust-bathing and laying on the floor — so perches, shelves
              and height add nothing to the space they can actually use.
              That is why this calculator counts floor area and only
              floor area, where a chicken coop can trade a little floor
              for good roosting. One square foot per bird is the balance
              point keepers keep coming back to: enough room for each
              bird to hold a small territory and get out of a
              flockmate&rsquo;s way, which keeps pecking down, while
              still keeping every bird within easy reach of the feeder
              and waterer. Crowd below it and the weakest birds are
              pushed off the feed; spread far beyond the roomy rate and
              you are mostly heating and cleaning empty floor.
            </p>
            <p>
              Height matters for exactly one reason: safety. A startled
              quail flushes straight up, fast. A low ceiling of about 12
              inches stops the bird building any speed before it reaches
              the top, so the bump is harmless. A tall aviary of 6 ft or
              more works the other way — the bird flies up, levels off
              and comes down under control. The dangerous zone is the
              middle, roughly 2–4 ft: high enough for the bird to reach
              full speed, low enough that the flight ends at the ceiling
              rather than in open air. That either/or rule, not usable
              space, is the whole logic of quail cage height.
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
            <h2 id="mistakes-heading">Four quail housing mistakes</h2>
          </div>
          <div className="body-col">
            <p>
              <strong>The in-between ceiling.</strong> A cage or pen 2–4
              ft high looks airy and generous, and it is precisely where
              head injuries happen: startled quail flush upward, reach
              full speed, and meet the roof head-first. Scalped and
              broken-necked birds are the classic result. Build low at
              about 12 inches, or commit to a genuinely tall aviary —
              never the middle.
            </p>
            <p>
              <strong>Counting shelves and perches as floor space.</strong>{" "}
              A shelf, a ramp platform or a perch may look like extra
              area on a listing&rsquo;s measurements, but quail live on
              the ground and will not use it as living space. If the
              floor itself is short of 1 sq ft per bird, fittings above
              it do not make up the difference.
            </p>
            <p>
              <strong>Planning a backyard covey at the commercial
              minimum.</strong> The 0.75 sq ft rate comes from commercial
              units where birds are kept for a short production cycle
              under close management. A backyard covey kept for years
              shows the strain of that density in pecking, stress and
              dirty plumage. Plan at the standard 1 sq ft, and treat
              0.75 as a temporary squeeze, not a design.
            </p>
            <p>
              <strong>Forgetting the furniture sits on the floor.</strong>{" "}
              Everything a quail needs is floor-mounted: the feeder, the
              waterer and the dust bath all stand in the same area the
              birds walk in. In a small cage those fittings can take a
              real share of the measured floor. Lay the fittings out
              first, then check the clear floor left for the birds
              against the calculator&rsquo;s figure — that clear area,
              not the cage&rsquo;s label size, is the honest number.
            </p>
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} index="06" />
      <RelatedTools currentSlug={tool.slug} />
    </div>
  );
}
