import type { Metadata } from "next";
import Link from "next/link";
import { CirclePlus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import DuckCalc from "@/components/DuckCalc";
import { CalcBadge } from "@/components/CalcChrome";
import FaqSection from "@/components/FaqSection";
import PageHead from "@/components/PageHead";
import RelatedTools from "@/components/RelatedTools";
import { ogImage, site, toolBySlug } from "@/lib/site";
import { breadcrumbSchema, faqSchema, toolSchema, type Faq } from "@/lib/schema";
import { fmt, r1, sqm } from "@/lib/math";

const tool = toolBySlug("duck-coop-size-calculator");
const TITLE = `Duck Coop Size Calculator — How Much Space Do Ducks Need?`;
const DESC =
  "Free duck coop size calculator: coop and run space by breed size (3–5 sq ft per duck), ground nesting boxes, and duck-only rules: no roosts, splash zones.";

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
    q: "How much space do ducks need in a coop and run?",
    a: "Plan on 4 sq ft of coop floor per standard duck (3 sq ft for light breeds like Runners and Campbells, 5 sq ft for heavy breeds like Muscovy), plus 10 sq ft of run per duck as a minimum and 15 sq ft if you can manage it. Ducks are ground birds, so floor area matters more than height.",
  },
  {
    q: "How much space do ducks need per duck?",
    a: "Per duck, plan on 4 sq ft of house floor for a standard breed — 3 sq ft for light breeds like Runners and Campbells, 5 sq ft for heavy breeds like Muscovies and Pekins — plus at least 10 sq ft of run each. Because ducks live entirely at ground level and never roost, all of that floor has to be flat, usable space.",
  },
  {
    q: "How big should a duck house be for 6 ducks?",
    a: "Six standard ducks need 24 sq ft of house floor at 4 sq ft per duck, so a 4 × 6 ft house is the natural build. Pair it with about 60 sq ft of run at the 10 sq ft minimum rate, or 90 sq ft at the recommended 15 sq ft per duck.",
  },
  {
    q: "Do ducks need a run?",
    a: "Yes — the house is for sleeping, laying and shelter, and ducks expect to spend their active hours outside. Give them at least 10 sq ft of run per duck (15 sq ft is easier to keep clean) or regular free-range time. Ducks shut in the house full-time need considerably more indoor floor than the standard 4 sq ft per bird.",
  },
  {
    q: "Do ducks need roosting bars?",
    a: "No. Unlike chickens, ducks sleep on the floor on a bed of straw or shavings. Spend the coop budget on deep, dry bedding and floor space instead of perches — a low ramp is the only 'furniture' most duck houses need.",
  },
  {
    q: "Do ducks need a pond or swimming water?",
    a: "No. Ducks must have water deep enough to dunk their whole head — it keeps their eyes, bills and nostrils clean — but swimming water is enrichment, not a requirement. A sturdy bucket or small trough they cannot tip over covers the health need.",
  },
  {
    q: "How many nesting boxes do ducks need?",
    a: "About one ground-level nesting spot per 4 ducks, though many ducks ignore boxes entirely and lay in a scooped-out corner of the bedding. A quiet, dark corner with deep straw is usually all the encouragement they need.",
  },
  {
    q: "Can ducks live in a chicken coop?",
    a: "Yes, with adjustments. Ducks need extra floor space, ground-level sleeping areas, and much better ventilation because they bring in moisture and make wet messes. Many keepers house them together using the duck space figures on this page rather than the chicken ones, and keep water stations outside the sleeping area.",
  },
  {
    q: "Why does a duck coop need more ventilation than a chicken coop?",
    a: "Ducks breathe out a lot of moisture and splash water everywhere, so a duck house gets damp fast. Damp bedding grows mould and ammonia, which damages ducks' lungs. Generous high vents that don't blow directly on the birds keep the house dry without chilling them.",
  },
  {
    q: "How big should a duck house be for 4 ducks?",
    a: "Four standard ducks need 4 × 4 = 16 sq ft of floor, so a 4 × 4 ft house is the tidy build; light breeds manage on 12 sq ft at 3 sq ft each. Add one ground-level nesting spot (1 per 4 ducks), and pair the house with 40 sq ft of run at the minimum rate or 60 sq ft at the recommended 15 sq ft per duck.",
  },
  {
    q: "How much space do 10 heavy ducks need?",
    a: "Heavy breeds such as Muscovies and Pekins take 5 sq ft each, so 10 ducks need 50 sq ft of house floor — a 5 × 10 ft building, about 4.6 m². The run is 100 sq ft at the minimum rate or 150 sq ft at the recommended rate, and nesting works out at 3 ground-level spots, since 10 ÷ 4 rounds up to 3.",
  },
  {
    q: "How many ducks can I keep in a 24 sq ft house?",
    a: "By breed size. At 4 sq ft each, 24 sq ft houses 6 standard ducks; light breeds at 3 sq ft each stretch the same house to 8 ducks, and heavy breeds at 5 sq ft each bring it down to 4. The run still needs its own 10–15 sq ft per duck on top — the house figure alone is not the whole space budget.",
  },
  {
    q: "How much space do 2 ducks need?",
    a: "Ducks should never be kept singly, so 2 is the practical minimum flock. Two standard ducks need 8 sq ft of house floor at 4 sq ft each — a 2 × 4 ft house — plus 20 sq ft of run at the minimum rate or 30 sq ft at the recommended rate, and one ground-level nesting spot between them. Small flock, same rules: floor space, dry bedding, no roosts.",
  },
];

const TABLE_DUCKS = [2, 4, 6, 8, 10, 12, 20, 30];

export default function DuckPage() {
  return (
    <div className="wrap">
      <JsonLd data={toolSchema(tool)} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(tool)} />

      <PageHead
        crumb="Duck Coop Size Calculator"
        title="Duck Coop Size Calculator"
        lede="Ducks need more floor than chickens and none of the perches. Enter your flock size and breed type for coop space, run space and nesting spots — plus the duck-specific details that chicken calculators miss."
      />

      <CalcBadge />
      <DuckCalc />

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
              The calculation is <strong>ducks × space per duck</strong>, using the
              allowances commonly given in waterfowl-keeping guides and extension
              poultry publications: <strong>3 sq ft per light breed, 4 sq ft per
              standard breed and 5 sq ft per heavy breed</strong> of coop floor,
              with <strong>10 sq ft of run per duck minimum</strong> and 15 sq ft
              recommended. Nesting works out at one ground-level box or corner per
              4 ducks. The{" "}
              <Link href="/guides/duck-house-size-guide">
                duck house size guide
              </Link>{" "}
              breaks the floor figures down by flock size, and the{" "}
              <Link href="/guides/duck-run-size-guide">duck run size guide</Link>{" "}
              does the same for the run.
            </p>
            <p>
              Two duck facts shape these numbers. First, ducks live entirely at
              ground level — they do not roost or use raised nest boxes — so every
              square foot must be usable floor. Second, ducks are wet: they splash
              drinking water and produce wetter droppings than chickens, so the
              coop needs the space (and ventilation) to keep bedding dry. If ducks
              will share housing with chickens, use these duck figures for the
              shared floor — and compare with the{" "}
              <Link href="/chicken-coop-size-calculator">
                chicken coop size calculator
              </Link>{" "}
              for the chicken side of the flock.
            </p>
            <div className="btn-row">
              <Link className="btn" href="/quail-coop-size-calculator">
                Quail cage
              </Link>
              <Link className="btn" href="/chicken-coop-size-calculator">
                Chicken coop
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
        <h2 id="table-heading">Duck coop size chart (standard breeds)</h2>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Ducks</th>
                <th>Coop (4 sq ft/duck)</th>
                <th>Coop in m²</th>
                <th>Run minimum (10 sq ft)</th>
                <th>Run recommended (15 sq ft)</th>
                <th>Nesting boxes</th>
              </tr>
            </thead>
            <tbody>
              {TABLE_DUCKS.map((d) => (
                <tr key={d}>
                  <td>{d} ducks</td>
                  <td>{fmt(d * 4)} sq ft</td>
                  <td>{fmt(r1(sqm(d * 4)))} m²</td>
                  <td>{fmt(d * 10)} sq ft</td>
                  <td>{fmt(d * 15)} sq ft</td>
                  <td>{Math.max(1, Math.ceil(d / 4))}</td>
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
              Worked example: 8 standard ducks and a 4 × 8 ft shed
            </h2>
          </div>
          <div className="body-col">
            <p>
              A keeper with 8 standard ducks — Khaki Campbells and Welsh
              Harlequins — has a 4 × 8 ft shed to convert. Coop maths
              first: standard ducks need 4 sq ft each, so 8 × 4 ={" "}
              <strong>32 sq ft</strong>, and the shed floor is exactly
              4 × 8 = 32 sq ft (about 3 m²). It fits, with no room to
              spare. Nesting: 8 ÷ 4 = <strong>2 ground-level boxes</strong>{" "}
              or straw corners along one wall — the ducks will pick a
              favourite and queue for it anyway. No roost bars go in at
              all, because ducks sleep on the floor, so the whole budget
              goes on deep bedding instead.
            </p>
            <p>
              The run decides whether the setup actually works. At the
              10 sq ft minimum, 8 ducks need 80 sq ft (about 7.4 m²); at
              the recommended 15 sq ft, <strong>120 sq ft</strong> — a
              10 × 12 ft pen (about 3 × 3.7 metres). Choose the larger
              figure if the run sits on grass, because eight ducks will
              strip and puddle 80 sq ft in weeks. And check the breed
              assumption before building: swap those ducks for heavy
              Pekins at 5 sq ft each and the same flock needs 40 sq ft —
              the shed no longer fits. The{" "}
              <Link href="/guides/duck-house-size-guide">
                duck house size guide
              </Link>{" "}
              works through other flock sizes in the same way.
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
              Why duck space is measured in floor, not height
            </h2>
          </div>
          <div className="body-col">
            <p>
              Every duck figure on this page is a floor figure because a
              duck&rsquo;s whole life happens at ground level. Chickens
              escape crowding by going up — onto roosts and raised boxes
              — so a chicken coop earns some of its capacity vertically.
              Ducks never roost, sleep flat on the bedding and lay at
              ground level, so a tall duck house with a small floor is
              still a small duck house. The 3, 4 and 5 sq ft steps simply
              track body size: a light Runner stands upright and slim,
              while a heavy Muscovy or Pekin occupies noticeably more
              floor.
            </p>
            <p>
              The run figures carry a second, wetter logic. Ducks dabble,
              splash and drill the ground with their bills, and their
              droppings are wet, so a run wears out from the surface
              down. Ten sq ft per duck is the floor below which the
              ground cannot recover; 15 sq ft spreads the wear, the mud
              and the manure load by half as much again, which is why it
              is the recommended figure. The same
              wetness is why the coop allowance should not be shaved:
              crowded ducks on damp bedding is where respiratory trouble
              starts. The{" "}
              <Link href="/guides/duck-run-size-guide">
                duck run size guide
              </Link>{" "}
              covers surfaces and drainage in detail.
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
            <h2 id="mistakes-heading">Four duck coop mistakes</h2>
          </div>
          <div className="body-col">
            <p>
              <strong>Copying chicken dimensions.</strong> A standard
              chicken is planned at 3.5 sq ft of coop with a roost to
              sleep on; a standard duck needs 4 sq ft and uses every inch
              of it as floor. House 8 ducks to chicken figures and they
              are short of sleeping space from the first night, however
              tall the building is. If the two species share a house,
              size the chicken side with the{" "}
              <Link href="/chicken-coop-size-calculator">
                chicken coop size calculator
              </Link>{" "}
              — then build to whichever total is bigger.
            </p>
            <p>
              <strong>Fitting perches and raised nest boxes.</strong>{" "}
              Ducks never roost, and a duck will not climb to a raised
              box to lay. Perches in a duck house are unused furniture
              taking up floor you have already paid for, and raised boxes
              are simply ignored in favour of a corner of bedding. Keep
              nesting at ground level — one spot per 4 ducks — and spend
              the effort on dry straw instead.
            </p>
            <p>
              <strong>Keeping drinking water inside the house.</strong>{" "}
              Ducks dunk their whole heads enthusiastically, flinging
              water across the bedding at every drink. A drinker inside turns the sleeping area into
              a swamp within days, and damp bedding means ammonia and
              mould at duck head height. Put water stations in the run,
              ideally on mesh or gravel, and let the house stay a dry
              sleeping space.
            </p>
            <p>
              <strong>Building the run at the bare minimum on grass.</strong>{" "}
              Ten sq ft per duck is a survival minimum, not a surface
              that stays grass. Eight ducks on 80 sq ft will produce bare
              mud in one wet month; the same flock on the recommended
              120 sq ft keeps some cover and drains better. If the plot
              only allows the minimum, plan a surface you can cope with
              — woodchip you can top up beats lawn you cannot.
            </p>
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} index="06" />
      <RelatedTools currentSlug={tool.slug} />
    </div>
  );
}
