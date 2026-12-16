import type { Metadata } from "next";
import Link from "next/link";
import { CirclePlus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import FaqSection from "@/components/FaqSection";
import PageHead from "@/components/PageHead";
import { GuideCalcCards, GuideSection } from "@/components/Guide";
import { ogImage, site } from "@/lib/site";
import { faqSchema, type Faq } from "@/lib/schema";

const PATH = "/guides/how-much-space-do-chickens-really-need";
const TITLE = "How Much Space Do Chickens Really Need? Real Numbers";
const DESC =
  "How much space do chickens really need? Honest coop and run numbers by breed size, roost and nesting rules, and why seller claims are often too small.";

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
    q: "How many square feet per chicken in a coop?",
    a: "For standard breeds, plan on 3.5–4 sq ft of coop floor per chicken. Bantams need about 2 sq ft and large, heavy breeds about 4.5 sq ft. Anything under about 2 sq ft per standard bird invites stress, feather-pecking and disease, whatever a coop seller claims.",
  },
  {
    q: "How much run space do chickens need?",
    a: "Plan on 10 sq ft of outdoor run per standard chicken: about 8 sq ft for bantams and 12 sq ft for large breeds. Birds that free-range for much of the day can manage with less, because the run is not their only outdoor space.",
  },
  {
    q: "How many chickens fit in a 4 × 8 ft coop?",
    a: "A 4 × 8 ft coop has 32 sq ft of floor. At 3.5 sq ft per standard bird that houses 9 chickens comfortably — not the 16–20 some sellers advertise. At bantam rates it fits 16; at large-breed rates, 7.",
  },
  {
    q: "How much roost space does a chicken need?",
    a: "Allow about 1 ft (30 cm) of roost bar per bird — more in hot climates, where birds spread out to cool down. For 10 hens that is 10 ft of roost, which can be split across two parallel bars.",
  },
  {
    q: "How many nesting boxes do I need for 6 hens?",
    a: "Two. The rule is one nesting box per 3–4 hens, rounded up, so 6 hens need 2 boxes. Hens share happily and usually pick one favourite anyway, so extra boxes just add cleaning.",
  },
  {
    q: "How much space do 3 chickens need?",
    a: "The minimum sensible flock: 3 × 3.5 = 10.5 sq ft of coop (a 4 × 4 ft coop at 16 sq ft covers it comfortably), 30 sq ft of run, 3 ft of roost and 1 nesting box.",
  },
  {
    q: "Do nesting boxes count toward coop floor space?",
    a: "Only if they stand on the floor — and then they subtract, not add: the birds cannot use the floor under a floor-standing box. Wall-mounted and external boxes leave the full floor to the flock, which is why the calculators count floor area the birds can stand on.",
  },
  {
    q: "Should I size a mixed flock for the biggest birds?",
    a: "For shared fittings, yes — roost bars and boxes must fit the largest hens. For floor area, sum each group at its own rate (standards at 3.5 sq ft, bantams at 2 sq ft); if the maths feels fiddly, using the largest rate throughout is the safe shortcut — it only ever errs on the side of room.",
  },
  {
    q: "How much space do chickens need in winter?",
    a: "The same figures, but the coop number matters most: in winter weather or a flock lockdown the birds may spend days indoors, so keepers in cold climates plan at the 4 sq ft end of the range and treat the run figure as the flexible one.",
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
        crumb="Chicken Space Guide"
        title="How Much Space Do Chickens Really Need? Real Numbers"
        lede="Ask five chicken keepers how much space a hen needs and you will get five different answers."
      />

      <section className="section-block" aria-labelledby="g1-short-answer-heading">
        <p className="kicker" aria-hidden="true">
          <CirclePlus size={16} />
          <span>01</span>&nbsp;&nbsp;Space rates
        </p>
        <h2 id="g1-short-answer-heading">The short answer, by bird size</h2>
        <p>
          Ask five chicken keepers how much space a hen needs and you will get
          five different answers. Ask a coop seller and you will get a sixth —
          usually the smallest one, because a coop that claims to hold 12 hens
          sells better than one honestly labelled for 6.
        </p>
        <p>
          This guide cuts through that, using the same planning figures as the
          FlockCalc calculators: 2 sq ft of coop floor per bantam, 3.5 sq ft per
          standard bird, and 4.5 sq ft per large bird, with run space of 8, 10,
          and 12 sq ft per bird in the same order. Those are comfortable
          backyard figures, not factory minimums.
        </p>
        <p>
          Space is not one number. A bantam is a fraction of the size of a heavy
          dual-purpose hen, so a single figure for &ldquo;a chicken&rdquo; is
          always a compromise. Split by size, the planning figures look like
          this:
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Bird size</th>
                <th>Coop floor per bird</th>
                <th>Run per bird</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Bantam</td>
                <td>2 sq ft</td>
                <td>8 sq ft</td>
              </tr>
              <tr>
                <td>Standard</td>
                <td>3.5 sq ft</td>
                <td>10 sq ft</td>
              </tr>
              <tr>
                <td>Large / heavy breeds</td>
                <td>4.5 sq ft</td>
                <td>12 sq ft</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="table-note">
          Standard covers most backyard laying breeds — the birds most people
          reading this will keep. If your flock is mixed, size for the largest
          birds in it. A coop that is right for the big hens is generous for the
          small ones; the reverse is not true.
        </p>
        <p>
          Two more numbers complete the indoor picture. Allow about 1 ft of roost
          bar per bird, and plan one nesting box per 3–4 hens. Both are easy to
          forget when you are measuring floor area, and both matter just as
          much, as we will see below.
        </p>
      </section>

      <GuideSection
        num="02"
        label="Myth 1"
        title="Myth 1: “2 to 3 square feet per bird is plenty indoors”"
        id="g1-myth-1-heading"
      >
        <p>
          You will see 2–3 sq ft per bird quoted in plenty of places, and
          factory standards go lower still. Those figures come with hidden
          assumptions: birds that spend nearly all day outdoors, in managed
          housing, on a commercial schedule. That is not a backyard flock in
          winter, in a storm, or during a flock lockdown, when your hens may
          spend days inside the coop.
        </p>
        <p>
          At tight stocking, the problems are predictable. Litter gets wet and
          dirty faster than you can change it, because the same droppings land
          on less floor. Birds get stressed, and feather-pecking is the classic
          result — one hen starts pulling feathers, others copy her, and you end
          up with bald, sore birds and a hard habit to break. Respacing later
          means building again, which costs far more than building right once.
        </p>
        <p>
          Planning around 3.5 sq ft per standard bird indoors does not guarantee
          a perfect flock, but it removes crowding as a cause. Keepers who size
          to the comfortable figures see calmer flocks and far less
          feather-pecking. That is why the{" "}
          <Link href="/chicken-coop-size-calculator">
            Chicken Coop Size Calculator
          </Link>{" "}
          plans around those figures and labels them as comfortable, instead of
          pretending the minimum is the target.
        </p>
      </GuideSection>

      <GuideSection
        num="03"
        label="Myth 2"
        title="Myth 2: “The coop I bought holds what the box says”"
        id="g1-myth-2-heading"
      >
        <p>
          Flat-pack coops are the worst offenders here. The classic example: a
          4 × 8 ft coop has 32 sq ft of floor. At 3.5 sq ft per standard bird,
          that houses 9 chickens comfortably. At bantam rates of 2 sq ft per
          bird it fits 16, and at large-breed rates of 4.5 sq ft it fits 7. Yet
          sellers advertise coops of this size for 16–20 standard hens — figures
          that only work if you apply factory-farm minimums to a family flock.
        </p>
        <p>
          Before you buy any coop, do one sum: length × width = floor area, then
          divide by the rate for your birds. Ignore any part of the floor taken
          up by a built-in feeder station, a staircase-style ramp that lands
          inside, or a nest box block that sits on the floor rather than on the
          wall. What is left is the honest capacity.
        </p>
        <p>
          The same check works in reverse when you are building: flock size ×
          rate = the floor you need to build. The ready-made footprints in the
          calculator — from 4 × 4 up to 10 × 12 ft — exist so you can match a
          buildable size to that total instead of guessing.
        </p>
      </GuideSection>

      <GuideSection
        num="04"
        label="Myth 3"
        title="Myth 3: “Run space matters less than coop space”"
        id="g1-myth-3-heading"
      >
        <p>
          The run is where your hens spend most of their waking day, so skimping
          on it while building a palace of a coop gets the priorities backwards.
          The standard planning figure is 10 sq ft of outdoor run per standard
          chicken — about 8 sq ft for bantams and 12 sq ft for large breeds.
        </p>
        <p>
          There is one fair exception. Birds that genuinely free-range for much
          of the day can manage with less run, because the run is not their only
          outdoor space. Birds that live in the run full-time cannot. A run that
          is too small turns to bare mud quickly, and mud means dirty eggs and a
          space hens cannot dust-bathe or forage in properly.
        </p>
        <p>
          When you know the total area you need, the{" "}
          <Link href="/chicken-run-size-calculator">
            Chicken Run Size Calculator
          </Link>{" "}
          turns it into ready-to-build dimensions and fencing length, so you are
          not standing in a yard doing square roots in your head.
        </p>
      </GuideSection>

      <GuideSection
        num="05"
        label="Coop kit"
        title="Do not forget the roost and the nesting boxes"
        id="g1-roost-heading"
      >
        <p>
          Floor area gets all the attention, but two fittings decide whether the
          coop actually works at night and at laying time.
        </p>
        <p>
          <strong>Roost space: about 1 ft per bird.</strong> Hens sleep shoulder
          to shoulder on the roost, and each bird needs about 1 ft (roughly
          30 cm) of bar. In hot weather they spread out to cool down, so more is
          welcome, but 1 ft is the planning figure. It adds up faster than
          people expect: 10 hens need 10 ft of roost, which usually
          means two parallel bars rather than one wall-length perch.
        </p>
        <p>
          <strong>Nesting boxes: one per 3–4 hens.</strong> Hens happily share
          boxes, and most flocks use one or two favourite boxes whatever you
          provide. Ten hens need 3 boxes; twenty hens need 6. Providing one box
          per hen does not give you more eggs — it gives you more boxes to clean
          and a few that sit empty while everyone queues for the favourite.
        </p>
        <p>
          If you want both figures worked out from your hen count in one go, the{" "}
          <Link href="/nesting-box-calculator">
            Nesting Box &amp; Roost Calculator
          </Link>{" "}
          does exactly that: boxes at one per 3–4 hens and total roost length
          at 1 ft per bird, in feet and metres.
        </p>
      </GuideSection>

      <GuideSection
        num="06"
        label="Worked example"
        title="Worked example: a flock of 6 standard hens"
        id="g1-example-heading"
      >
        <p>
          This is the most common starting flock, so let&rsquo;s run the full
          set of numbers for it.
        </p>
        <ul className="tight">
          <li>
            <strong>Coop floor:</strong> 6 × 3.5 sq ft = <strong>21 sq ft</strong>.
            A 4 × 6 ft coop gives 24 sq ft, which fits with a little breathing
            room. A 4 × 4 ft coop at 16 sq ft does not.
          </li>
          <li>
            <strong>Run:</strong> 6 × 10 sq ft = <strong>60 sq ft</strong> — for
            example, a 6 × 10 ft run.
          </li>
          <li>
            <strong>Roost:</strong> 6 × 1 ft ={" "}
            <strong>6 ft</strong> of roost bar.
          </li>
          <li>
            <strong>Nesting boxes:</strong> one per 3–4 hens, rounded up ={" "}
            <strong>2 boxes</strong>.
          </li>
        </ul>
        <p>
          Scale it to 10 standard hens and the same method gives you 35 sq ft of
          coop, 100 sq ft of run, 10 ft of roost, and 3 nesting boxes. A
          6 × 6 ft coop (36 sq ft) just covers the floor requirement; a 6 × 8 ft
          coop (48 sq ft) covers it comfortably.
        </p>
        <p>
          None of the maths is hard. The only mistake most people make is
          starting from a coop they like the look of and working backwards.
          Start from the flock and work forwards instead.
        </p>
      </GuideSection>

      <GuideSection
        num="07"
        label="Sizing up"
        title="Is a bigger coop always better?"
        id="g1-bigger-heading"
      >
        <p>
          Within reason, yes. Extra space reduces bullying, keeps litter drier,
          and means birds cope better on days they have to stay inside. The main
          cost of oversizing is money and cleaning time, not the birds&rsquo;
          welfare — no flock ever suffered from too much room.
        </p>
        <p>
          The practical limit is your budget and your back. Build or buy for the
          flock you will realistically have in two years, not the starter flock
          of three, because most keepers add birds. Size for three and end up
          with six, and you have a second build ahead of you.
        </p>
        <p>
          If you are still deciding on flock size, work that out first: standard
          layers average about 4.5 eggs per week and high producers about 5.5,
          so your household&rsquo;s egg use quickly tells you a sensible hen
          count.
        </p>
      </GuideSection>

      <GuideSection
        num="08"
        label="Worked example"
        title="Worked example: the mixed flock"
        id="g1-mixed-heading"
      >
        <p>
          Real flocks are rarely one size. Take a common mix — 4 standard
          hens and 6 bantams — and size each group at its own rate, then add
          the groups together:
        </p>
        <ul className="tight">
          <li>
            <strong>Coop floor:</strong> 4 × 3.5 + 6 × 2 = 14 + 12 ={" "}
            <strong>26 sq ft</strong>. A 5 × 6 ft coop gives 30 sq ft, which
            covers it with breathing room.
          </li>
          <li>
            <strong>Run:</strong> 4 × 10 + 6 × 8 = 40 + 48 ={" "}
            <strong>88 sq ft</strong>.
          </li>
          <li>
            <strong>Roost:</strong> 4 ft for the standards, plus about 5 ft
            for the bantams at roughly 10 inches each — plan{" "}
            <strong>10 ft of bar</strong> in total.
          </li>
          <li>
            <strong>Nesting boxes:</strong> 10 birds ÷ 3.5, rounded up ={" "}
            <strong>3 boxes</strong>, sized for the standard hens so every
            bird can use every box.
          </li>
        </ul>
        <p>
          The closing point matters more than any single total: mixed flocks
          are summed group by group, not averaged. Averaging the two rates
          and applying one figure to all ten birds under-sizes the big hens —
          the very birds that need the room most. Summing takes one extra
          line of arithmetic and gets every group its proper share. The{" "}
          <Link href="/chicken-coop-size-calculator">
            Chicken Coop Size Calculator
          </Link>{" "}
          handles single-size flocks in one step; for a mix, run each group
          and add the results, exactly as above.
        </p>
      </GuideSection>

      <GuideSection
        num="09"
        label="Mistakes"
        title="The three sizing mistakes behind most cramped flocks"
        id="g1-mistakes-heading"
      >
        <p>
          <strong>Starting from a coop you like the look of.</strong> The
          most common route to a cramped flock is falling for a coop first,
          then working backwards to a flock that &ldquo;fits&rdquo; it —
          usually by quietly shrinking the per-hen rate until the sums come
          out. Start from the flock and work forwards instead; the coop is
          the answer, not the question.
        </p>
        <p>
          <strong>Sizing for the starter flock.</strong> Three pullets this
          spring have a way of becoming eight hens by next year, because
          keeping chickens is enjoyable and eggs are useful. A coop sized
          exactly for three is a second build waiting to happen. Size for
          the flock you will realistically have in two years, and the
          &ldquo;extra&rdquo; space simply makes the starter flock more
          comfortable in the meantime.
        </p>
        <p>
          <strong>Counting space the birds cannot use.</strong> Floor taken
          up by floor-standing nest boxes, the landing of an internal ramp,
          and feeder stations is not bird space — the flock cannot stand,
          scratch or dust-bathe on it. Measure the floor the birds can
          actually occupy, as the{" "}
          <Link href="/guides/nesting-box-size-guide">
            nesting box size guide
          </Link>{" "}
          explains for boxes, and a coop that looked adequate on the
          seller&rsquo;s dimensions often turns out a size too small.
        </p>
      </GuideSection>

      <FaqSection faqs={faqs} index="10" />

      <GuideSection
        num="11"
        label="Bottom line"
        title="The bottom line"
        id="g1-bottom-line-heading"
      >
        <p>
          The honest numbers are simple: 3.5 sq ft of coop and 10 sq ft of run
          per standard hen, about 1 ft of roost, and one nesting box per 3–4
          hens. Smaller breeds need less, heavy breeds need more, and seller
          claims need checking with one division sum. Run your own flock size
          through the{" "}
          <Link href="/chicken-coop-size-calculator">
            Chicken Coop Size Calculator
          </Link>{" "}
          before you buy or build anything, and you will only have to build
          once.
        </p>
      </GuideSection>

      <GuideCalcCards
        num="12"
        slugs={[
          "chicken-coop-size-calculator",
          "chicken-run-size-calculator",
          "nesting-box-calculator",
        ]}
      />
    </div>
  );
}
