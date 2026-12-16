import type { Metadata } from "next";
import Link from "next/link";
import { CirclePlus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import FaqSection from "@/components/FaqSection";
import PageHead from "@/components/PageHead";
import { GuideCalcCards, GuideSection } from "@/components/Guide";
import { ogImage, site } from "@/lib/site";
import { faqSchema, type Faq } from "@/lib/schema";

const PATH = "/guides/chicken-roost-bar-guide";
const TITLE = "Chicken Roost Bars: Length, Height & Spacing Per Bird";
const DESC =
  "Chicken roost bars planned properly: about 1 ft of bar per bird, total lengths by flock size, the flat 2×4 perch, and why roosts sit above the nesting boxes.";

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
    q: "How high should roosting bars be?",
    a: "For standard hens, mount roosting bars about 2–4 ft (60–120 cm) off the coop floor — high enough to feel safe and to clear the nesting boxes, low enough to hop down from safely. Heavy breeds like Orpingtons and Brahmas do better lower, at about 18–24 inches, and very high roosts are a common cause of bumblefoot and leg injuries from hard landings.",
  },
  {
    q: "How far apart should roost bars be spaced?",
    a: "Space parallel roost bars about 12–15 inches apart, and keep the nearest bar about 12 inches from the wall, so tails clear the wall and birds on one bar are not within pecking reach of the next. If bars are tiered, offset each one so it is not directly above another — birds below should not sit under the droppings of birds above.",
  },
  {
    q: "How much roost space does a chicken need?",
    a: "Plan about 1 ft (30 cm) of roost bar per standard bird — 10 inches is the tight minimum and bantams need a little less. In summer hens spread out and use every inch; in winter they huddle and use half of it, but size for summer so nobody gets pushed off the end.",
  },
  {
    q: "How much roost do 20 chickens need?",
    a: "20 ft in total: 20 hens × about 1 ft each, about 6.1 m. In most coops that is built as three or four parallel bars of 5–7 ft, spaced 12–15 inches apart, or two longer bars with mid supports. The Nesting Box & Roost Calculator works out the total for any flock size.",
  },
  {
    q: "What is the best shape for a roost bar?",
    a: "A wide, flat-ish perch suits chicken feet best — a 2×4 laid flat (wide side up) or a rounded-corner plank about 2–4 inches wide lets them sit with toes flat and covered by feathers in winter, which prevents frostbitten toes. Thin round poles are the least comfortable option.",
  },
  {
    q: "Should roosts be higher than the nesting boxes?",
    a: "Yes. Chickens instinctively sleep at the highest comfortable point, so if the boxes are higher than the roosts, hens will sleep in the boxes — and dirty them overnight. Put roosts above box height and both problems disappear.",
  },
  {
    q: "How much roost do 12 hens need?",
    a: "12 ft in total: 12 hens × about 1 ft each, about 3.7 m. In most coops that is built as two 6 ft bars or one long bar with a mid support. The Nesting Box & Roost Calculator works it out for any flock size, alongside the nesting boxes.",
  },
  {
    q: "Can chickens share one long roost bar?",
    a: "Yes — one continuous bar is fine as long as its full length adds up to about 1 ft per bird and long spans are supported in the middle. Splitting the same length across two bars at the same height works equally well and fits shorter coops.",
  },
  {
    q: "How much roost do 6 hens need?",
    a: "6 ft in total — 6 hens × about 1 ft each (about 1.8 m). One bar along a 6 ft wall, or two 3 ft bars, covers it.",
  },
  {
    q: "Do bantams need less roost space?",
    a: "A little — about 8–10 inches per bird instead of 12, so a row of ten bantams needs roughly 8 ft of bar. The bar itself should still be wide and flat; small feet curl around thin poles just as uncomfortably.",
  },
  {
    q: "Should roost bars be removable?",
    a: "Yes, if you can manage it — lift-out bars make the weekly clean faster and let you check the bar ends and joints, which is where red mite hides during the day. A bar you can remove is a bar you will actually inspect.",
  },
  {
    q: "Why won't my hens use the roost?",
    a: "Usually height or habit: young birds take time to learn, and any flock will choose the nesting boxes if the boxes sit higher or feel safer. Check the boxes are below the bars, give pullets a lower starter bar, and lift persistent floor-sleepers onto the bar after dark for a few nights — most get the idea within a week.",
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
        crumb="Roost Bar Guide"
        title="Chicken Roost Bars: Length, Height & Spacing Per Bird"
        lede="About 1 ft (30 cm) of roost bar per bird, a wide flat perch, and roosts higher than the nesting boxes."
      />

      <section className="section-block" aria-labelledby="g8-length-heading">
        <p className="kicker" aria-hidden="true">
          <CirclePlus size={16} />
          <span>01</span>&nbsp;&nbsp;Roost length
        </p>
        <h2 id="g8-length-heading">How much roost length per chicken?</h2>
        <p>
          Floor space gets all the attention when people plan a coop, but the
          roost is where your flock spends half its life — every night,
          shoulder to shoulder, for years. Too little bar and the birds at the
          bottom of the pecking order get pushed off the end.
        </p>
        <p>
          Plan <strong>about 1 ft of roost bar per standard bird</strong>. Ten
          inches is the tight minimum, and bantams need a little less — but
          1 ft is the figure to design around, because hens do not use the
          bar the same way all year. In summer they spread out to cool down and
          use every inch you give them; in winter they huddle together and use
          half of it. Size for summer.
        </p>
        <p>The totals climb faster than most people expect:</p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Hens</th>
                <th>Total roost length</th>
                <th>In metres</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>4</td>
                <td>4 ft (48 in)</td>
                <td>about 1.2 m</td>
              </tr>
              <tr>
                <td>6</td>
                <td>6 ft (72 in)</td>
                <td>about 1.8 m</td>
              </tr>
              <tr>
                <td>8</td>
                <td>8 ft (96 in)</td>
                <td>about 2.4 m</td>
              </tr>
              <tr>
                <td>10</td>
                <td>10 ft (120 in)</td>
                <td>about 3.05 m</td>
              </tr>
              <tr>
                <td>12</td>
                <td>12 ft (144 in)</td>
                <td>about 3.7 m</td>
              </tr>
              <tr>
                <td>16</td>
                <td>16 ft (192 in)</td>
                <td>about 4.9 m</td>
              </tr>
              <tr>
                <td>20</td>
                <td>20 ft (240 in)</td>
                <td>about 6.1 m</td>
              </tr>
              <tr>
                <td>24</td>
                <td>24 ft (288 in)</td>
                <td>about 7.3 m</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="table-note">
          Read that table against your coop walls before you fall in love with
          a flock size. Ten hens need 10 ft of bar — two parallel bars
          in most coops — and twenty hens need 20 ft. Roost length, not
          floor area, is the quiet limit on a lot of coop plans. The{" "}
          <Link href="/nesting-box-calculator">
            Nesting Box &amp; Roost Calculator
          </Link>{" "}
          works the length out from your hen count.
        </p>
      </section>

      <GuideSection
        num="02"
        label="Layout"
        title="One long bar or several shorter ones?"
        id="g8-layout-heading"
      >
        <p>
          Total length is the requirement; how you split it is layout. Two bars
          are normal from about 10 hens up: the worked example used across this
          site is 12 hens needing 12 ft of roost, usually built as{" "}
          <strong>two 6 ft bars or one long bar with a mid support</strong>.
        </p>
        <p>
          <strong>Same level beats tiered.</strong> Birds all want the highest
          spot, so bars at one height end the nightly argument about who gets
          the top row. If you must tier bars, expect the top tier to fill and
          the lower ones to take the overflow.
        </p>
        <p>
          <strong>Never stack a bar directly above another.</strong> The birds
          on the lower bar spend the night under the droppings of the birds
          above. Offset tiered bars so each sits clear of the one above it, and
          keep bars far enough from the wall that a hen&rsquo;s tail and body
          sit comfortably.
        </p>
        <p>
          <strong>Spacing, in numbers:</strong> parallel bars sit about{" "}
          <strong>12–15 inches apart</strong>, and the closest bar sits about{" "}
          <strong>12 inches from the wall</strong>. Closer than that and tails
          brush the wall all night while birds on neighbouring bars peck at
          each other; wider is fine whenever the coop allows it.
        </p>
      </GuideSection>

      <GuideSection
        num="03"
        label="Bar shape"
        title="The shape of the bar: wide and flat wins"
        id="g8-shape-heading"
      >
        <p>
          A wide, flat-ish perch suits chicken feet best. The standard
          recommendation is a <strong>2×4 laid flat (wide side up)</strong>, or
          a rounded-corner plank about <strong>2–4 inches wide</strong>. On a
          perch like that a hen sits with her toes flat, and in winter her body
          feathers cover her toes completely — which is what prevents
          frostbitten toes on cold nights.
        </p>
        <p>
          Thin round poles are the least comfortable option: toes have to curl
          and grip all night, the top of the foot stays exposed to the cold,
          and the bird works to balance instead of resting. If your coop came
          with a round roost, swapping it for a flat plank is a ten-minute job
          the flock will notice immediately. Round the sharp corners of the
          plank so the edge does not dig into the foot, and keep the surface
          smooth enough to clean but not polished slippery.
        </p>
      </GuideSection>

      <GuideSection
        num="04"
        label="Height"
        title="How high should roosting bars be?"
        id="g8-height-heading"
      >
        <p>
          The working range for standard hens is{" "}
          <strong>about 2–4 ft (60–120 cm) off the floor</strong>. Heavy
          breeds — Orpingtons, Brahmas and other big, less athletic birds —
          should roost lower, at about <strong>18–24 inches</strong>, because
          every morning&rsquo;s jump down lands on their feet and legs;
          repeated hard landings from height are a classic route to
          bumblefoot. Bantams are light and agile and handle the top of the
          standard range happily, especially with a hop step or lower
          staging bar.
        </p>
        <p>
          Chickens instinctively sleep at the highest comfortable point in the
          coop. That instinct sets the one hard height rule:{" "}
          <strong>roosts must sit higher than the nesting boxes.</strong> If
          the boxes are higher than the roosts — or simply look like the best
          sleeping spot — hens will sleep in them, and a hen that sleeps in a
          box fouls it all night. Put the roosts above box height and both
          problems disappear.
        </p>
        <p>
          Beyond that rule, height is about access. Hens need to reach the bar
          without a vertical takeoff in a confined space, and heavy breeds in
          particular should not be launching themselves down from a great
          height every morning — a bar the flock can hop up to in one or two
          stages suits most backyard coops. Height and length meet in the coop
          floor underneath: the flock needs its floor space as well (3.5 sq ft
          per standard hen, the figure the{" "}
          <Link href="/chicken-coop-size-calculator">
            Chicken Coop Size Calculator
          </Link>{" "}
          uses), and most of the night&rsquo;s droppings land in one strip
          under the bars.
        </p>
      </GuideSection>

      <GuideSection
        num="05"
        label="Worked example"
        title="Worked example: roosting a flock of 12"
        id="g8-example-heading"
      >
        <p>Twelve standard hens, the full nighttime plan:</p>
        <ul className="tight">
          <li>
            <strong>Total roost:</strong> 12 × 1 ft ={" "}
            <strong>12 ft</strong> (about 3.7 m)
          </li>
          <li>
            <strong>Layout:</strong> two 6 ft bars side by side, same height,
            offset from the wall — or one 12 ft bar with a mid support
          </li>
          <li>
            <strong>Bar:</strong> 2×4 laid flat, wide side up, corners rounded
          </li>
          <li>
            <strong>Height:</strong> bars above the top of the nesting box row
            (4 boxes for 12 hens, at one box per 3–4 hens)
          </li>
          <li>
            <strong>The check:</strong> if the coop only offers 8 ft of roost
            wall, it honestly fits about 8 hens at night — whatever the
            floor area says
          </li>
        </ul>
        <p>
          That last check is the most useful idea in this guide. Floor space is
          easy to over-read; roost length is measured in one glance, and it
          never lies about how many birds can sleep in the coop.
        </p>
      </GuideSection>

      <GuideSection
        num="06"
        label="Mistakes"
        title="Common roost mistakes"
        id="g8-mistakes-heading"
      >
        <p>
          <strong>Sizing for the winter huddle.</strong> The flock bunched
          tightly in January makes 6 inches a bird look generous. The same
          flock in July spreads out and fights over the ends. Always size at
          about 1 ft per bird.
        </p>
        <p>
          <strong>Round poles because they look natural.</strong> A backyard
          hen given the choice takes the flat bar — toes flat, covered by
          feathers, no gripping all night. The 2×4 laid flat is the standard
          for a reason.
        </p>
        <p>
          <strong>Roosts lower than the boxes.</strong> You will not out-train
          the instinct to sleep high. If hens are sleeping in the boxes, the
          boxes are winning the height contest — raise the roosts.
        </p>
        <p>
          <strong>One bar, too short, for a growing flock.</strong> When you
          add birds, add bar first — about 1 ft per new hen — or the
          lowest-ranking birds sleep on the floor and in the boxes.
        </p>
        <p>
          <strong>Forgetting the mid support.</strong> A 10 ft bar sags. Long
          spans need a support in the middle, and your heaviest hen will test
          it nightly.
        </p>
      </GuideSection>

      <GuideSection
        num="07"
        label="Reasoning"
        title="Why the allowance is a foot: the settled hen"
        id="g8-reasoning-heading"
      >
        <p>
          The foot is not a round number chosen for tidy maths. Twelve
          inches is roughly the body width of a settled hen, tail included —
          the space one bird actually occupies once she has shuffled,
          fluffed out and gone still for the night. Measure a sleeping flock
          and that is the unit you are counting in.
        </p>
        <p>
          Hens choose to sit touching, and on a cold night they close right
          up. But the allowance buys the <em>option</em> of a gap, and the
          option is what matters. In heat, a hen cools herself by lifting her
          wings slightly away from her body and letting air move under them —
          and that takes elbow room the winter huddle never shows. A bar
          sized from a January photograph leaves a July flock with nowhere to
          spread, which is why the planning figure comes from the bird at her
          widest, not her most compact.
        </p>
        <p>
          The pecking order eats bar too. A low-ranking hen does not settle
          flank-to-flank with a hen who pecks her; she keeps about a
          peck&rsquo;s length of polite distance, and that distance comes out
          of the same measured bar. The ends are worth less than the middle
          as well — a bird at the very end has a neighbour on one side and a
          drop on the other, and the flock knows it. So the usable bar is
          always a little less than the measured bar, however carefully you
          fit it.
        </p>
        <p>
          Put those three together — body width, cooling room, and social
          spacing — and the foot stops looking generous. It is the measured
          width of the bird plus the small margin of social space around her,
          and it sits inside the same honest sizing as the floor and run
          figures in our{" "}
          <Link href="/guides/how-much-space-do-chickens-really-need">
            guide to how much space chickens really need
          </Link>
          . Shave the roost and you have not saved space; you have spent the
          margin the birds were going to use.
        </p>
      </GuideSection>

      <FaqSection faqs={faqs} index="08" />

      <GuideSection
        num="09"
        label="Bottom line"
        title="The bottom line"
        id="g8-bottom-line-heading"
      >
        <p>
          Roost planning is three rules: about 1 ft of bar per bird, a wide flat
          perch (a 2×4 laid flat is the standard), and bars set higher than the
          nesting boxes. Check the total length against your coop wall before
          you settle the flock size — 12 hens need 12 ft of bar, and the wall
          does not negotiate. Get your flock&rsquo;s roost length and box count
          in one go from the{" "}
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
