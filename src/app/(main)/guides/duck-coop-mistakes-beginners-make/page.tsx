import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import FaqSection from "@/components/FaqSection";
import PageHead from "@/components/PageHead";
import { GuideCalcCards, GuideSection } from "@/components/Guide";
import { ogImage, site } from "@/lib/site";
import { faqSchema, type Faq } from "@/lib/schema";

const PATH = "/guides/duck-coop-mistakes-beginners-make";
const TITLE = "Duck Coop Mistakes Beginners Make (and How to Fix Them)";
const DESC =
  "Avoid the classic duck coop mistakes: chicken-sized space, roosts ducks never use, water inside, and poor ventilation. Duck numbers and simple fixes inside.";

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
    q: "How much space do ducks need in a coop and run?",
    a: "Plan on 4 sq ft of coop floor per standard duck — 3 sq ft for light breeds like Runners and Campbells, 5 sq ft for heavy breeds like Muscovy — plus 10 sq ft of run per duck as a minimum and 15 sq ft if you can manage it. Ducks are ground birds, so floor area matters more than height.",
  },
  {
    q: "Do ducks need roosting bars?",
    a: "No. Unlike chickens, ducks sleep on the floor on a bed of straw or shavings. Spend the coop budget on deep, dry bedding and floor space instead of perches — a low ramp is the only \"furniture\" most duck houses need.",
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
    a: "Yes, with adjustments. Ducks need extra floor space, ground-level sleeping areas, and much better ventilation because they bring in moisture and make wet messes. House them using the duck space figures rather than the chicken ones, and keep water stations outside the sleeping area.",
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
        crumb="Duck Coop Guide"
        title="Duck Coop Mistakes Beginners Make (and How to Fix Them)"
        lede="Most beginners do not design a duck coop."
      />

      <GuideSection
        num="01"
        label="Mistake 1"
        title="Mistake 1: Sizing the coop with chicken numbers"
        id="g4-mistake-1-heading"
      >
        <p>
          Most beginners do not design a duck coop. They buy or build a chicken
          coop, put ducks in it, and discover the differences one wet, smelly
          lesson at a time. Ducks are not waterproof chickens. They live
          entirely at ground level, they do not roost, they turn drinking water
          into a splash zone, and they produce wetter droppings than chickens —
          so a house that works beautifully for hens can fail ducks in a
          fortnight.
        </p>
        <p>
          This guide runs through the mistakes that cause almost all of that
          trouble, with the fixes and the numbers behind them. The figures are
          the ones the FlockCalc calculators use: 3 sq ft of coop floor per
          light duck breed, 4 sq ft per standard breed, and 5 sq ft per heavy
          breed, plus 10 sq ft of run per duck as a minimum and 15 sq ft
          recommended.
        </p>
        <p>
          A standard chicken needs 3.5 sq ft of coop floor. A standard duck
          needs 4 sq ft — and that comparison actually understates the gap,
          because of how the space is used. A chicken coop&rsquo;s usable area
          is helped by height: birds roost up on bars and lay in raised boxes,
          so the floor is not their whole world. Ducks use none of that. Every
          duck sleeps, lays, and shelters on the floor, so every square foot
          must be usable, flat floor.
        </p>
        <p>
          Undersized duck housing shows up as permanently damp, filthy bedding,
          because the same moisture lands on less floor and the birds are always
          standing in it. The fix is to size with duck figures from the start.
          The{" "}
          <Link href="/duck-coop-size-calculator">
            Duck Coop Size Calculator
          </Link>{" "}
          does ducks × space per duck for your breed size, with the run at both
          the minimum and recommended rates, so you can see the real footprint
          before you build. Our{" "}
          <Link href="/guides/duck-house-size-guide">
            duck house size guide
          </Link>{" "}
          then walks through the house itself — floor per duck, door height
          and bedding — in full.
        </p>
        <p>
          If ducks will share housing with chickens, use the duck figures for
          the shared floor. A mixed house sized by chicken rules is undersized
          for every duck in it.
        </p>
      </GuideSection>

      <GuideSection
        num="02"
        label="Mistake 2"
        title="Mistake 2: Building roosts and raised nest boxes"
        id="g4-mistake-2-heading"
      >
        <p>
          It is an easy mistake to make, because chicken coops come with perches
          and raised nest boxes as standard fittings, and a converted coop keeps
          them. Ducks ignore both. Unlike chickens, ducks sleep on the floor on
          a bed of straw or shavings — they need no roosting bars at all.
        </p>
        <p>
          Raised nest boxes fail the same way. Ducks need about one ground-level
          nesting spot per 4 ducks, and even then, many ducks ignore boxes
          entirely and lay in a scooped-out corner of the bedding. A quiet, dark
          corner with deep straw is usually all the encouragement they need.
        </p>
        <p>
          The fix costs nothing — it saves money. Spend the coop budget on deep,
          dry bedding and floor space instead of perches. A low ramp is the only
          &ldquo;furniture&rdquo; most duck houses need. If you have already
          bought a coop with perches, you do not need to rip them out; just know
          the birds will sleep underneath them, and plan bedding and cleaning
          around the floor, where your flock actually lives.
        </p>
      </GuideSection>

      <GuideSection
        num="03"
        label="Mistake 3"
        title="Mistake 3: Putting the water inside the sleeping area"
        id="g4-mistake-3-heading"
      >
        <p>
          This is the single wettest mistake a beginner can make. Ducks splash
          drinking water everywhere — it is how they keep their eyes, bills, and
          nostrils clean, and they do it enthusiastically and constantly. Put
          the drinker inside a small sleeping house and the bedding around it
          becomes a swamp, and swampy bedding grows mould and ammonia, which
          damages ducks&rsquo; lungs.
        </p>
        <p>
          The fix has two parts. First, keep water stations outside the sleeping
          area wherever your setup allows it — a rule experienced keepers follow
          even in shared chicken-and-duck housing. Second, understand what ducks
          actually need. Ducks must have water deep enough to dunk their whole
          head, because that is a health need, not a treat. But swimming water
          is enrichment, not a requirement: no duck needs a pond to be healthy.
          A sturdy bucket or small trough they cannot tip over covers the health
          need completely.
        </p>
        <p>
          That distinction also fixes the opposite mistake — assuming you cannot
          keep ducks without a pond. Get the house dry, the space right, and
          head-deep water sorted first. A pond, if it comes, is a bonus you add
          later, outside the coop.
        </p>
      </GuideSection>

      <GuideSection
        num="04"
        label="Mistake 4"
        title="Mistake 4: Skimping on ventilation because “ducks are hardy”"
        id="g4-mistake-4-heading"
      >
        <p>
          Ducks tolerate cold well, which tricks beginners into building them a
          tight, sealed box. Then the moisture problem arrives. Ducks breathe
          out a lot of moisture and splash water everywhere, so a duck house
          gets damp fast — faster than a chicken house of the same size with the
          same number of birds.
        </p>
        <p>
          Damp bedding grows mould and ammonia, and ammonia damages ducks&rsquo;
          lungs. The fix is generous high ventilation that does not blow
          directly on the birds: high vents move moist air out and keep the
          house dry without chilling the flock below. If your duck house smells
          strongly in the morning, that is a ventilation warning, not an
          unavoidable feature of duck keeping.
        </p>
      </GuideSection>

      <GuideSection
        num="05"
        label="Mistake 5"
        title="Mistake 5: Planning the run at the bare minimum — or not at all"
        id="g4-mistake-5-heading"
      >
        <p>
          The duck run figures are 10 sq ft per duck as a minimum and 15 sq ft
          per duck recommended. Beginners often plan to the minimum as if it
          were the target, or assume ducks that get &ldquo;some time out&rdquo;
          need hardly any run at all. Because ducks are wet, a small run
          degrades fast: the area around any water becomes mud, the mud spreads,
          and the birds end up living on the surface you were trying to avoid.
        </p>
        <p>
          Where you can, build to the recommended 15 sq ft per duck, and think
          about placement too — water at the far end of the run from the house
          door, on your best-draining ground, keeps the wettest zone away from
          the driest one. If space is tight, the minimum is a floor, not a goal,
          and everything else has to work harder to compensate. Compare options
          with the{" "}
          <Link href="/chicken-coop-size-calculator">
            Chicken Coop Size Calculator
          </Link>{" "}
          if you are deciding between a mixed flock and separate houses.
        </p>
      </GuideSection>

      <GuideSection
        num="06"
        label="Worked example"
        title="Worked example: 6 standard ducks, done right"
        id="g4-example-heading"
      >
        <p>
          Here is what the corrected setup looks like for the most common
          beginner flock — 6 standard-breed ducks.
        </p>
        <ul className="tight">
          <li>
            <strong>Coop floor:</strong> 6 × 4 sq ft = <strong>24 sq ft</strong>.
            A 4 × 6 ft house exactly meets it; a 4 × 8 ft house beats it and
            gives you dry standing room on cleaning day.
          </li>
          <li>
            <strong>Run:</strong> 6 × 10 sq ft = <strong>60 sq ft minimum</strong>,
            and 6 × 15 sq ft = <strong>90 sq ft recommended</strong>. That is the
            difference between a 6 × 10 ft run and a 9 × 10 ft run — not a huge
            build difference, but a large quality difference for wet birds on wet
            ground.
          </li>
          <li>
            <strong>Nesting:</strong> 6 ÷ 4, rounded up ={" "}
            <strong>2 ground-level nesting spots</strong> — two quiet corners
            with deep straw, not a bank of raised boxes.
          </li>
          <li>
            <strong>Roosts:</strong> none. Zero. The budget that would have
            bought perches goes on bedding instead.
          </li>
          <li>
            <strong>By breed size:</strong> the same 6 ducks as a light breed
            need 18 sq ft of coop (6 × 3 sq ft); as a heavy breed, 30 sq ft (6 ×
            5 sq ft). Breed size alone moves the house you need by 12 sq ft.
          </li>
        </ul>
        <p>
          Scale up and the pattern holds: 10 standard ducks need 40 sq ft of
          coop, 100 sq ft of run at minimum (150 recommended), and 3 nesting
          spots. Duck housing goes wrong through wrong assumptions, not hard
          maths.
        </p>
        <p>
          Not sure how many ducks your egg plans actually require in the first
          place? A laying duck hen averages about 4 eggs a week across the
          season, and the{" "}
          <Link href="/how-many-ducks-do-i-need">
            How Many Ducks Do I Need Calculator
          </Link>{" "}
          works backwards from your weekly egg target to the ducks, coop, and
          run you need — a far better order to plan in than building first and
          stocking to fill the space.
        </p>
      </GuideSection>

      <GuideSection
        num="07"
        label="Mistake 6"
        title="Mistake 6: Expecting duck eggs on a chicken schedule"
        id="g4-mistake-6-heading"
      >
        <p>
          A quieter mistake is planning the flock&rsquo;s egg supply as if ducks
          lay like hens. They do not: a laying duck hen averages about 4 eggs a
          week across the season — respectable, but seasonal. Size and stock the
          flock from the duck laying rate, not the chicken one, and the house
          you build will match the flock you actually need.
        </p>
      </GuideSection>

      <FaqSection faqs={faqs} index="08" />

      <GuideSection
        num="09"
        label="Bottom line"
        title="The bottom line"
        id="g4-bottom-line-heading"
      >
        <p>
          Every classic duck coop mistake comes from the same root: treating
          ducks as chickens that swim. Size by duck figures — 4 sq ft of floor
          per standard bird, run at 10 sq ft minimum and 15 recommended — skip
          the roosts, put ground-level straw corners in for laying, keep the
          water outside the sleeping area, and ventilate high and generously.
          Run your flock through the{" "}
          <Link href="/duck-coop-size-calculator">
            Duck Coop Size Calculator
          </Link>{" "}
          before you convert or build anything, and your ducks will never have
          to teach you these lessons the wet way.
        </p>
      </GuideSection>

      <GuideCalcCards
        num="10"
        slugs={[
          "duck-coop-size-calculator",
          "chicken-coop-size-calculator",
          "how-many-ducks-do-i-need",
        ]}
      />
    </div>
  );
}
