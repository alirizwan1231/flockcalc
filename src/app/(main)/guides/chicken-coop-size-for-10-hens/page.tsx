import type { Metadata } from "next";
import Link from "next/link";
import { CirclePlus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import FaqSection from "@/components/FaqSection";
import PageHead from "@/components/PageHead";
import { GuideCalcCards, GuideSection } from "@/components/Guide";
import { ogImage, site } from "@/lib/site";
import { faqSchema, type Faq } from "@/lib/schema";

const PATH = "/guides/chicken-coop-size-for-10-hens";
const TITLE = "Chicken Coop Size Chart: Coop & Run Space for 4–30 Hens";
const DESC =
  "Coop size chart for 4, 6, 10, 12, 20, 25 and 30 hens: coop and run sq ft, nesting boxes, roost length and monthly feed for every flock size, counted honestly.";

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
    q: "How big should a coop be for 10 chickens?",
    a: "Plan on 35–40 sq ft of coop floor: 10 hens × 3.5–4 sq ft each. A 5 × 8 ft coop gives exactly 40 sq ft and is the natural buildable footprint; a 6 × 6 ft coop at 36 sq ft just covers the lower end.",
  },
  {
    q: "How much run space do 10 hens need?",
    a: "About 100 sq ft — 10 sq ft per hen. A 10 × 10 ft run is the simple version; a 5 × 20 ft run gives the same area with more room for birds to spread out.",
  },
  {
    q: "How many nesting boxes and how much roost for 10 hens?",
    a: "Three nesting boxes (one per 3–4 hens) and about 10 ft of roost bar (about 1 ft per bird), usually built as two 5 ft bars.",
  },
  {
    q: "Is a 4×8 coop big enough for 10 hens?",
    a: "It is a squeeze. A 4 × 8 coop has 32 sq ft, which works out to 3.2 sq ft per bird for 10 hens — below the 3.5 sq ft lower end of the comfortable range. Eight hens is the honest count for that footprint; 10 hens want the 5 × 8.",
  },
  {
    q: "How much feed do 10 hens eat in a month?",
    a: "About 75 lb — 10 hens × 0.25 lb a day × 30 days; call it a bag and a half of a standard 50 lb bag, more in cold weather, less when the flock forages well.",
  },
  {
    q: "How many eggs do 10 hens lay in a week?",
    a: "About 50 from average layers (10 × 5); around 60 from heavy layers and 40 from heritage breeds in their prime years, dropping in winter.",
  },
  {
    q: "Is a 6 × 6 ft coop big enough for 10 hens?",
    a: "Just — 36 sq ft is 3.6 sq ft per bird, inside the 3.5–4 range at its tight end. It works with a generous run and birds that are out all day; the 5 × 8 is the more comfortable build.",
  },
  {
    q: "How much space do 10 bantams need?",
    a: "20 sq ft of coop (10 × 2 sq ft — a 4 × 5 ft house), 80 sq ft of run at 8 sq ft per bird, about 8 ft of roost and 3 nesting boxes.",
  },
  {
    q: "How big should a coop be for 4 chickens?",
    a: "Plan on 14–16 sq ft of coop floor: 4 hens × 3.5–4 sq ft each. A 4 × 4 ft coop gives exactly 16 sq ft and is the classic four-hen build; anything sold as a '4-hen coop' should be measured inside — if it is under about 14 sq ft, it honestly houses three. Add 40 sq ft of run, about 4 ft of roost and 2 nesting boxes.",
  },
  {
    q: "How big should a coop be for 6 chickens?",
    a: "Plan on 24 sq ft of coop floor: 6 hens × 4 sq ft each. A 4 × 6 ft coop gives exactly 24 sq ft and is the classic starter build; at the 3.5 sq ft lower rate the minimum is 21 sq ft, so the 4 × 6 covers the comfortable end outright. Add 60 sq ft of run, about 6 ft of roost and 2 nesting boxes.",
  },
  {
    q: "How big should a coop be for 12 chickens?",
    a: "Plan on 42–48 sq ft of coop floor: 12 hens × 3.5–4 sq ft each. A 6 × 8 ft coop gives exactly 48 sq ft and is the classic build at this flock size; a 6 × 7 ft coop at 42 sq ft is the tight end of comfortable. Add 120 sq ft of run, about 12 ft of roost and 4 nesting boxes.",
  },
  {
    q: "How big should a coop be for 20 chickens?",
    a: "Plan on 70–80 sq ft of coop floor: 20 hens × 3.5–4 sq ft each. An 8 × 10 ft coop gives exactly 80 sq ft and is the standard buildable footprint at this size; a 7 × 10 ft coop at 70 sq ft covers the lower end. Add 200 sq ft of run, about 20 ft of roost and 6 nesting boxes.",
  },
  {
    q: "How big should a coop be for 25 chickens?",
    a: "Plan on 88–100 sq ft of coop floor: 25 hens × 3.5–4 sq ft each. A 10 × 10 ft coop gives exactly 100 sq ft and is the natural build; an 8 × 12 ft coop at 96 sq ft lands comfortably inside the range too. Add 250 sq ft of run, 25 ft of roost and 8 nesting boxes.",
  },
  {
    q: "How big should a coop be for 30 chickens?",
    a: "Plan on 105–120 sq ft of coop floor: 30 hens × 3.5–4 sq ft each. A 10 × 12 ft coop gives exactly 120 sq ft and is the natural build; a 12 × 12 ft coop at 144 sq ft buys comfortable working room on top. Add 300 sq ft of run, 30 ft of roost and 9 nesting boxes.",
  },
  {
    q: "Can I split a large flock between two smaller coops?",
    a: "Yes, as long as the totals still add up. Twenty-five hens split between two houses still need 88–100 sq ft of floor between them — for example two 5 × 10 ft houses at 50 sq ft each — with 250 sq ft of run, 25 ft of roost and 8 boxes across both. Splitting does not shrink the flock's needs; it just divides the same figures between two buildings, and one flock in one coop is simpler to feed, water and clean up after.",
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
        crumb="Coop Size Chart"
        title="Chicken Coop Size Chart: 4–30 Hens"
        lede="Every common flock size in one chart — coop, run, roost, boxes and feed for 4 to 30 hens, with a section on each size below."
      />

      <section className="section-block" aria-labelledby="g13-answer-heading">
        <p className="kicker" aria-hidden="true">
          <CirclePlus size={16} />
          <span>01</span>&nbsp;&nbsp;The numbers
        </p>
        <h2 id="g13-answer-heading">The chart: coop size for 4 to 30 hens</h2>
        <p>
          Standard hens need 3.5–4 sq ft of coop floor each, about 10 sq ft
          of run, roughly 1 ft of roost and one nesting box per 3–4 hens.
          Every flock size below is those same rates multiplied out — find
          your row, then read the section on your flock size further down
          the page. Ten hens, the size this guide works through in full,
          need <strong>35–40 sq ft</strong> of coop: a{" "}
          <strong>5 × 8 ft</strong> build lands exactly on the comfortable
          end at 40 sq ft.
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Flock</th>
                <th>Coop floor</th>
                <th>Suggested build</th>
                <th>Run</th>
                <th>Nesting boxes</th>
                <th>Roost</th>
                <th>Feed / month</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>4 hens</td>
                <td>14–16 sq ft</td>
                <td>4 × 4 ft</td>
                <td>40 sq ft</td>
                <td>2</td>
                <td>~4 ft</td>
                <td>~30 lb</td>
              </tr>
              <tr>
                <td>6 hens</td>
                <td>21–24 sq ft</td>
                <td>4 × 6 ft</td>
                <td>60 sq ft</td>
                <td>2</td>
                <td>~6 ft</td>
                <td>~45 lb</td>
              </tr>
              <tr>
                <td>10 hens</td>
                <td>35–40 sq ft</td>
                <td>5 × 8 ft</td>
                <td>100 sq ft</td>
                <td>3</td>
                <td>~10 ft</td>
                <td>~75 lb</td>
              </tr>
              <tr>
                <td>12 hens</td>
                <td>42–48 sq ft</td>
                <td>6 × 8 ft</td>
                <td>120 sq ft</td>
                <td>4</td>
                <td>~12 ft</td>
                <td>~90 lb</td>
              </tr>
              <tr>
                <td>20 hens</td>
                <td>70–80 sq ft</td>
                <td>8 × 10 ft</td>
                <td>200 sq ft</td>
                <td>6</td>
                <td>~20 ft</td>
                <td>~150 lb</td>
              </tr>
              <tr>
                <td>25 hens</td>
                <td>88–100 sq ft</td>
                <td>10 × 10 ft</td>
                <td>250 sq ft</td>
                <td>8</td>
                <td>~25 ft</td>
                <td>~188 lb</td>
              </tr>
              <tr>
                <td>30 hens</td>
                <td>105–120 sq ft</td>
                <td>10 × 12 ft</td>
                <td>300 sq ft</td>
                <td>9</td>
                <td>~30 ft</td>
                <td>~225 lb</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="table-note">
          Coop floor is 3.5–4 sq ft per hen, run 10 sq ft per hen, roost
          about 1 ft per bird, nesting boxes one per 3–4 hens (flock ÷ 3.5,
          rounded up) and feed 0.25 lb per hen per day — the planning
          figures used by every FlockCalc calculator.
        </p>
      </section>

      <GuideSection
        num="02"
        label="Footprints"
        title="Choosing the footprint: why 5 × 8 beats 4 × 8"
        id="g13-footprint-heading"
      >
        <p>
          The tempting shortcut is the standard 4 × 8 coop stretched to 10
          hens. The maths says no: 32 sq ft ÷ 10 hens is 3.2 sq ft per bird,
          under the comfortable range, and a flock of 10 generates enough
          droppings and enough flock politics that the missing floor shows up
          quickly. Our{" "}
          <Link href="/guides/how-many-chickens-fit-in-a-4x8-coop">
            4 × 8 coop guide
          </Link>{" "}
          counts that footprint at 8 hens for exactly this reason.
        </p>
        <p>
          The 5 × 8 keeps the same easy-to-build proportions — it is still a
          one-sheet-wide building job in most materials — while landing on 40
          sq ft. If you would rather check a footprint of your own, the{" "}
          <Link href="/chicken-coop-size-calculator">
            Chicken Coop Size Calculator
          </Link>{" "}
          works in both directions: flock size to floor area, or the floor you
          have to the flock it honestly holds.
        </p>
      </GuideSection>

      <GuideSection
        num="03"
        label="The run"
        title="100 sq ft of run is not optional garnish"
        id="g13-run-heading"
      >
        <p>
          Ten hens outdoors means 100 sq ft of run at 10 sq ft per bird. In
          practice the shape matters as much as the area: a long run lets hens
          put distance between each other and gives you a strip you can rest
          and rotate, while a compact square wears out evenly and quickly. If
          your birds free-range for much of the day the run can be plainer,
          but the area figure should still be the starting point.
        </p>
        <p>
          The{" "}
          <Link href="/chicken-run-size-calculator">
            Chicken Run Size Calculator
          </Link>{" "}
          converts the 100 sq ft into dimensions that fit your plot, fencing
          length included.
        </p>
      </GuideSection>

      <GuideSection
        num="04"
        label="Fittings"
        title="Roost and boxes at flock-of-10 scale"
        id="g13-fittings-heading"
      >
        <p>
          Ten hens need about 10 ft of roost. In a 5 × 8 coop that is usually
          two 5 ft bars at the same height — same-height bars matter, because
          a higher bar becomes the prize every hen fights for at dusk. Keep
          the roosts above the nesting boxes so nobody sleeps in the boxes.
        </p>
        <p>
          Three nesting boxes cover 10 hens at one box per 3–4 hens. A row of
          three along the short wall keeps them out of the roost&rsquo;s
          droppings line and leaves the floor clear. The{" "}
          <Link href="/nesting-box-calculator">Nesting Box &amp; Roost Calculator</Link>{" "}
          confirms both figures for any flock size you are weighing up.
        </p>
      </GuideSection>

      <GuideSection
        num="05"
        label="Reality check"
        title="Before you commit to 10"
        id="g13-check-heading"
      >
        <p>
          Ten hens is a genuine step up in feed, bedding and mucking-out from
          the starter flock of 6 — and in eggs. Size the rest of the system
          with the same honesty as the coop: our{" "}
          <Link href="/guides/how-much-space-do-chickens-really-need">
            space guide
          </Link>{" "}
          explains the rates behind every number on this page, and why they
          are worth holding to when a seller suggests smaller. Coming from
          the other direction, the{" "}
          <a href="#6-hens">6-hen section below</a> runs the same maths at
          starter-flock scale — the honest size to grow from.
        </p>
      </GuideSection>

      <GuideSection
        num="06"
        label="Worked example"
        title="Worked example: the 5 × 8 shed conversion"
        id="g13-example-heading"
      >
        <p>
          The commonest honest route to ten hens is not a new build at all —
          it is the 5 × 8 ft garden shed that is already standing there.
          Outside, the footprint is exactly 40 sq ft. Take off wall
          thickness, framing and the door swing, and the floor the hens
          actually get is a shade under that — still comfortably inside the
          35–40 sq ft range, which is precisely why a standard shed converts
          so well at this flock size. Check your own shed in the{" "}
          <Link href="/chicken-coop-size-calculator">
            Chicken Coop Size Calculator
          </Link>{" "}
          using the inside measurements, not the ones on the delivery note.
        </p>
        <p>
          The layout inside is simple. Two 5 ft roost bars run across one
          end at the same height, giving the full 10 ft of perch with room
          to spare at the ends. Three nesting boxes line the short wall,
          taking about 3 ft between them, mounted clear of the floor and
          well away from the roost end. The pop door is cut into the long
          wall and opens into a 10 × 10 ft run — 100 sq ft, fenced as one
          square because the plot beside the shed happens to be square.
        </p>
        <p>
          The running figures scale just as cleanly. Feed is 10 hens × 0.25
          lb a day × 30 days — about 75 lb a month, a bag and a half, which
          the{" "}
          <Link href="/chicken-feed-calculator">Chicken Feed Calculator</Link>{" "}
          will price for your supplier. Eggs from average layers come to
          about 50 a week. Nothing in the conversion is exotic: the shed
          works because its honest inside floor, not its advertised size,
          was checked against the range first.
        </p>
      </GuideSection>

      <GuideSection
        num="07"
        label="Reasoning"
        title="Why the answer is a range — 35 to 40, not one number"
        id="g13-reasoning-heading"
      >
        <p>
          Keepers often ask why this page will not just pick a number. The
          range is the honest answer, because two flocks of ten live very
          differently. The 3.5 sq ft end suits lighter standard breeds —
          birds that carry less body, move more, and spend their days out in
          the run from dawn. A flock like that uses the coop mainly to sleep
          and lay, and 35 sq ft serves it well.
        </p>
        <p>
          The 4 sq ft end suits heavier standard breeds and any flock that
          gets shut in through winter weather. A heavy hen on deep litter in
          January is not using the run at all some days; the floor is her
          whole world, and she needs the comfortable rate to share it with
          nine others. Breed and climate decide which end is yours — the{" "}
          <Link href="/guides/how-much-space-do-chickens-really-need">
            space guide
          </Link>{" "}
          works through both cases in detail.
        </p>
        <p>
          There is a scaling effect underneath it, too. Litter and droppings
          load grows with bird count, while floor area does not grow on its
          own. At six hens a slightly tight coop stays dry and sweet because
          the load is small; at ten hens the same shortfall means damp
          litter, stronger smell and more frequent mucking-out. That is why
          &ldquo;close enough&rdquo; at six becomes genuinely cramped at
          ten, and why this flock size is where the comfortable end starts
          paying for itself.
        </p>
      </GuideSection>

      <GuideSection
        num="08"
        label="Mistakes"
        title="Mistakes ten-hen keepers make at build time"
        id="g13-mistakes-heading"
      >
        <p>
          The classic error at this size is stretching the standard 4 × 8
          coop to ten hens: 32 sq ft is 3.2 sq ft a bird, below the range,
          as the footprint section above shows. The second is fitting one
          long 10 ft roost bar with no mid support. A span that long sags
          under load, the sag deepens a little every night, and your
          heaviest hen tests it at the worst point. Two shorter bars, or one
          bar with a central prop, end the problem at build time. The{" "}
          <Link href="/nesting-box-calculator">
            Nesting Box &amp; Roost Calculator
          </Link>{" "}
          gives the total perch length; how you support it is carpentry, and
          it matters.
        </p>
        <p>
          The third mistake is placing the nesting boxes in the droppings
          line under the roosts. Hens roost for eight hours a night, and
          everything lands below the bars — including, in a badly laid-out
          coop, into open boxes. Eggs come out dirty, bedding in the boxes
          needs constant changing, and hens start laying elsewhere. Boxes
          belong on a different wall from the roost block, full stop.
        </p>
        <p>
          The fourth is a single feeder and a single waterer for ten birds.
          One station can be guarded, and at ten hens a dominant bird has
          both the motive and the audience to guard it. A second feeding
          point — it does not need to be fancy, just out of the first
          station&rsquo;s sight line — ends most food fights before they
          start, and the bottom hens eat in peace.
        </p>
      </GuideSection>

      <GuideSection
        num="09"
        label="Flock size"
        title="Coop size for 4 hens: the starter flock"
        id="4-hens"
      >
        <p>Four hens need <strong>14–16 sq ft of coop</strong> — the classic <strong>4 × 4 ft</strong> build gives exactly 16 sq ft — plus <strong>40 sq ft of run</strong>, about 4 ft of roost, 2 nesting boxes and roughly 30 lb of feed a month. Four is one of the best flock sizes there is: it is the legal maximum in many towns, covers a small household&rsquo;s eggs at about 20 a week in season, and keeps every chore to minutes a day.</p>
        <p>Measure any bought &ldquo;4-hen coop&rdquo; inside before you trust the label: under about 14 sq ft of honest floor, it houses three hens, not four. A 3 × 4 ft coop (12 sq ft) is 3 sq ft per bird — below the comfortable range even with a good run.</p>
      </GuideSection>

      <GuideSection
        num="10"
        label="Flock size"
        title="Coop size for 6 hens: the classic starter build"
        id="6-hens"
      >
        <p>Six hens need <strong>24 sq ft of coop</strong> at the comfortable rate — the classic <strong>4 × 6 ft</strong> starter build — plus <strong>60 sq ft of run</strong>, about 6 ft of roost, 2 nesting boxes and about 45 lb of feed a month, roughly 30 eggs a week in season. At the 3.5 sq ft lower rate the minimum floor is 21 sq ft, so the 4 × 6 covers the comfortable end outright.</p>
        <p>A 4 × 4 coop is not big enough for six: 16 sq ft is 2.7 sq ft per bird, well below the range. And do not try to save space with one nesting box — six hens laying in the same morning window need the second box, even though they will still queue for a favourite.</p>
      </GuideSection>

      <GuideSection
        num="11"
        label="Flock size"
        title="Coop size for 10 hens: where this guide started"
        id="10-hens"
      >
        <p>Ten hens need <strong>35–40 sq ft of coop</strong> — the <strong>5 × 8 ft</strong> build worked through in the sections above — plus <strong>100 sq ft of run</strong>, about 10 ft of roost, 3 nesting boxes and about 75 lb of feed a month. It is the size where a backyard flock becomes a small enterprise, and where litter load starts punishing a slightly tight coop.</p>
        <p>The tempting shortcut, stretching a 4 × 8 coop to ten hens, gives 3.2 sq ft per bird — below the range. Eight hens is the honest count for that footprint; ten want the 5 × 8.</p>
      </GuideSection>

      <GuideSection
        num="12"
        label="Flock size"
        title="Coop size for 12 hens: the 6 × 8 classic"
        id="12-hens"
      >
        <p>Twelve hens need <strong>42–48 sq ft of coop</strong> — a <strong>6 × 8 ft</strong> build gives exactly 48 sq ft — plus <strong>120 sq ft of run</strong>, about 12 ft of roost, 4 nesting boxes and roughly 90 lb of feed a month. A 6 × 6 coop (36 sq ft) is 3 sq ft per bird and too small, however it is sold.</p>
        <p>Large breeds push you to the top of the range and beyond: count heavy hens at a full 4 sq ft each as a minimum, and give them the 6 × 8 rather than the 42 sq ft tight end. Bantams go the other way — 12 bantams need about 24 sq ft of coop at 2 sq ft each, with roughly 96 sq ft of run at 8 sq ft per bird.</p>
      </GuideSection>

      <GuideSection
        num="13"
        label="Flock size"
        title="Coop size for 20 hens: one flock, one house"
        id="20-hens"
      >
        <p>Twenty hens need <strong>70–80 sq ft of coop</strong> — an <strong>8 × 10 ft</strong> build — plus <strong>200 sq ft of run</strong>, about 20 ft of roost across two bars, 6 nesting boxes and about 150 lb of feed a month. An 8 × 8 coop (64 sq ft) is 3.2 sq ft per bird and does not honestly hold twenty, whatever the listing says.</p>
        <p>One coop houses twenty comfortably as a single flock, and one flock is simpler to feed, water and clean up after than two. Splitting only helps if the birds genuinely do not get on, or if you are running separate breeding groups — and the totals still have to add up across both houses.</p>
      </GuideSection>

      <GuideSection
        num="14"
        label="Flock size"
        title="Coop size for 25 hens: the 10 × 10 build"
        id="25-hens"
      >
        <p>Twenty-five hens need <strong>88–100 sq ft of coop</strong> — a <strong>10 × 10 ft</strong> build gives exactly 100 sq ft, and an 8 × 12 at 96 sq ft lands inside the range too — plus <strong>250 sq ft of run</strong>, 25 ft of roost, 8 nesting boxes and roughly 188 lb of feed a month. An 8 × 10 coop (80 sq ft) is 3.2 sq ft per bird: too tight for twenty-five.</p>
        <p>At this size fencing becomes a budget line of its own: a simple 10 × 25 ft run needs about 70 ft of fencing plus a gate, and splitting it into two rotation halves adds a 10 ft cross-fence. Measure before you buy. Two smaller coops also work — two 5 × 10 ft houses give the same 100 sq ft between them — as long as run, roost and boxes are split in proportion.</p>
      </GuideSection>

      <GuideSection
        num="15"
        label="Flock size"
        title="Coop size for 30 hens: smallholding scale"
        id="30-hens"
      >
        <p>Thirty hens need <strong>105–120 sq ft of coop</strong> — a <strong>10 × 12 ft</strong> build gives exactly 120 sq ft, and a 12 × 12 buys working room on top — plus <strong>300 sq ft of run</strong>, 30 ft of roost, 9 nesting boxes and roughly 225 lb of feed a month. A 10 × 10 coop (100 sq ft) is 3.3 sq ft per bird and falls short for thirty.</p>
        <p>Plan two feeding and watering stations at this scale so no bird can guard the only one, and think about run rotation from day one: a 15 × 20 ft run is about 70 ft of fencing, and two or three rotation sections take that to roughly 85–100 ft. The feed bill — about four and a half 50 lb bags a month — is worth pricing before the flock arrives, not after.</p>
      </GuideSection>

      <FaqSection faqs={faqs} index="16" />

      <GuideSection
        num="17"
        label="Bottom line"
        title="The bottom line"
        id="g13-bottom-line-heading"
      >
        <p>
          Whatever your flock size, the rates do not change:{" "}
          <strong>3.5–4 sq ft of coop and 10 sq ft of run per hen</strong>,
          about 1 ft of roost, one nesting box per 3–4 hens. Find your row
          in the chart, build to the comfortable end of it, and the flock
          stays calm, clean and easy to run at 4 hens or at 30.
        </p>
      </GuideSection>

      <GuideCalcCards
        num="18"
        slugs={[
          "chicken-coop-size-calculator",
          "chicken-run-size-calculator",
          "nesting-box-calculator",
        ]}
      />
    </div>
  );
}
