import type { Metadata } from "next";
import Link from "next/link";
import { CirclePlus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import FaqSection from "@/components/FaqSection";
import PageHead from "@/components/PageHead";
import { GuideCalcCards, GuideSection } from "@/components/Guide";
import { ogImage, site } from "@/lib/site";
import { faqSchema, type Faq } from "@/lib/schema";

const PATH = "/guides/nesting-box-size-guide";
const TITLE = "Nesting Box Dimensions & Size: Standard Sizes by Breed";
const DESC =
  "Standard nesting box dimensions, sorted: the 12-inch cube for standard hens, bigger boxes for large breeds, smaller for bantams, one box per 3–4 hens, and why boxes sit lower than the roosts.";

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
    q: "How many hens per nesting box?",
    a: "One box per 3–4 hens is the standard allowance, with a minimum of one box even for a tiny flock. Hens share happily and lay mostly in the morning, so 12 hens need 4 boxes — adding more mostly gives you more empty boxes while the flock queues for a favourite.",
  },
  {
    q: "What is the standard nesting box size?",
    a: "The standard nesting box size for chickens is 12 × 12 × 12 inches — a 30 cm cube (about 30 × 30 × 30 cm). That one size suits most laying breeds; large breeds need a box about 14 inches wide, and bantams are comfortable in a 10–11 inch box.",
  },
  {
    q: "What size nesting box do large breeds need?",
    a: "Large and heavy breeds — Orpingtons, Brahmas, Jersey Giants — need a nesting box about 14 inches wide × 14 inches high × 12 inches deep (roughly 35 × 35 × 30 cm), a couple of inches up on the standard 12-inch cube, so a big hen can turn around without raking the eggs under her.",
  },
  {
    q: "How big should a nesting box be?",
    a: "About 12 × 12 × 12 inches (30 cm cube) suits most standard breeds; go a couple of inches larger for heavy breeds like Orpingtons. Bigger is not better — an oversized box invites two hens to squeeze in together, which is how eggs get broken.",
  },
  {
    q: "How high should nesting boxes be?",
    a: "Low enough for hens to hop in easily and for you to reach in — and, critically, with their top edge below the roost bars. Chickens sleep at the highest comfortable point, so if the boxes are higher than the roosts, hens will sleep in the boxes and dirty them overnight.",
  },
  {
    q: "Why are my hens laying on the floor instead of in the boxes?",
    a: "Usually access or appeal: too few boxes for the flock at peak morning time, boxes that sit higher than the roosts (so they read as sleeping spots), or boxes in a bright, busy spot hens do not trust. Check the count first — one per 3–4 hens — then the height, then the location.",
  },
  {
    q: "Why do all my hens use one nesting box?",
    a: "Because they can, and because they agree on which box is best. It is normal flock behaviour, not a problem to solve: the calculated number of boxes already assumes sharing and favourites. Just collect from the favourite more often so eggs do not pile up and crack.",
  },
  {
    q: "How many nesting boxes do 8 hens need?",
    a: "Three — 8 ÷ 3.5 = 2.3, rounded up. The row takes about 3 ft of wall, and 8 hens need about 8 ft of roost to go with it.",
  },
  {
    q: "Can nesting boxes sit outside the coop?",
    a: "Yes — external boxes hung on the coop wall, with a hinged lid for collecting eggs from outside, are a classic design. They add no floor space inside (a plus), the laying part still sits inside at box height below the roosts, and the lid must be weatherproof and predator-proof.",
  },
  {
    q: "What bedding is best in nesting boxes?",
    a: "A deep layer of wood shavings or chopped straw — deep enough for the hen to shape a cup that cradles the eggs. Replace it as soon as it gets soiled or flattened; eggs laid on bare wood or a thin, slippery layer are the ones that crack.",
  },
  {
    q: "Do bantams need smaller nesting boxes?",
    a: "They fit a smaller box — about 10–11 inches — but they do not need one: a bantam in a standard 12-inch box lays perfectly well. The reverse is not true, so mixed flocks should use the standard size.",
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
        crumb="Nesting Box Guide"
        title="Nesting Box Dimensions & Size: Standard Sizes by Breed"
        lede="The standard nesting box dimensions are a 12 × 12 × 12 inch cube per box, one box per 3–4 hens, and boxes mounted lower than the roosts — here is the full size chart by breed, and why those numbers work."
      />

      <section className="section-block" aria-labelledby="g7-size-heading">
        <p className="kicker" aria-hidden="true">
          <CirclePlus size={16} />
          <span>01</span>&nbsp;&nbsp;Box size
        </p>
        <h2 id="g7-size-heading">How big should a nesting box be?</h2>
        <p>
          Nesting boxes look like the simplest part of a coop — a few wooden
          cubes in a row. Then the eggs start appearing on the floor, two hens
          squeeze into one box and crack the day&rsquo;s lay, and somebody
          sleeps in a box all night and fouls it. Almost every nesting problem
          traces back to three numbers: the size of each box, how many boxes
          the flock gets, and how high they sit.
        </p>
        <p>
          About <strong>12 × 12 × 12 inches (a 30 cm cube)</strong> suits most
          standard breeds. The box has one job: give one hen a snug, dim,
          private-feeling space to settle in, lay, and leave. Snug is the
          operative word. Heavy breeds like Orpingtons can go a couple of
          inches larger so a big hen can turn around without raking the eggs
          under her; bantams are fine in the standard box — a small hen in a
          standard box works, which is more than can be said for the reverse.
        </p>
        <p>
          Bigger is not better. An oversized box invites two hens to squeeze in
          together, and two hens in one box is how eggs get broken — feet
          shuffle, shells knock, and the hen that arrived second tries to
          settle on top of eggs that are already there. Depth matters too: the
          hen and her eggs should sit below the front lip so eggs cannot roll
          out, and a generous layer of shavings or straw makes the cup shape
          hens want to lay in.
        </p>
      </section>

      <GuideSection
        num="02"
        label="Dimensions chart"
        title="Nesting box dimensions by breed size"
        id="g7-dimensions-heading"
      >
        <p>
          One chart covers almost every flock. These are inside dimensions —
          width × height × depth — for a single box:
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Bird size</th>
                <th>Box dimensions (inches)</th>
                <th>In centimetres</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Bantams</td>
                <td>about 10–11 in cube</td>
                <td>about 25–28 cm cube</td>
              </tr>
              <tr>
                <td>Standard layers (Leghorn, Rhode Island Red, hybrid layers)</td>
                <td>12 × 12 × 12 in</td>
                <td>30 × 30 × 30 cm</td>
              </tr>
              <tr>
                <td>Large &amp; heavy breeds (Orpington, Brahma, Jersey Giant)</td>
                <td>about 14 × 14 × 12 in</td>
                <td>about 35 × 35 × 30 cm</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Two details finish the box: a front lip about{" "}
          <strong>3–4 inches high</strong> keeps bedding and eggs from being
          scratched out onto the floor, and the hen should sit{" "}
          <em>below</em> that lip once she settles, so eggs cannot roll out
          when she leaves. If you are buying ready-made boxes, the standard
          12-inch size is the one sold for chickens — boxes marketed much
          larger are usually divided into two standard boxes for exactly this
          reason.
        </p>
      </GuideSection>

      <GuideSection
        num="03"
        label="Box count"
        title="How many boxes does a flock need?"
        id="g7-count-heading"
      >
        <p>
          The standard allowance is{" "}
          <strong>one box per 3–4 hens</strong> — the calculators work it as{" "}
          <strong>hens ÷ 3.5, rounded up, with a minimum of one</strong>:
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Hens</th>
                <th>Nesting boxes</th>
                <th>Wall space for the row</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>4</td>
                <td>2</td>
                <td>about 2 ft</td>
              </tr>
              <tr>
                <td>6</td>
                <td>2</td>
                <td>about 2 ft</td>
              </tr>
              <tr>
                <td>8</td>
                <td>3</td>
                <td>about 3 ft</td>
              </tr>
              <tr>
                <td>10</td>
                <td>3</td>
                <td>about 3 ft</td>
              </tr>
              <tr>
                <td>12</td>
                <td>4</td>
                <td>about 4 ft</td>
              </tr>
              <tr>
                <td>16</td>
                <td>5</td>
                <td>about 5 ft</td>
              </tr>
              <tr>
                <td>20</td>
                <td>6</td>
                <td>about 6 ft</td>
              </tr>
              <tr>
                <td>24</td>
                <td>7</td>
                <td>about 7 ft</td>
              </tr>
              <tr>
                <td>30</td>
                <td>9</td>
                <td>about 9 ft</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          The wall-space column is the one builders forget: each box is roughly
          12 inches wide, so a row takes about a foot of wall per box. Why so
          few boxes at all? Hens share happily and lay mostly in the morning,
          so the boxes are never all demanded at once for long — and every
          flock picks a favourite anyway. Providing one box per hen does not
          give you more eggs; it gives you more empty boxes to clean while
          everyone queues for the favourite.
        </p>
      </GuideSection>

      <GuideSection
        num="04"
        label="Box height"
        title="Nesting box height: lower than the roosts, always"
        id="g7-height-heading"
      >
        <p>
          The height question has one rule that outranks every measurement:{" "}
          <strong>roosts must be higher than the nesting boxes.</strong>
        </p>
        <p>
          Chickens instinctively sleep at the highest comfortable point in the
          coop. If the boxes are the highest inviting spot — or simply higher
          than the roost bars — hens will sleep in the boxes instead. A hen
          that sleeps in a box spends the night fouling it, and you spend the
          morning cleaning droppings off bedding and, too often, off eggs. Put
          the roosts above box height and both problems disappear.
        </p>
        <p>
          Within that rule, keep boxes at a height hens can hop into
          comfortably and you can reach into without a ladder — low on the
          wall, with the row&rsquo;s top edge comfortably below the lowest
          roost bar. If your layout forces a choice between a high box row and
          a low roost, raise the roost, not the boxes. A small landing step or
          perch rail in front of the boxes keeps entries calm and eggs
          unbroken.
        </p>
      </GuideSection>

      <GuideSection
        num="05"
        label="Worked example"
        title="Worked example: fitting out a coop for 12 hens"
        id="g7-example-heading"
      >
        <p>Twelve standard hens is a common second-year flock:</p>
        <ul className="tight">
          <li>
            <strong>Boxes:</strong> 12 ÷ 3.5, rounded up ={" "}
            <strong>4 nesting boxes</strong>,
            each about 12 × 12 × 12 inches
          </li>
          <li>
            <strong>Wall:</strong> about <strong>4 ft</strong> of clear wall for
            the row
          </li>
          <li>
            <strong>Height:</strong> row mounted low, its top edge below the
            roost bars
          </li>
          <li>
            <strong>Roost to match:</strong> 12 × 1 ft ={" "}
            <strong>12 ft of roost</strong> (about 3.7 m), usually
            built as two 6 ft bars or one long bar with a mid support
          </li>
        </ul>
        <p>
          That last line catches people out: a coop can have generous floor
          area and still fail at night if the roost wall is short. If your plan
          gives you only 8 ft of roost wall, the maths is telling you the coop
          honestly fits about 8 hens at roosting time, whatever the floor
          says. Run both numbers in the{" "}
          <Link href="/nesting-box-calculator">
            Nesting Box &amp; Roost Calculator
          </Link>{" "}
          before you build — and give the flock its floor space too: 3.5 sq ft
          of coop floor per standard hen is the figure the{" "}
          <Link href="/chicken-coop-size-calculator">
            Chicken Coop Size Calculator
          </Link>{" "}
          plans around.
        </p>
      </GuideSection>

      <GuideSection
        num="06"
        label="Mistakes"
        title="Common nesting box mistakes"
        id="g7-mistakes-heading"
      >
        <p>
          <strong>One box per hen.</strong> It feels generous and achieves
          nothing except cleaning. One per 3–4 hens matches how hens actually
          behave — sharing, queueing, and all wanting the same favourite.
        </p>
        <p>
          <strong>Oversized boxes.</strong> A box built for two fits two, and
          two hens in a box break eggs. Keep the 12-inch cube for standard
          breeds and add only a couple of inches for genuinely heavy hens.
        </p>
        <p>
          <strong>Boxes higher than the roosts.</strong> The fastest route to
          hens sleeping — and fouling — in the boxes overnight. Roosts above
          box height, every time.
        </p>
        <p>
          <strong>Too few boxes for the flock.</strong> Below one per 3–4 hens,
          peak morning demand turns into disputes, stressed hens and eggs laid
          on the floor, where they get dirty and cracked. Floor eggs are
          usually a box-count or box-access problem, not a hen problem.
        </p>
        <p>
          <strong>Boxes in the busiest, brightest spot.</strong> Hens choose
          the box that feels safest and dimmest. A row in the quiet part of the
          coop gets used; a row in the thoroughfare gets ignored while everyone
          lays behind the feeder instead.
        </p>
      </GuideSection>

      <GuideSection
        num="07"
        label="Reasoning"
        title="Why hens share: the laying rhythm behind the ratio"
        id="g7-reasoning-heading"
      >
        <p>
          One box per 3.5 hens sounds like a guess until you watch the
          laying rhythm it is built on. A hen occupies a box for roughly
          25–30 minutes per egg — she settles, arranges the bedding, lays,
          and often sits a few minutes more before leaving. Half an hour is
          the unit of demand; everything else follows from how those half
          hours are spread through the day.
        </p>
        <p>
          Laying concentrates in the morning, but it staggers naturally,
          because each hen&rsquo;s cycle runs slightly longer than 24 hours.
          A hen who lays at 8 a.m. today lays a little later tomorrow, and
          later still the day after, until she skips a day and resets. Across
          a flock, that drift spreads the laying across the whole morning
          rather than peaking at one moment — the boxes are a rota, not a
          rush hour.
        </p>
        <p>
          Run the arithmetic on a typical flock. Twelve hens lay about 10
          eggs on an ordinary day: roughly 5 box-hours of demand, spread
          over a 4–5 hour laying morning. Four boxes offer 16–20 box-hours
          in that window, so the row carries the morning with comfortable
          headroom — a hen who finds her first choice occupied can wait a
          few minutes or take the next box, and neither happens often enough
          to matter.
        </p>
        <p>
          Two effects eat into that headroom, and the ratio quietly allows
          for both. The favourite-box effect concentrates demand: if half
          the flock insists on one box, that box alone must absorb hours of
          queueing, which is why the ratio is one per 3.5 and not one per 6 —
          the spare boxes exist for the hens the favourite turns away. And a
          broody hen takes a box out of service entirely, for weeks at a
          time, sitting through everyone else&rsquo;s laying morning. The
          round-up in hens ÷ 3.5 covers her absence without anyone planning
          for it. Share the rhythm, and the ratio stops looking mean — it is
          simply the flock&rsquo;s own timetable, counted honestly. The{" "}
          <Link href="/guides/chicken-roost-bar-guide">
            roost bar guide
          </Link>{" "}
          applies the same kind of reasoning to the night shift.
        </p>
      </GuideSection>

      <FaqSection faqs={faqs} index="08" />

      <GuideSection
        num="09"
        label="Bottom line"
        title="The bottom line"
        id="g7-bottom-line-heading"
      >
        <p>
          Three numbers fit out any coop: boxes at one per 3–4 hens, each box
          about a 12-inch cube (a couple of inches more for heavy breeds), and
          the row sitting lower than the roosts with about a foot of wall per
          box. Get those right and the morning argument disappears. Get your
          flock&rsquo;s exact box count and roost length together from the{" "}
          <Link href="/nesting-box-calculator">
            Nesting Box &amp; Roost Calculator
          </Link>
          .
        </p>
      </GuideSection>

      <GuideCalcCards
        num="10"
        slugs={["nesting-box-calculator", "chicken-coop-size-calculator"]}
      />
    </div>
  );
}
