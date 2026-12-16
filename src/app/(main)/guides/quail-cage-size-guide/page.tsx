import type { Metadata } from "next";
import Link from "next/link";
import { CirclePlus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import FaqSection from "@/components/FaqSection";
import PageHead from "@/components/PageHead";
import { GuideCalcCards, GuideSection } from "@/components/Guide";
import { ogImage, site } from "@/lib/site";
import { faqSchema, type Faq } from "@/lib/schema";

const PATH = "/guides/quail-cage-size-guide";
const TITLE = "Quail Cage Size & Setup Guide: Space, Height, Feed & Layout";
const DESC =
  "Coturnix quail cage size and setup in one guide: 1 sq ft of floor per bird, the 12-inch ceiling rule, feed at 22 g a day, water, light, ventilation and layout.";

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
    q: "How much space do Coturnix quail need per bird?",
    a: "About 1 sq ft of cage floor per adult bird is the standard planning figure. 0.75 sq ft per bird is the tight commercial minimum, and 1.25 sq ft per bird is the roomy allowance that noticeably reduces pecking and stress. Breeding groups do best at the roomy end or beyond.",
  },
  {
    q: "How many quail fit in a 2×5 ft cage?",
    a: "A 2 × 5 ft cage has 10 sq ft of floor, so 10 Coturnix quail at the standard 1 sq ft per bird — about 13 at the tight minimum and 8 at the roomy rate. It is one of the best starter sizes: big enough for a laying covey, small enough to reach every corner.",
  },
  {
    q: "How tall should a quail cage be?",
    a: "Low or tall, never in between. Quail flush straight upward when startled, so a low ceiling of about 12 inches (30 cm) stops them building up speed, while a tall aviary of 6 ft (1.8 m) or more lets them fly up and land safely. Ceilings between about 2 and 4 ft are where head injuries happen.",
  },
  {
    q: "Can quail live on wire floors?",
    a: "Yes — wire floors are the standard for caged Coturnix. Droppings fall through to a tray below, which keeps the cage cleaner and the eggs tidier. Use a fine gauge (½-inch mesh is the common choice) so feet are supported, and give the birds a solid resting patch — a sand bath tray doubles as one.",
  },
  {
    q: "How much space do breeding quail need?",
    a: "More than layers. Keep breeding groups small — one male with 3–5 hens is the usual ratio — and allow at least the roomy 1.25 sq ft per bird, ideally around 1.5 sq ft. A breeding group of five wants roughly 6–7.5 sq ft: a 2 × 3 ft cage is the tight end, a 2 × 4 ft the comfortable one.",
  },
  {
    q: "How many quail fit in a 2×4 ft cage?",
    a: "A 2 × 4 ft cage has 8 sq ft of floor, so 8 Coturnix quail at the standard 1 sq ft per bird. At the tight minimum of 0.75 sq ft the same cage holds 10 birds (8 ÷ 0.75 = 10.66, rounded down), and at the roomy 1.25 sq ft rate it holds 6. For a laying covey, plan on the 8.",
  },
  {
    q: "How much feed do 10 quail eat in a month?",
    a: "An adult Coturnix eats about 22 g of feed a day, so 10 quail get through 220 g a day. That is about 1.54 kg a week and roughly 6.6 kg a month (220 g × 30 days). It is a small bill next to chickens, which is exactly why the cage, not the feed, is the spending decision with quail.",
  },
  {
    q: "How many quail fit in two stacked 2×5 ft cages?",
    a: "Each 2 × 5 ft tier has 10 sq ft of floor, so two tiers give 20 sq ft of floor in a 10 sq ft footprint. That holds 20 quail at the standard 1 sq ft per bird, or 16 at the roomy 1.25 sq ft rate. Stacking works because cage floor is what counts — every tier is a full cage, with its own tray below.",
  },
  {
    q: "Do quail need perches or nest boxes in the cage?",
    a: "No. Quail need no perches, roosts or nest boxes, and the floor sum stays the same whether you add them or not: 1 sq ft per bird at the standard rate, counted over the full footprint. Hens lay on the floor, and the one fitting worth its space is a sand bath tray, which doubles as a solid resting patch off the wire.",
  },
  {
    q: "Do quail need an outdoor run?",
    a: "No. Unlike chickens, quail do well in fully enclosed housing as long as the floor space is right and the cage has good ventilation and light. If you do give them a run, its floor area counts toward their total space.",
  },
  {
    q: "How much do adult quail eat per day?",
    a: "About 22 g of feed a day each. Chicks eat about 12 g of starter a day each. Twelve adults therefore eat about 264 g a day, or roughly 7.9 kg a month — one 50 lb bag covers a covey that size for close to three months.",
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
        crumb="Quail Cage Guide"
        title="Quail Cage Size & Setup Guide"
        lede="Every Coturnix cage decision in one page: floor space per bird, cage sizes for common coveys, the ceiling rule, what goes inside, and where to put it."
      />

      <section className="section-block" aria-labelledby="g18-answer-heading">
        <p className="kicker" aria-hidden="true">
          <CirclePlus size={16} />
          <span>01</span>&nbsp;&nbsp;The numbers
        </p>
        <h2 id="g18-answer-heading">The short answer: 1 sq ft of floor per bird</h2>
        <p>
          Adult Coturnix quail need about <strong>1 sq ft of cage floor per
          bird</strong>. That single figure sizes almost every backyard cage:
          multiply it by your covey and you have the floor to build or buy.
          There is a rate either side of it — <strong>0.75 sq ft</strong> per
          bird is the tight commercial minimum, and{" "}
          <strong>1.25 sq ft</strong> is the roomy allowance — but 1 sq ft is
          the number to plan around, the same standard the FlockCalc
          calculators use.
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Covey size</th>
                <th>Minimum (0.75 sq ft/bird)</th>
                <th>Standard (1 sq ft/bird)</th>
                <th>Roomy (1.25 sq ft/bird)</th>
                <th>A cage that fits the standard</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>6 quail</td>
                <td>4.5 sq ft</td>
                <td>6 sq ft</td>
                <td>7.5 sq ft</td>
                <td>2 × 3 ft</td>
              </tr>
              <tr>
                <td>10 quail</td>
                <td>7.5 sq ft</td>
                <td>10 sq ft</td>
                <td>12.5 sq ft</td>
                <td>2 × 5 ft</td>
              </tr>
              <tr>
                <td>12 quail</td>
                <td>9 sq ft</td>
                <td>12 sq ft</td>
                <td>15 sq ft</td>
                <td>2 × 6 ft or 3 × 4 ft</td>
              </tr>
              <tr>
                <td>20 quail</td>
                <td>15 sq ft</td>
                <td>20 sq ft</td>
                <td>25 sq ft</td>
                <td>4 × 5 ft</td>
              </tr>
              <tr>
                <td>30 quail</td>
                <td>22.5 sq ft</td>
                <td>30 sq ft</td>
                <td>37.5 sq ft</td>
                <td>5 × 6 ft</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="table-note">
          Floor space is the whole cage decision at the standard rate — feeders
          and waterers hang on the outside or sit in a corner, and quail need
          no perches, nest boxes or roosts inside it.
        </p>
      </section>

      <GuideSection
        num="02"
        label="Common setups"
        title="Common setups: the cages keepers actually build"
        id="g18-setups-heading"
      >
        <p>
          Three sizes cover most backyard coveys. The{" "}
          <strong>2 × 3 ft cage (6 sq ft)</strong> is the breeding or starter
          unit — a small group of 5–6 birds. The <strong>2 × 5 ft cage
          (10 sq ft)</strong> is the classic laying covey of 10, and the one
          to copy if you are building exactly one cage: long enough for a
          feeder run and a sand bath, shallow enough to reach the back
          corners without a stretch. For 20 or more birds, keepers usually
          stop building bigger single cages and <strong>stack</strong>
          instead — two or three 2 × 5 tiers give 20–30 sq ft of floor in a
          10 sq ft footprint, and stacking is normal for quail in a way it
          never is for chickens.
        </p>
        <p>
          Check any cage you already own in reverse: the{" "}
          <Link href="/quail-coop-size-calculator">
            Quail Cage Size Calculator
          </Link>{" "}
          takes the cage dimensions and tells you how many birds that floor
          honestly holds at each of the three rates. And if the flock itself
          is still undecided, work backwards from the eggs with the{" "}
          <Link href="/how-many-quail-do-i-need">
            How Many Quail Do I Need Calculator
          </Link>{" "}
          — a laying hen averages about 5 eggs a week, so the covey, and then
          the cage, follow from the egg target.
        </p>
      </GuideSection>

      <GuideSection
        num="03"
        label="Cage height"
        title="The height rule: about 12 inches, or aviary-tall"
        id="g18-height-heading"
      >
        <p>
          Quail are ground birds with one alarming habit: startled, they
          flush straight upward at full power. Cage height is therefore a
          safety figure, not a comfort one. Keep the ceiling{" "}
          <strong>low — about 12 inches (30 cm)</strong> — and a flushing bird
          cannot build up enough speed to hurt itself. Give them a{" "}
          <strong>tall aviary of 6 ft (1.8 m) or more</strong> and they fly
          up, level off and land safely. The dangerous zone is the middle:
          ceilings between about 2 and 4 ft let a bird reach full speed and
          still hit something hard.
        </p>
        <p>
          For standard stacked cages the 12-inch ceiling is the practical
          answer, and it has a second benefit: shallow tiers stack more
          levels into the same shed height. The setup sections below cover
          the rest of the build — fittings, light, ventilation and
          placement — once the size is settled.
        </p>
      </GuideSection>

      <GuideSection
        num="04"
        label="Floors"
        title="Wire floors, solid floors, and the resting patch"
        id="g18-floors-heading"
      >
        <p>
          Most caged Coturnix live on <strong>wire floors</strong>, and it is
          the right default: droppings fall straight through to a tray below,
          so the living surface stays dry, eggs roll or sit clean, and
          cleaning is a tray-emptying job instead of a scrape-out. Use a fine
          gauge — <strong>½-inch mesh</strong> is the common choice — so small
          feet are properly supported, and slope nothing: quail are ground
          birds and want a level floor.
        </p>
        <p>
          Wire is not the whole floor story, though. Give the covey one solid
          patch — a tray of sand or dry earth in a corner does double duty as
          the dust bath quail expect and a resting spot off the wire. Solid
          floors throughout also work, especially in aviary setups, but they
          trade the tray-emptying for regular litter changes, and wet litter
          is the fastest route to unhealthy quail. Either way, floor area is
          counted the same: the full footprint, at 1 sq ft per bird.
        </p>
      </GuideSection>

      <GuideSection
        num="05"
        label="Breeders"
        title="Breeding groups: smaller groups, more room"
        id="g18-breeders-heading"
      >
        <p>
          Breeding changes the sizing in two ways. First, groups stay small:
          one male with 3–5 hens is the ratio that keeps fertility high and
          hens unpicked, so breeders are housed in several small cages rather
          than one big covey cage. Second, each bird wants more floor — plan
          at the roomy rate of 1.25 sq ft per bird at least, and around
          1.5 sq ft if you can. A group of five at those rates needs
          6–7.5 sq ft: a 2 × 3 ft cage is the tight end, and a 2 × 4 ft cage
          the comfortable one.
        </p>
        <p>
          Males past the ratio are not spare capacity — extra males in a
          laying covey cause the chasing and feather damage the extra space
          was meant to prevent. However you house them, feed stays the same
          budget our{" "}
          <Link href="/guides/quail-feed-per-month">
            quail feed per month guide
          </Link>{" "}
          works to — about 22 g per adult per day — so cage size and feed
          cost both scale straight from the head count.
        </p>
      </GuideSection>

      <GuideSection
        num="06"
        label="Worked example"
        title="Worked example: a laying covey of ten, cage by cage"
        id="g18-example-heading"
      >
        <p>
          Take the classic first covey: 10 Coturnix hens kept for eggs, one
          cage, built on a bench in a shed. Start with the floor. At the
          standard rate the sum is 10 × 1 sq ft = 10 sq ft, so the cage is
          the familiar 2 × 5 ft. The rates either side frame the choice:
          at the tight minimum the covey would fit 10 × 0.75 = 7.5 sq ft,
          and at the roomy rate it would want 10 × 1.25 = 12.5 sq ft —
          the 2 × 5 sits honestly between them, at the rate worth
          planning around.
        </p>
        <p>
          Height is the second sum, and it is a choice of extremes: a
          ceiling of about 12 inches (30 cm), so a startled bird cannot
          build up speed, or an aviary of 6 ft (1.8 m) or more. For a
          bench cage the answer is 12 inches. The floor itself is
          ½-inch wire mesh over a tray, with one sand bath tray in a
          corner as the solid resting patch. No perch, roost or nest box
          enters the arithmetic at all — the full 10 sq ft stays living
          floor.
        </p>
        <p>
          Feed closes the example: 10 × 22 g = 220 g a day, and
          220 g × 30 = 6.6 kg a month. One modest bag therefore covers
          the covey for weeks, and the running cost stays as small as the
          cage. Test any other covey size in the{" "}
          <Link href="/quail-coop-size-calculator">
            Quail Cage Size Calculator
          </Link>{" "}
          — the same three rates do all the work.
        </p>
      </GuideSection>

      <GuideSection
        num="07"
        label="Reasoning"
        title="Why 1 sq ft is the planning rate, not the tight one"
        id="g18-reasoning-heading"
      >
        <p>
          The tight rate of 0.75 sq ft per bird exists because commercial
          units run there, not because backyard birds thrive there. In a
          small covey the cost of crowding is concentrated: quail peck,
          chase and stress visibly, and with only ten birds every
          disagreement involves a tenth of the flock. The extra quarter of
          a square foot per bird — 2.5 sq ft across a covey of ten, less
          than one extra foot of cage length — buys the calm that the
          standard rate is really describing.
        </p>
        <p>
          Breeders push the same logic further, to the roomy 1.25 sq ft
          rate and ideally around 1.5 sq ft, because a breeding male
          courts, chases and mates in the same floor his hens feed in.
          Five birds at 1.5 sq ft need 7.5 sq ft; the same five squeezed
          at the standard rate get 5 sq ft and a keeper wondering why the
          hens are feather-picked. Space is the fertility tool nobody
          has to plug in.
        </p>
        <p>
          Floor also stays the whole decision because nothing else eats
          into it. Feeders hang outside or sit in a corner, waterers take
          a corner, and there are no fittings competing for the square
          feet you counted — unlike a chicken coop, where boxes and
          feeders quietly spend the floor. What goes around the cage once
          its size is settled is covered in the setup sections below.
        </p>
      </GuideSection>

      <GuideSection
        num="08"
        label="Mistakes"
        title="Mistakes quail keepers make when sizing the cage"
        id="g18-mistakes-heading"
      >
        <p>
          The dangerous mistake is a ceiling in the middle zone. A cage
          2–4 ft tall looks generous and is in fact the injury height: a
          flushing quail reaches full speed and still meets something
          hard. Keep the ceiling at about 12 inches, or go aviary-tall at
          6 ft or more — never between. The second mistake is planning a
          pet covey at the commercial minimum: a 2 × 5 ft cage stocked
          with 13 birds because 10 ÷ 0.75 allows it is a cage stocked for
          pecking, not for eggs.
        </p>
        <p>
          The third is coarse wire. Mesh wider than ½ inch leaves small
          feet unsupported and invites trapped toes; the fine gauge costs
          no more and the tray underneath still does the cleaning. The
          fourth is the oversized single cage: a 5 × 6 ft floor for
          30 birds passes the area sum but leaves the far corners out of
          comfortable reach, so eggs and ailing birds sit unnoticed.
          Stacked 2 × 5 ft tiers keep every corner reachable — check the
          layout with the{" "}
          <Link href="/how-many-quail-do-i-need">
            How Many Quail Do I Need Calculator
          </Link>{" "}
          before you build either way.
        </p>
        <p>
          The last is spare males in a laying covey. Past the breeding
          ratio of one male to 3–5 hens, extra males do not add eggs —
          they add chasing, and chasing undoes exactly what the roomy
          floor was bought to prevent.
        </p>
      </GuideSection>

      <GuideSection
        num="09"
        label="Inside the cage"
        title="What goes inside the cage"
        id="g18-inside-heading"
      >
        <p>
          Once the box is right, the fittings are simple — quail need less
          furniture than chickens in almost every way:
        </p>
        <ul className="tight">
          <li>
            <strong>Feeders</strong> the birds can reach without climbing in.
            A feeder they can stand in will be emptied onto the floor and
            fouled within the day. Put it where you can fill it without
            dismantling the cage — you will do it daily, and a setup that
            fights you daily gets neglected.
          </li>
          <li>
            <strong>Water, always available</strong>, in a drinker sized so
            the birds can drink but not bathe or drown. In a small cage a
            tipped or fouled drinker becomes a problem fast.
          </li>
          <li>
            <strong>A dust bath</strong> — a shallow tray of dry sand or fine
            dry soil. It is the birds&rsquo; own way of keeping feathers and
            skin in condition, it gives them something to do, and it doubles
            as the solid resting patch off the wire.
          </li>
          <li>
            <strong>Somewhere to hide.</strong> A small box, a cut-down plant
            pot on its side, or a screened corner. Lower birds need to get
            out of sight of higher ones; a bare open floor offers no escape.
          </li>
        </ul>
        <p>
          Quail do not need an outdoor run. Unlike chickens, they do well in
          fully enclosed housing as long as floor space is right and the cage
          has good ventilation and light. If you do give them a run, its
          floor area counts toward their total space. And decide on feed
          storage before the first bag arrives: feed kept dry and sealed
          keeps its value; feed stored open in a damp shed does not.
        </p>
      </GuideSection>

      <GuideSection
        num="10"
        label="Placement"
        title="Light, ventilation, and position"
        id="g18-placement-heading"
      >
        <p>Three placement decisions finish the setup.</p>
        <p>
          <strong>Ventilation</strong> is non-negotiable. A small cage with a
          dozen warm birds in it goes stale and damp quickly, and damp,
          ammonia-heavy air damages small lungs fast. Mesh sides or a mesh
          front on a solid-backed cage give airflow without a direct draught
          across the birds.
        </p>
        <p>
          <strong>Light</strong> decides laying. A cage in a permanently dark
          corner will not give you the laying performance the egg maths
          assumes. Position the cage where it gets good ambient light, or
          plan supplementary light in a shed setup from the start.
        </p>
        <p>
          <strong>Position</strong> decides stress. Keep the cage where birds
          are not constantly startled — away from slamming gates and dogs at
          wire level, remembering the flush response. A quiet shed corner or
          sheltered aviary side works. Outdoors, the cage also needs shade
          and shelter from driving rain; a small bird in a small cage has
          nowhere to move out of bad weather.
        </p>
        <p>
          One species note: everything in this guide is for Coturnix
          (Japanese) quail, the species most backyard keepers raise for eggs
          and meat. Bobwhite and other game species are flightier and need
          noticeably more space and height, so treat these numbers as a
          floor, not a target, for them. Pin down the species before you buy
          the cage, because the right cage for one is the wrong cage for the
          other.
        </p>
      </GuideSection>

      <FaqSection faqs={faqs} index="11" />

      <GuideSection
        num="12"
        label="Bottom line"
        title="The bottom line"
        id="g18-bottom-line-heading"
      >
        <p>
          Size a Coturnix cage at <strong>1 sq ft of floor per bird</strong> —
          10 quail in a 2 × 5 ft cage, 12 in a 2 × 6, breeding groups of five
          in a 2 × 3 or 2 × 4 at the roomy rate — keep the ceiling at about
          12 inches (or aviary-tall), let a wire floor over a tray do the
          cleaning, and finish with feed at 22 g per adult per day, clean
          water, a dust bath, somewhere to hide, and ventilation with light.
          Get those numbers right and the cage disappears from your list of
          problems, which is exactly where it belongs.
        </p>
      </GuideSection>

      <GuideCalcCards
        num="13"
        slugs={[
          "quail-coop-size-calculator",
          "how-many-quail-do-i-need",
          "quail-feed-calculator",
        ]}
      />
    </div>
  );
}
