import type { Metadata } from "next";
import Link from "next/link";
import { CirclePlus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import FaqSection from "@/components/FaqSection";
import PageHead from "@/components/PageHead";
import { GuideCalcCards, GuideSection } from "@/components/Guide";
import { ogImage, site } from "@/lib/site";
import { faqSchema, type Faq } from "@/lib/schema";

const PATH = "/guides/duck-run-size-guide";
const TITLE = "Duck Run Size Guide: How Much Run Space Per Duck?";
const DESC =
  "Ducks need at least 10 sq ft of run each, and 15 sq ft is the kinder figure: run sizes for 2 to 10 ducks, fencing heights, and the mud management that keeps a duck run alive.";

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
    q: "How much run space does a duck need?",
    a: "At least 10 sq ft per duck — the same minimum as a chicken — and 15 sq ft per duck is the kinder figure if the run is their whole outdoor life. Ducks graze, dabble and drill the ground with their bills, so a tight run turns to mud faster than a chicken run of the same size.",
  },
  {
    q: "How big should a run be for 4 ducks?",
    a: "At least 40 sq ft (for example 5 × 8 ft), and 60 sq ft (6 × 10 ft) is the better build. Put the water on the hardest, best-drained corner — ideally over gravel — because the splash zone becomes a permanent swamp by design.",
  },
  {
    q: "How tall should a duck run fence be?",
    a: "Most medium and heavy duck breeds barely fly, and a 2–3 ft fence contains them. Light breeds — runners, calls and Khaki Campbells among them — can flutter over that, so go to 4 ft or add a net. Height matters less for keeping ducks in than for keeping predators out: use welded mesh, not chicken wire, and cover the run where hawks or owls hunt.",
  },
  {
    q: "Do ducks need a pond in their run?",
    a: "No. Ducks need water deep enough to dunk their whole heads — to keep eyes and nostrils clean — and they love a small tub or pool to bathe in, but a pond is genuinely not required. Whatever water they get belongs on the best-drained patch of run you have.",
  },
  {
    q: "Why does my duck run turn to mud so fast?",
    a: "Ducks dabble and drill wet ground with their bills and carry water everywhere on their feet, so a duck run gets wetter and churns faster than a chicken run. The fixes that work are space (15 sq ft per duck, not 10), water placed over gravel or hard standing, and ground cover — a deep woodchip layer, or resting and rotating halves of the run so each side recovers.",
  },
  {
    q: "How big should a run be for 2 ducks?",
    a: "At least 20 sq ft at the 10 sq ft minimum — a 4 × 5 ft pen — and 30 sq ft (5 × 6 ft) at the kinder 15 sq ft rate. Two is the smallest honest flock, since ducks should never be kept singly, and even a pair needs its water corner on gravel and enough grass to rotate or rest if the ground is to survive.",
  },
  {
    q: "Can ducks and chickens share a run?",
    a: "Yes, if the run is sized for the ducks. Add the birds together and plan at the duck figures — 15 sq ft per duck and at least 10 per hen — because the shared ground will wear at the duck rate. Keep chicken roosts and duck sleeping corners separate in the house, put water where ducks can dunk without soaking the hens' feed, and watch that drakes do not harass hens.",
  },
  {
    q: "What is the best ground cover for a duck run?",
    a: "Deep woodchip is the workhorse: it absorbs splash, gives bills something legal to work through, and can be topped up as it rots down. Gravel belongs under and around the water, where nothing green will survive anyway. Bare soil is the worst surface of all — rotate halves of the run or rest sections so any cover, woodchip included, gets time to recover.",
  },
  {
    q: "Can a duck run be built on concrete or slabs?",
    a: "Yes, and near the water it is often the best surface you can give them. Hard standing drains, hoses down clean and never turns to mud, but ducks still need a softer area for resting and dabbling — deep woodchip or straw over part of the slabs. A fully hard run at the 15 sq ft rate, kept clean, beats a muddy grass run at the minimum.",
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
        crumb="Duck Guide"
        title="Duck Run Size Guide"
        lede="Duck houses get the planning attention, but ducks live their waking lives in the run — and a duck run fails differently from a chicken run. Here are its numbers."
      />

      <section className="section-block" aria-labelledby="g24-answer-heading">
        <p className="kicker" aria-hidden="true">
          <CirclePlus size={16} />
          <span>01</span>&nbsp;&nbsp;The numbers
        </p>
        <h2 id="g24-answer-heading">The short answer: 10 sq ft per duck, 15 if you can</h2>
        <p>
          The floor figure is the chicken standard —{" "}
          <strong>10 sq ft of run per duck</strong> — but ducks earn a
          correction chickens don&rsquo;t: they dabble, drill mud with their
          bills and turn a small run into a swamp faster than any hen. If the
          run is the ducks&rsquo; whole outdoor life, plan{" "}
          <strong>15 sq ft per duck</strong> and the ground has a chance of
          surviving the season.
        </p>
        <p>Run sizes by flock size:</p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Ducks</th>
                <th>Minimum run (10 sq ft each)</th>
                <th>Better run (15 sq ft each)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>2</td>
                <td>20 sq ft (e.g. 4 × 5 ft)</td>
                <td>30 sq ft (e.g. 5 × 6 ft)</td>
              </tr>
              <tr>
                <td>3</td>
                <td>30 sq ft (e.g. 5 × 6 ft)</td>
                <td>45 sq ft (e.g. 5 × 9 ft)</td>
              </tr>
              <tr>
                <td>4</td>
                <td>40 sq ft (e.g. 5 × 8 ft)</td>
                <td>60 sq ft (e.g. 6 × 10 ft)</td>
              </tr>
              <tr>
                <td>6</td>
                <td>60 sq ft (e.g. 6 × 10 ft)</td>
                <td>90 sq ft (e.g. 9 × 10 ft)</td>
              </tr>
              <tr>
                <td>8</td>
                <td>80 sq ft (e.g. 8 × 10 ft)</td>
                <td>120 sq ft (e.g. 10 × 12 ft)</td>
              </tr>
              <tr>
                <td>10</td>
                <td>100 sq ft (e.g. 10 × 10 ft)</td>
                <td>150 sq ft (e.g. 10 × 15 ft)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="table-note">
          House space is a separate number — about 4 sq ft of house floor per
          duck, covered in our{" "}
          <Link href="/guides/duck-house-size-guide">duck house size guide</Link>.
          The{" "}
          <Link href="/duck-coop-size-calculator">Duck Coop Size Calculator</Link>{" "}
          runs house and run together for any flock size, in feet or metres.
        </p>
      </section>

      <GuideSection
        num="02"
        label="Water & mud"
        title="The water goes on the hardest ground you have"
        id="g24-water-heading"
      >
        <p>
          Every duck run has a swamp; the only question is whether you chose
          where it is. Ducks need water deep enough to dunk their whole heads,
          and a tub to bathe in if you can manage it — a pond is not required.
          Place that water on the best-drained, hardest patch of the run,
          ideally over a gravel pad, as far from the house door as the layout
          allows. Splashing and dabbling will keep that corner permanently
          wet; the rest of the run can stay grass.
        </p>
        <p>
          The other two mud fixes are ground cover and rest. A deep woodchip
          layer over the busiest areas absorbs water and gives bills
          something legal to work on, and a run big enough to split in two —
          one half in use, one half resting — keeps ground cover alive twice
          as long. Most of the run problems in our{" "}
          <Link href="/guides/duck-coop-mistakes-beginners-make">
            duck coop mistakes guide
          </Link>{" "}
          trace back to water placed wherever it first landed.
        </p>
      </GuideSection>

      <GuideSection
        num="03"
        label="Fencing"
        title="Fencing: low for ducks, serious for predators"
        id="g24-fencing-heading"
      >
        <p>
          Containing ducks is the easy half. Medium and heavy breeds barely
          fly, and a 2–3 ft fence holds them; light breeds — runners, calls,
          Khaki Campbells — can flutter, so give them 4 ft or a net over the
          top. A gate you can carry a water tub through, opening outward,
          saves a daily wrestling match.
        </p>
        <p>
          The serious half faces outward. Welded mesh (½-inch hardware cloth
          on the lower half and any exposed side) beats chicken wire, which
          contains poultry but stops nothing determined. Bury the bottom edge
          or lay a flat mesh skirt around the perimeter against digging, and
          cover the run where hawks and owls hunt — ducks on open ground are
          an invitation. Build the fence for the predator, not the duck.
        </p>
      </GuideSection>

      <GuideSection
        num="04"
        label="Layout"
        title="Layout: shade, slope and the daily route"
        id="g24-layout-heading"
      >
        <p>
          Three layout choices decide whether a duck run is a pleasure.{" "}
          <strong>Shade</strong> over part of it — ducks overheat in full sun
          faster than hens do, and a shaded corner with the bath in it becomes
          the flock&rsquo;s headquarters. <strong>Slope</strong> — never site
          the run in the garden&rsquo;s natural puddle; a gentle fall away
          from the house door keeps the entrance usable. And{" "}
          <strong>the daily route</strong> — you will carry water across this
          run twice a day all winter, so the path from gate to water to house
          should be the driest line in it.
        </p>
        <p>
          Size the run to the flock you have, at the 15 sq ft figure if the
          garden allows it, and the run stops being the problem you apologise
          for. Ducks are the easiest poultry to house and the hardest to keep
          tidy outdoors — the run is where that tidiness is won or lost.
        </p>
      </GuideSection>

      <GuideSection
        num="05"
        label="Worked example"
        title="Worked example: six ducks on a sloping plot, fenced before they arrive"
        id="g24-example-heading"
      >
        <p>
          Take Jack, planning a first flock of six standard ducks — Welsh
          Harlequins — on a sloping plot behind his house, with the run
          fenced before the birds arrive. Start with the run, because ducks
          live in it. At the minimum the sum is 6 × 10 sq ft = 60 sq ft,
          but Jack plans at the kinder rate: 6 × 15 sq ft = 90 sq ft, laid
          out as 9 × 10 ft across the slope&rsquo;s drier top end.
        </p>
        <p>
          He splits that run across the middle, giving two halves of
          45 sq ft each, so one side can rest while the other is in use.
          The house follows from the floor rate for standard ducks:
          6 × 4 sq ft = 24 sq ft, built as 4 × 6 ft, with two ground-level
          nesting spots from 6 ÷ 4 = 1.5, rounded up — and no roost bars at
          all, because ducks sleep on the floor. Run any flock size through
          the{" "}
          <Link href="/duck-coop-size-calculator">
            Duck Coop Size Calculator
          </Link>{" "}
          and the house and run figures come back together.
        </p>
        <p>
          Finally, the water: one bathing tub on a gravel pad in the far
          corner of whichever half is in use, as far from the house door as
          the layout allows. That corner will be permanently wet by design;
          the remaining eighty-odd square feet stand a chance of staying
          grass through the season, and the resting half gets the weeks it
          needs to recover.
        </p>
      </GuideSection>

      <GuideSection
        num="06"
        label="Reasoning"
        title="Why ducks wear out a run faster than hens"
        id="g24-reasoning-heading"
      >
        <p>
          A chicken scratches; a duck excavates. Ducks dabble in wet
          ground, drill it with their bills hunting for invertebrates, and
          paddle water out of every container onto the surrounding soil, so
          each square foot of a duck run is worked harder and kept wetter
          than the same foot in a chicken run. The 10 sq ft minimum is
          borrowed from chickens; the 15 sq ft figure is the correction for
          how ducks actually use ground.
        </p>
        <p>
          The extra half as much again is not luxury — it is recovery time.
          Grass survives being grazed if the roots get rest, and soil
          drains if it is not churned daily. Spread six ducks over 90 sq ft
          instead of 60 and each patch takes a third less traffic, which is
          often the whole difference between a green run in September and a
          mud bath. Our{" "}
          <Link href="/guides/duck-house-size-guide">duck house size guide</Link>{" "}
          applies the same thinking to the indoor floor, where standard
          ducks get 4 sq ft each.
        </p>
        <p>
          Height, by contrast, buys a duck run almost nothing. Ducks live
          entirely at ground level and never roost, so a smaller run under
          a tall fence is still a small run. Spend the money on area,
          drainage and ground cover instead — the three things the ground
          itself will notice.
        </p>
      </GuideSection>

      <GuideSection
        num="07"
        label="Mistakes"
        title="Mistakes duck run keepers make in the first season"
        id="g24-mistakes-heading"
      >
        <p>
          The commonest mistake is building to the 10 sq ft minimum on
          grass and calling it finished: six ducks on 60 sq ft will strip
          and puddle it within one wet month. The second is placing the
          water wherever the tub first lands — usually beside the house
          door, the one spot that then becomes an impassable swamp on the
          daily route. Our{" "}
          <Link href="/guides/duck-coop-mistakes-beginners-make">
            duck coop mistakes guide
          </Link>{" "}
          traces most run failures back to that single placement.
        </p>
        <p>
          The third mistake is fencing for the ducks alone — a low fence of
          chicken wire that contains them happily and stops no fox, dog or
          badger at all. The fourth is a run with no shade and no rest:
          full sun all day, the same ground all season, until there is
          neither grass left nor anywhere cool to sit. The fifth is
          forgetting the human route, so every water change means carrying
          a full tub across the wettest corner of the run in wellingtons,
          twice a day, all winter.
        </p>
      </GuideSection>

      <FaqSection faqs={faqs} index="08" />

      <GuideSection
        num="09"
        label="Bottom line"
        title="The bottom line"
        id="g24-bottom-line-heading"
      >
        <p>
          Give every duck <strong>at least 10 sq ft of run, 15 if the run is
          their whole world</strong>, put the water on gravel at the far end,
          fence for predators rather than for the ducks, and cover or rest the
          ground before it gives up. Counted that way, a duck run stays green,
          the ducks stay busy, and the mud stays where you put it.
        </p>
      </GuideSection>

      <GuideCalcCards
        num="10"
        slugs={["duck-coop-size-calculator", "chicken-run-size-calculator"]}
      />
    </div>
  );
}
