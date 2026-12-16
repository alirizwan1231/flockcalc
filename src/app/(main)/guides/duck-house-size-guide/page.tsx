import type { Metadata } from "next";
import Link from "next/link";
import { CirclePlus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import FaqSection from "@/components/FaqSection";
import PageHead from "@/components/PageHead";
import { GuideCalcCards, GuideSection } from "@/components/Guide";
import { ogImage, site } from "@/lib/site";
import { faqSchema, type Faq } from "@/lib/schema";

const PATH = "/guides/duck-house-size-guide";
const TITLE = "Duck House Size Guide: How Much Space Per Duck?";
const DESC =
  "A standard duck needs 4 sq ft of house floor — 3 sq ft for light breeds, 5 for heavy. House sizes for 2 to 10 ducks, door height, bedding and the no-roost rule.";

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
    q: "How much space do ducks need per duck?",
    a: "Plan on 4 sq ft of house floor per standard duck — 3 sq ft for light breeds like Runners and Campbells, 5 sq ft for heavy breeds like Muscovies and Pekins. That is the house only; add at least 10 sq ft of run per duck on top.",
  },
  {
    q: "How big should a duck house be for 6 ducks?",
    a: "Six standard ducks need 24 sq ft of floor at 4 sq ft per duck, which makes a 4 × 6 ft house the natural build. As heavy breeds they would need 30 sq ft; as light breeds, 18 sq ft.",
  },
  {
    q: "How tall should a duck house and its door be?",
    a: "Ducks are ground birds, so the house needs working height, not flying height: about 3–4 ft of internal height is plenty for the birds and lets you reach in to clean. The pop door wants to be roughly 18–24 inches (45–60 cm) tall and at floor level or up a low ramp — ducks are poor climbers.",
  },
  {
    q: "Do ducks need roosts or raised nest boxes in their house?",
    a: "No. Ducks sleep on the floor on deep bedding and lay at floor level, often in a scooped corner of straw rather than a box. Spend the money a chicken coop puts into roosts on floor space and bedding instead.",
  },
  {
    q: "Can I use chicken coop sizes for a duck house?",
    a: "Not directly. A standard chicken is planned at 3.5 sq ft of coop floor and gets part of its living space up on roosts and in raised boxes; a standard duck needs 4 sq ft and uses none of the vertical space. A house sized by chicken rules is undersized for ducks — our duck coop mistakes guide covers the other differences.",
  },
  {
    q: "How big should a duck house be for 10 ducks?",
    a: "Ten standard ducks need 40 sq ft of floor at 4 sq ft per duck — a 4 × 10 ft or 5 × 8 ft house. Light breeds need 30 sq ft at 3 sq ft each, and heavy breeds 50 sq ft at 5 sq ft each. Add the run on top: 100 sq ft at the 10 sq ft minimum per duck, 150 sq ft at the recommended 15.",
  },
  {
    q: "How much run space do 6 ducks need?",
    a: "At least 60 sq ft — 6 ducks × 10 sq ft minimum each — and 90 sq ft if you can manage the recommended 15 sq ft per duck, for example a 6 × 15 ft run. That is outdoor space on top of the 24 sq ft house six standard ducks sleep in. Ducks spend their active hours outside, so the run matters as much as the house.",
  },
  {
    q: "How many nesting spaces do ducks need?",
    a: "Plan on one nesting space per 4 ducks, at floor level: 4 ducks need 1, 6 ducks need 2 (6 ÷ 4 = 1.5, rounded up), and 10 ducks need 3. A nesting space for a duck is not a raised box — it is a quiet corner of deep straw the hens can scoop into a hollow themselves.",
  },
  {
    q: "How many ducks fit in a 4×6 ft house?",
    a: "A 4 × 6 ft house has 24 sq ft of floor. At the standard rate of 4 sq ft per duck that is 6 ducks. Light breeds at 3 sq ft each fit 8, while heavy breeds at 5 sq ft each fit only 4 — five heavy ducks would need 25 sq ft, just over what the house offers. Breed decides the count, not the label on the building.",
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
        crumb="Duck Housing Guide"
        title="Duck House Size: Space Per Duck"
        lede="Ducks live their whole indoor life on the floor — no roosts, no raised boxes, nowhere off the ground. That makes the house a pure floor-space question, and here is the arithmetic."
      />

      <section className="section-block" aria-labelledby="g19-answer-heading">
        <p className="kicker" aria-hidden="true">
          <CirclePlus size={16} />
          <span>01</span>&nbsp;&nbsp;The numbers
        </p>
        <h2 id="g19-answer-heading">The short answer: 4 sq ft of floor per duck</h2>
        <p>
          A standard duck needs <strong>4 sq ft of house floor</strong>.
          Light breeds (Indian Runners, Campbells) manage on 3 sq ft, and
          heavy breeds (Muscovy, Pekin) want 5 sq ft. The house is for
          sleeping, laying and bad-weather shelter — ducks spend their active
          hours outside, so the run is a separate figure on top.
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Ducks</th>
                <th>Light breeds (3 sq ft)</th>
                <th>Standard (4 sq ft)</th>
                <th>Heavy breeds (5 sq ft)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>2 ducks</td>
                <td>6 sq ft</td>
                <td>8 sq ft</td>
                <td>10 sq ft</td>
              </tr>
              <tr>
                <td>4 ducks</td>
                <td>12 sq ft</td>
                <td>16 sq ft</td>
                <td>20 sq ft</td>
              </tr>
              <tr>
                <td>6 ducks</td>
                <td>18 sq ft</td>
                <td>24 sq ft</td>
                <td>30 sq ft</td>
              </tr>
              <tr>
                <td>10 ducks</td>
                <td>30 sq ft</td>
                <td>40 sq ft</td>
                <td>50 sq ft</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="table-note">
          House floor only, at the rates the{" "}
          <Link href="/duck-coop-size-calculator">
            Duck Coop Size Calculator
          </Link>{" "}
          uses. Add run space at 10 sq ft per duck minimum, 15 sq ft
          recommended.
        </p>
      </section>

      <GuideSection
        num="02"
        label="Doors & height"
        title="Door height, and why there are no roosts"
        id="g19-door-heading"
      >
        <p>
          Because ducks never leave the ground, a duck house is designed
          differently from a chicken coop. The pop door should sit at floor
          level or at the top of a low, grippy ramp, and stand roughly 18–24
          inches (45–60 cm) tall — ducks are wide, ground-hugging birds and
          poor climbers, so a high chicken-style pop hole with a steep ladder
          is a daily obstacle course. Internal height of about 3–4 ft is all
          the birds need; any extra is for your comfort when cleaning, which
          is a legitimate reason to build taller.
        </p>
        <p>
          Skip the fittings chickens need. No roost bars — ducks sleep on the
          floor. No raised nest boxes — ducks lay at floor level, usually in
          a corner they scoop out of the bedding themselves. A house that
          copies a chicken coop wastes money on furniture the flock will
          never touch; our{" "}
          <Link href="/guides/duck-coop-mistakes-beginners-make">
            duck coop mistakes guide
          </Link>{" "}
          works through the full list of chicken habits to unlearn.
        </p>
      </GuideSection>

      <GuideSection
        num="03"
        label="Bedding"
        title="Bedding: the wet half of the calculation"
        id="g19-bedding-heading"
      >
        <p>
          Ducks are wet birds. They splash drinking water, their droppings
          are far wetter than chickens&rsquo;, and all of it lands on the
          house floor. That is why the 4 sq ft rate is a floor, not a
          suggestion: the same moisture spread over less floor means bedding
          that is permanently damp, and damp bedding grows the mould and
          ammonia that damage ducks&rsquo; lungs.
        </p>
        <p>
          Plan the bedding as part of the build: a deep bed of straw or
          shavings you can top up and fork out easily, water stations kept
          outside the sleeping area, and generous high ventilation that moves
          moist air out without blowing on the birds. If the house will also
          hold chickens, size the shared floor by the duck figures — the{" "}
          <Link href="/how-many-ducks-do-i-need">
            How Many Ducks Do I Need Calculator
          </Link>{" "}
          helps you land on the flock size before you commit to a footprint.
        </p>
      </GuideSection>

      <GuideSection
        num="04"
        label="House vs run"
        title="The house is only half the space"
        id="g19-run-heading"
      >
        <p>
          Every figure above is sleeping-and-shelter space. For the hours
          ducks are awake they need outdoor room: at least 10 sq ft of run
          per duck, and 15 sq ft if you can manage it — six ducks therefore
          want 60–90 sq ft outside their 24 sq ft house. Ducks do not need a
          pond in that run; water deep enough to dunk a whole head covers the
          health requirement, and a kiddie pool is enrichment, not
          infrastructure.
        </p>
      </GuideSection>

      <GuideSection
        num="05"
        label="Worked example"
        title="Worked example: six standard ducks, house and run together"
        id="g19-example-heading"
      >
        <p>
          Take the commonest starting flock: six standard laying ducks on
          a garden plot, with the house and run planned as one job. The
          floor sum is 6 × 4 sq ft = 24 sq ft, so the house is the natural
          4 × 6 ft build. Note what the same six birds would need at the
          other rates before you commit to a breed: light breeds would
          need 6 × 3 = 18 sq ft, and heavy breeds 6 × 5 = 30 sq ft — the
          breed choice moves the building, not just the feed bill.
        </p>
        <p>
          The run is a separate sum: 6 × 10 sq ft = 60 sq ft at the
          minimum, and 6 × 15 = 90 sq ft at the recommended rate, laid out
          as a 6 × 15 ft pen beside the house. Inside, the fittings list
          is short by design. Roost length is zero — ducks sleep on the
          floor. Nesting comes from 6 ÷ 4 = 1.5, rounded up to 2
          floor-level spaces in quiet corners of deep straw. The door
          stands 18–24 inches tall at floor level, and the house itself
          runs 3–4 ft high inside.
        </p>
        <p>
          Check the whole plan in the{" "}
          <Link href="/duck-coop-size-calculator">
            Duck Coop Size Calculator
          </Link>{" "}
          before you build: 24 sq ft of house, 90 sq ft of run, two nests,
          no roosts, and a deep bed of straw over the whole floor. That is
          the complete specification — a duck house really is that short a
          list, done properly.
        </p>
      </GuideSection>

      <GuideSection
        num="06"
        label="Reasoning"
        title="Why duck space is all floor, and why the run rate is higher"
        id="g19-reasoning-heading"
      >
        <p>
          Chicken figures hide part of the flock&rsquo;s living space in
          the air: roosts lift birds off the floor at night and raised
          boxes take laying out of the traffic. Ducks use none of it.
          Every duck in the house is on the floor, all night, every night —
          which is why a standard duck is planned at 4 sq ft against a
          standard hen&rsquo;s 3.5, and why copying a chicken footprint
          undersizes a duck house before a single bird moves in.
        </p>
        <p>
          The run rates follow from the same ground-level life, plus
          water. Ducks dabble, splash and turn damp ground into mud faster
          than chickens scratch it dry, so the minimum of 10 sq ft per
          duck is exactly that — a minimum. The recommended 15 sq ft is
          the rate at which ground survives a wet month: six ducks on
          90 sq ft rest their land by moving around it, while six ducks on
          60 sq ft stand in the same metre of mud daily.
        </p>
        <p>
          Moisture is also why the floor rate cannot be shaved. A
          duck&rsquo;s droppings are mostly water; spread over less floor,
          the same water makes bedding that never dries, and damp bedding
          is where breathing problems start. The square feet are, in
          effect, drying area.
        </p>
      </GuideSection>

      <GuideSection
        num="07"
        label="Mistakes"
        title="Mistakes duck keepers make when sizing the house"
        id="g19-mistakes-heading"
      >
        <p>
          The first mistake is the converted chicken coop, complete with a
          high pop hole and a steep ladder. Ducks are poor climbers; a
          door they have to climb to is a door the lowest bird uses last
          and least, and in a rush some will sleep outside instead. Fit a
          floor-level door 18–24 inches tall, or a low, grippy ramp. The
          second mistake is paying for fittings the flock ignores — roost
          bars and raised nest boxes bought, built and never touched,
          while the floor they stand on stays too small. Our{" "}
          <Link href="/guides/duck-coop-mistakes-beginners-make">
            duck coop mistakes guide
          </Link>{" "}
          lists the rest of the chicken habits worth unlearning.
        </p>
        <p>
          The third is sizing heavy breeds at the standard rate. Six
          Pekins or Muscovies in the 24 sq ft house built for six standard
          ducks are living at 4 sq ft each when they need 5 — a 30 sq ft
          house. The fourth is keeping drinking water inside the sleeping
          area: ducks splash a surprising share of it, the bedding soaks
          it up overnight, and the dry floor you paid for in square feet
          is lost to a puddle you added yourself.
        </p>
        <p>
          The last is counting a pond or pool as run space. Swimming water
          is enrichment; the run figure — 10 sq ft per duck minimum,
          15 recommended — is land the flock can walk, graze and rest on.
        </p>
      </GuideSection>

      <FaqSection faqs={faqs} index="08" />

      <GuideSection
        num="09"
        label="Bottom line"
        title="The bottom line"
        id="g19-bottom-line-heading"
      >
        <p>
          Size a duck house at <strong>4 sq ft of floor per standard duck</strong>{" "}
          — 3 sq ft for light breeds, 5 for heavy — with a floor-level door
          about 18–24 inches tall, deep dry bedding, and no roosts or raised
          boxes at all. Six ducks in a 4 × 6 ft house, with 60–90 sq ft of
          run outside it, is the setup that stays dry, calm and easy to
          clean.
        </p>
      </GuideSection>

      <GuideCalcCards
        num="10"
        slugs={[
          "duck-coop-size-calculator",
          "how-many-ducks-do-i-need",
          "chicken-coop-size-calculator",
        ]}
      />
    </div>
  );
}
