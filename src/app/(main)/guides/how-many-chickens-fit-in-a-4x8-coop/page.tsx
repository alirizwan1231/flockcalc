import type { Metadata } from "next";
import Link from "next/link";
import { CirclePlus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import FaqSection from "@/components/FaqSection";
import PageHead from "@/components/PageHead";
import { GuideCalcCards, GuideSection } from "@/components/Guide";
import { ogImage, site } from "@/lib/site";
import { faqSchema, type Faq } from "@/lib/schema";

const PATH = "/guides/how-many-chickens-fit-in-a-4x8-coop";
const TITLE = "How Many Chickens Fit in a Coop? 4×4 to 8×8, Counted Honestly";
const DESC =
  "How many hens fit in a 4×4, 4×6, 4×8, 6×8 or 8×8 coop — honest counts at 4 sq ft per standard hen, plus bantam counts, run, roost and nesting boxes for each.";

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
    q: "How many chickens can live in a 4×8 coop?",
    a: "Eight standard hens at the comfortable planning rate of 4 sq ft of coop floor per bird (32 sq ft ÷ 4 = 8). At 3.5 sq ft per bird the maths gives 9, which is the tightest sensible number. Sellers who advertise 16–20 hens for this footprint are using factory-farm minimums, not backyard figures.",
  },
  {
    q: "Does a 4×8 coop include the run?",
    a: "No. The 4 × 8 ft figure is the house only. Eight hens also need about 80 sq ft of run — a separate 8 × 10 ft area, for example. If a kit advertises a 4 × 8 footprint with a small run underneath or attached, the honest hen count follows the usable coop floor, and the run almost always needs extending.",
  },
  {
    q: "How many nesting boxes and how much roost for 8 hens?",
    a: "Plan on 2–3 nesting boxes (one per 3–4 hens) and about 8 ft of roost bar (about 1 ft per bird). The roost usually works best as one 8 ft bar or two 4 ft bars at the same height.",
  },
  {
    q: "How many bantams fit in a 4×8 coop?",
    a: "At 2–3 sq ft of coop floor per bantam, a 32 sq ft coop fits roughly 10–16 bantams. Count any mixed flock at the rate for the largest birds in it.",
  },
  {
    q: "Can I keep 10 chickens in a 4×8 coop?",
    a: "No, not honestly. Ten standard hens need 35–40 sq ft of coop floor at 3.5–4 sq ft each, and a 4 × 8 gives 32 sq ft — 3.2 sq ft per bird, below the sensible range. Ten birds will fit on the roost, but litter, pecking and damp become daily battles. Either stop at 8–9 hens or step up to a 6 × 8 coop, which holds 12.",
  },
  {
    q: "How much feed do 8 hens in a 4×8 coop eat?",
    a: "Eight hens eat about 2 lb of layer feed a day — 8 × 0.25 lb — which comes to roughly 60 lb a month, or a little over one 50 lb bag plus a part bag. Budget for slightly more in winter, when cold weather lifts appetites and there is less to forage, and store the spare bag sealed against damp and rodents.",
  },
  {
    q: "Is a 4×8 coop big enough for hens in winter?",
    a: "Yes, if the count stays at 8. Winter is exactly when the comfortable rate earns its keep: on wet or frozen days the flock may stay inside for hours, and 4 sq ft per bird gives hens room to feed, scratch and avoid each other under cover. At 9 the coop still works, but litter management gets noticeably harder through a long wet spell.",
  },
  {
    q: "Can I mix bantams and standard hens in a 4×8 coop?",
    a: "Yes, but count every bird at the standard rate. In a mixed flock the standards set the space need, so a 4 × 8 still tops out at 8–9 birds in total, however small the bantams are. The bantams benefit from the extra headroom, but they do not create extra capacity — the floor, roost and run sums all stay at the rate for the largest birds.",
  },
  {
    q: "How many chickens can you put in a 4×4 coop?",
    a: "Four standard hens, at 4 sq ft of coop floor per bird, with a run for them to spend their days in. At the tightest comfortable rate (3.5 sq ft) it is still four — the fifth hen drops the rate to 3.2 sq ft per bird, below the comfortable range. As a bantam coop it holds about 8 at 2 sq ft each.",
  },
  {
    q: "Why do prefab coops claim to hold so many more chickens?",
    a: "Because the claim is calculated at 2 sq ft per bird or less — commercial battery-cage style allowances, sometimes counting the run or the nest boxes as floor. At keeping standards (3.5–4 sq ft per bird indoors) a 4×4 holds 4 hens and a 4×8 holds 8. Always divide the internal floor area by 4 and ignore the number on the box.",
  },
  {
    q: "How many chickens can live in a 4×6 coop?",
    a: "Six standard hens. A 4 × 6 ft coop has 24 sq ft of floor, and at the comfortable planning rate of 4 sq ft per bird that is exactly 6 hens. Squeezing in a seventh drops the rate below 3.5 sq ft per bird, which is where crowding problems start. Bantams: about 12 at 2 sq ft each.",
  },
  {
    q: "How many chickens can live in a 6×8 coop?",
    a: "Twelve standard hens at the comfortable planning rate of 4 sq ft of coop floor per bird (48 sq ft ÷ 4 = 12). At 3.5 sq ft per bird the maths gives 13, which is the tightest sensible number. Claims of 20+ hens for this footprint use commercial stocking densities, not backyard figures. Bantams: about 24 at 2 sq ft each.",
  },
  {
    q: "How many chickens can you put in an 8×8 coop?",
    a: "Sixteen standard hens, at 4 sq ft of coop floor per bird with a run to spend their days in. At the tightest comfortable rate (3.5 sq ft) the same floor stretches to 18 hens, and as a bantam coop it holds about 32 at 2 sq ft each. Twenty hens in an 8×8 is 3.2 sq ft per bird — below the sensible range.",
  },
  {
    q: "Can I keep a rooster with the hens?",
    a: "Yes, as long as you count him. A rooster takes the same floor, roost and run space as a hen, so in a 6×8 coop a rooster plus 11 hens is a 12-bird flock, and in an 8×8 a rooster plus 15 hens is 16 birds. Adding him on top of a full hen count drops the rate below the comfortable range.",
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
        crumb="Coop Capacity Guide"
        title="How Many Chickens Fit in a Coop?"
        lede="Every common coop footprint counted the honest way — 4×4 to 8×8, standard hens and bantams — starting with the 4 × 8 sellers exaggerate about most."
      />

      <section className="section-block" aria-labelledby="g11-answer-heading">
        <p className="kicker" aria-hidden="true">
          <CirclePlus size={16} />
          <span>01</span>&nbsp;&nbsp;The answer
        </p>
        <h2 id="g11-answer-heading">The short answer: 8 hens, honestly counted</h2>
        <p>
          A 4 × 8 ft coop has 32 sq ft of floor. Standard hens need 3.5–4 sq ft
          of coop floor each, so the division is simple: at the comfortable
          rate of 4 sq ft per bird, 32 sq ft houses <strong>8 hens</strong>. At
          3.5 sq ft per bird it stretches to <strong>9</strong> — workable, but
          the tightest number worth planning around.
        </p>
        <p>
          That is the whole answer for the house itself. Here is the full
          setup those hens need, because the coop is only one line of it:
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Item</th>
                <th>For a 4 × 8 ft coop</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Coop floor area</td>
                <td>32 sq ft</td>
              </tr>
              <tr>
                <td>Standard hens at 4 sq ft each</td>
                <td>8 hens</td>
              </tr>
              <tr>
                <td>Standard hens at 3.5 sq ft each</td>
                <td>9 hens</td>
              </tr>
              <tr>
                <td>Run space needed on top</td>
                <td>~80 sq ft (e.g. 8 × 10 ft)</td>
              </tr>
              <tr>
                <td>Roost bar</td>
                <td>~8 ft in total</td>
              </tr>
              <tr>
                <td>Nesting boxes</td>
                <td>2–3</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="table-note">
          Run space is calculated at 10 sq ft per standard hen, roost at about
          1 ft per bird, and nesting boxes at one per 3–4 hens — the same
          planning figures the FlockCalc calculators use throughout.
        </p>
        <p>
          The same honest division for every common footprint — each size
          also has its own section further down this page:
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Coop</th>
                <th>Floor</th>
                <th>Standard hens</th>
                <th>Tightest sensible</th>
                <th>Bantams</th>
                <th>Run needed</th>
                <th>Roost</th>
                <th>Boxes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>4 × 4 ft</td>
                <td>16 sq ft</td>
                <td>4</td>
                <td>4</td>
                <td>8</td>
                <td>40 sq ft</td>
                <td>~4 ft</td>
                <td>2</td>
              </tr>
              <tr>
                <td>4 × 6 ft</td>
                <td>24 sq ft</td>
                <td>6</td>
                <td>6</td>
                <td>12</td>
                <td>60 sq ft</td>
                <td>~6 ft</td>
                <td>2</td>
              </tr>
              <tr>
                <td>4 × 8 ft</td>
                <td>32 sq ft</td>
                <td>8</td>
                <td>9</td>
                <td>16</td>
                <td>80 sq ft</td>
                <td>~8 ft</td>
                <td>2–3</td>
              </tr>
              <tr>
                <td>6 × 8 ft</td>
                <td>48 sq ft</td>
                <td>12</td>
                <td>13</td>
                <td>24</td>
                <td>120 sq ft</td>
                <td>~12 ft</td>
                <td>4</td>
              </tr>
              <tr>
                <td>8 × 8 ft</td>
                <td>64 sq ft</td>
                <td>16</td>
                <td>18</td>
                <td>32</td>
                <td>160 sq ft</td>
                <td>~16 ft</td>
                <td>5</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="table-note">
          Standard hens at the comfortable 4 sq ft of coop floor each (the
          tightest sensible column uses 3.5 sq ft), bantams at 2 sq ft each,
          run at 10 sq ft per standard hen. Run, roost and boxes are sized
          for the comfortable standard-hen count.
        </p>
      </section>

      <GuideSection
        num="02"
        label="Coop vs setup"
        title="The coop number is not the whole setup"
        id="g11-setup-heading"
      >
        <p>
          The mistake hidden in most &ldquo;holds 8 hens&rdquo; claims is not
          the arithmetic — it is what the number quietly excludes. The 4 × 8
          figure covers the house: sleeping and laying space. Your hens will
          spend most of their waking day outside it, and that outdoor space is
          a separate 10 sq ft per bird. Eight hens means roughly 80 sq ft of
          run, before you count a feeder station, a dust bath corner or room
          for you to walk in and clean.
        </p>
        <p>
          So judge any 4 × 8 setup as two questions, not one. Does the house
          floor give each bird its 3.5–4 sq ft? And does the run give each bird
          its 10 sq ft? A coop that passes the first test and fails the second
          is still an overcrowded setup — the crowding just happens outdoors.
          The{" "}
          <Link href="/chicken-run-size-calculator">
            Chicken Run Size Calculator
          </Link>{" "}
          turns your hen count into run dimensions and fencing length so both
          halves of the setup get sized together.
        </p>
      </GuideSection>

      <GuideSection
        num="03"
        label="Seller claims"
        title="Why the box says 16–20 hens (and why to ignore it)"
        id="g11-claims-heading"
      >
        <p>
          Flat-pack 4 × 8 coops are routinely advertised for 16–20 standard
          hens. That claim only works at around 1.6–2 sq ft per bird — figures
          borrowed from commercial housing, where birds are managed on a
          schedule no backyard flock follows. In a family coop, that density
          shows up as wet litter you cannot keep ahead of, feather-pecking, and
          hens with nowhere to get out of each other&rsquo;s way on the days
          they have to stay in.
        </p>
        <p>
          The check takes ten seconds: length × width for the floor area, then
          divide by 4 for the comfortable hen count or 3.5 for the tightest
          sensible one. Ignore floor area taken up by a nest box block sitting
          on the floor or a ramp landing inside — the birds cannot use that
          space, so it does not count towards their 32 sq ft. Our{" "}
          <Link href="/guides/how-much-space-do-chickens-really-need">
            guide to how much space chickens really need
          </Link>{" "}
          walks through the same check for every common footprint.
        </p>
      </GuideSection>

      <GuideSection
        num="04"
        label="Fittings"
        title="Fitting the roost and boxes into 32 sq ft"
        id="g11-fittings-heading"
      >
        <p>
          Eight hens need about 8 ft of roost bar — one 8 ft run along the
          long wall, or two 4 ft bars at the same height. Roosts should sit
          higher than the nesting boxes, or the hens will sleep in the boxes
          and dirty them overnight. Two or three nesting boxes cover 8 hens
          comfortably; hens share boxes and usually pick a favourite, so more
          boxes mostly means more cleaning.
        </p>
        <p>
          Wall-mount the boxes if you can. Every fitting that sits on the
          floor — a box block, a feeder, a waterer — comes out of the same 32
          sq ft the hens are counted against. A 4 × 8 coop planned at 8 hens
          has no spare floor to give away.
        </p>
      </GuideSection>

      <GuideSection
        num="05"
        label="Planning ahead"
        title="Eight today, but what about next year?"
        id="g11-ahead-heading"
      >
        <p>
          Most keepers add birds. If there is any chance your flock grows past
          8–9, a 4 × 8 coop becomes the limit very quickly, and extending a
          finished coop costs more than building the next size up would have.
          That next size up is the 6 × 8 — the{" "}
          <a href="#6x8-coop">6 × 8 section below</a> counts it at 12 hens
          with the same honest maths.
          If you are still choosing the flock itself, work out the hen count
          from your egg use first with the{" "}
          <Link href="/chicken-coop-size-calculator">
            Chicken Coop Size Calculator
          </Link>
          , then match the coop to the flock — not the other way round.
        </p>
      </GuideSection>

      <GuideSection
        num="06"
        label="Worked example"
        title="Worked example: 8 hens in a 4 × 8 coop, planned on paper"
        id="g11-example-heading"
      >
        <p>
          Take Maya, a first-time keeper with a narrow side garden and a
          plan for eggs for two households: 8 hybrid layers, chosen first,
          and the coop sized to fit them. Start with the floor. The house
          measures 4 × 8 ft, so 4 × 8 = 32 sq ft. Run the sum the other way
          and it lands exactly: 8 × 4 sq ft = 32 sq ft at the comfortable
          rate — the flock and the footprint match, with nothing to spare
          and nothing short.
        </p>
        <p>
          Next, the ground outside: 8 × 10 sq ft = 80 sq ft of run, fenced
          as an 8 × 10 ft rectangle along the garden wall. Inside, roost
          comes to 8 × 1 ft = 8 ft, built as two 4 ft bars at one height so
          no hen holds the top spot every night. Boxes follow from 8 ÷ 3.5
          = 2.29, rounded up to 3, wall-mounted in a row so they take
          nothing from the floor. Check the box count for your own flock
          with the{" "}
          <Link href="/nesting-box-calculator">Nesting Box Calculator</Link>.
        </p>
        <p>
          Finally, feed: 8 × 0.25 lb = 2 lb a day, and 2 × 30 = 60 lb a
          month — one 50 lb bag plus a part bag in a sealed bin. Maya
          priced that once through the{" "}
          <Link href="/chicken-feed-calculator">Chicken Feed Calculator</Link>{" "}
          and knew the monthly running cost before the first hen arrived,
          which is the real point of planning on paper: every number in
          this setup was settled before any timber was cut.
        </p>
      </GuideSection>

      <GuideSection
        num="07"
        label="Reasoning"
        title="Why the comfortable rate matters more in a small coop"
        id="g11-reasoning-heading"
      >
        <p>
          In a big barn, a bird squeezed for space can walk twenty feet
          away from trouble. In a 4 × 8 coop the furthest a hen can get
          from a bully is eight feet — and usually much less once feeders
          and boxes take their share. That is why the gap between the two
          rates matters out of proportion to its size here: in a small
          house, every square foot is escape room, scratching room and dry
          litter at once.
        </p>
        <p>
          The tight rate also assumes the floor you counted is the floor
          the hens get. A floor-standing nest block, a feeder and a waterer
          can quietly remove 3–4 sq ft from a 32 sq ft house, which turns
          4 sq ft a bird into about 3.6 without a single extra hen.
          Wall-mounting and hanging are not tidiness in a coop this size —
          they are how the stated rate survives contact with the fittings.
          Our{" "}
          <Link href="/guides/how-much-space-do-chickens-really-need">
            guide to how much space chickens really need
          </Link>{" "}
          sets out the same logic for every common footprint.
        </p>
        <p>
          And the ninth hen deserves honesty: 9 × 3.5 = 31.5 sq ft fits
          the floor, but leaves no margin for a wet week indoors. Keepers
          who stock to 9 and love it usually free-range daily; keepers
          whose birds stay in should plan on 8.
        </p>
      </GuideSection>

      <GuideSection
        num="08"
        label="Mistakes"
        title="Mistakes 4 × 8 coop keepers make"
        id="g11-mistakes-heading"
      >
        <p>
          The commonest mistake is believing the box: a flat-pack 4 × 8
          sold for 16–20 hens is working at 1.6–2 sq ft a bird, and the
          flock pays for the difference in pecking and filthy litter. The
          second is counting floor the hens cannot stand on — the patch
          under a raised run, the footprint of a floor-standing nest block,
          the landing of an internal ramp. Measure only open floor, and
          test the result in the{" "}
          <Link href="/chicken-coop-size-calculator">
            Chicken Coop Size Calculator
          </Link>{" "}
          before you pay for anything.
        </p>
        <p>
          The third mistake is roost that adds up short or sits in steps:
          two bars of 3 ft give 6 ft for birds that need 8, and a higher
          bar becomes a nightly prize fight, so the lowest hens end up
          sleeping in the boxes. The fourth is treating the run as
          optional decoration — 80 sq ft promised but 40 delivered — which
          simply moves the crowding outdoors, where it is harder to see.
        </p>
        <p>
          The last is chicken maths with no headroom: stocking 9 in
          spring, then adding two point-of-lay pullets in autumn because
          they looked lonely at the farm. Eleven hens in 32 sq ft is 2.9
          sq ft a bird, under every sensible rate, and a finished 4 × 8
          cannot stretch. If growth is likely, the honest fix is the
          bigger coop, not the extra hens.
        </p>
      </GuideSection>

      <GuideSection
        num="09"
        label="Coop size"
        title="How many chickens fit in a 4×4 coop? Four"
        id="4x4-coop"
      >
        <p>A 4 × 4 ft coop has <strong>16 sq ft</strong> of floor: <strong>4 standard hens</strong> at the comfortable rate, and still 4 at the tightest sensible rate — the fifth hen drops the allowance to 3.2 sq ft per bird. As a bantam coop it holds about <strong>8</strong> at 2 sq ft each. The four hens also need <strong>40 sq ft of run</strong>, about 4 ft of roost and 2 nesting boxes.</p>
        <p>Prefab 4 × 4 coops are routinely sold as holding 6–8 chickens. That claim works at 2 sq ft per bird or less — battery-cage allowances, sometimes counting the run or nest boxes as floor. Six hens in 16 sq ft is 2.7 sq ft each, and the flock pays for it in pecking and filthy litter. If you already bought one sold as an eight-hen coop, stock it with four and let the birds have the space the box promised them. Four hens also cannot live in it without a run: the house is sleeping and laying space, and the 40 sq ft outdoors is where their day happens.</p>
      </GuideSection>

      <GuideSection
        num="10"
        label="Coop size"
        title="How many chickens fit in a 4×6 coop? Six"
        id="4x6-coop"
      >
        <p>A 4 × 6 ft coop has <strong>24 sq ft</strong> of floor: exactly <strong>6 standard hens</strong> at 4 sq ft each, or about <strong>12 bantams</strong> at 2 sq ft each. The six hens need <strong>60 sq ft of run</strong>, about 6 ft of roost and 2 nesting boxes, and eat about 1.5 lb of feed a day between them.</p>
        <p>A seventh hen — even one that free-ranges all day — drops the rate below 3.5 sq ft per bird, and free-ranging does not change the nights, the wet days or the winter weeks when the flock is indoors. Put the roost along the long wall so all six birds share one bar at one height, with the boxes on a different wall out of the droppings line.</p>
      </GuideSection>

      <GuideSection
        num="11"
        label="Coop size"
        title="How many chickens fit in a 4×8 coop? Eight"
        id="4x8-coop"
      >
        <p>The 4 × 8 is the footprint this guide works through in full above: <strong>32 sq ft</strong> of floor, <strong>8 standard hens</strong> at the comfortable rate, 9 at the tightest sensible rate, about <strong>16 bantams</strong> at 2 sq ft each — with <strong>80 sq ft of run</strong>, about 8 ft of roost and 2–3 nesting boxes around them.</p>
        <p>Ten hens do not fit it honestly: 32 sq ft is 3.2 sq ft per bird for ten. If ten is the flock, the 5 × 8 build in our <Link href="/guides/chicken-coop-size-for-10-hens">coop size chart</Link> is the honest step up.</p>
      </GuideSection>

      <GuideSection
        num="12"
        label="Coop size"
        title="How many chickens fit in a 6×8 coop? Twelve"
        id="6x8-coop"
      >
        <p>A 6 × 8 ft coop has <strong>48 sq ft</strong> of floor: <strong>12 standard hens</strong> at the comfortable rate, 13 at the tightest sensible rate, or about <strong>24 bantams</strong> at 2 sq ft each. The twelve hens need <strong>120 sq ft of run</strong>, about 12 ft of roost and 4 nesting boxes, and eat roughly 90 lb of feed a month.</p>
        <p>Fourteen or fifteen hens in a 6 × 8 is 3.4–3.2 sq ft per bird — below the range, however the coop was advertised. A rooster fits comfortably as long as he is counted: a rooster plus 11 hens is the 12-bird flock this footprint carries. With no run at all, even twelve is too many — the house alone is never the whole setup, and free-ranging all day relaxes the run figure, not the coop floor.</p>
      </GuideSection>

      <GuideSection
        num="13"
        label="Coop size"
        title="How many chickens fit in an 8×8 coop? Sixteen"
        id="8x8-coop"
      >
        <p>An 8 × 8 ft coop has <strong>64 sq ft</strong> of floor: <strong>16 standard hens</strong> at the comfortable rate, 18 at the tightest sensible rate, or about <strong>32 bantams</strong> at 2 sq ft each. The sixteen hens need <strong>160 sq ft of run</strong>, about 16 ft of roost and 5 nesting boxes.</p>
        <p>Twenty hens in an 8 × 8 is 3.2 sq ft per bird — the same shortfall as ten in a 4 × 8, just at larger scale. Build the roost as two bars at the same height so no hen holds a top spot every night, and count a rooster as a full bird: 15 hens plus a rooster is this coop&rsquo;s honest sixteen. Sixteen hens also cannot live in it without a run; at this scale the run, and rotating it, is half the system.</p>
      </GuideSection>

      <FaqSection faqs={faqs} index="14" />

      <GuideSection
        num="15"
        label="Bottom line"
        title="The bottom line"
        id="g11-bottom-line-heading"
      >
        <p>
          Divide the floor by four and you have the honest hen count:{" "}
          <strong>4 in a 4×4, 6 in a 4×6, 8 in a 4×8, 12 in a 6×8 and 16 in
          an 8×8</strong> — each with 10 sq ft of run per hen, about 1 ft of
          roost and a nesting box per 3–4 hens around them. Count any coop
          that way and it does exactly the job it promises, for exactly the
          flock it can carry.
        </p>
      </GuideSection>

      <GuideCalcCards
        num="16"
        slugs={[
          "chicken-coop-size-calculator",
          "chicken-run-size-calculator",
          "nesting-box-calculator",
        ]}
      />
    </div>
  );
}
