import type { Metadata } from "next";
import Link from "next/link";
import { CirclePlus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import FaqSection from "@/components/FaqSection";
import PageHead from "@/components/PageHead";
import { GuideCalcCards, GuideSection } from "@/components/Guide";
import { ogImage, site } from "@/lib/site";
import { faqSchema, type Faq } from "@/lib/schema";

const PATH = "/guides/brooder-setup-week-by-week-checklist";
const TITLE = "Brooder Setup: A Week-by-Week Checklist for Chicks";
const DESC =
  "Brooder setup made simple: space and heat for every week from hatch to week 6 for chicken and quail chicks, with checklists and a worked 10-chick example.";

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
    q: "How much brooder space do chicks need?",
    a: "Chicken chicks need about 0.5 sq ft each in week 1, growing to 1 sq ft each by weeks 4–6. Quail chicks need about half that: 0.25 sq ft rising to 0.5 sq ft. Too little space shows up fast as feather-pecking and uneven growth.",
  },
  {
    q: "What temperature should a brooder be?",
    a: "Start at 95 °F (35 °C) at chick height under the lamp for week 1, then drop about 5 °F each week to 70 °F by week 6, when feathered chicks handle normal room temperature. Heat only part of the brooder so chicks can move away to cool down.",
  },
  {
    q: "How do I tell if chicks are too hot or too cold?",
    a: "Watch the birds, not just the thermometer. Chicks huddled in a pile directly under the lamp are cold; chicks pressed against the far edges, panting, are too hot. Evenly spread chicks that wander, eat, and sleep in loose groups are at the right temperature.",
  },
  {
    q: "When can chicks leave the brooder?",
    a: "When they are fully feathered — around 6 weeks for most chicken breeds — and night temperatures are not far below what they have been weaned to (about 70 °F). Quail chicks feather faster and are usually ready at 4–5 weeks, going straight into their adult cage setup.",
  },
  {
    q: "What makes a good brooder box?",
    a: "Draft-free walls about 18 inches high, a non-slip floor — paper towels over bedding for the first days so chicks find food, not shavings — and no square corners, where chicks pile and smother. A big tote, stock tank, or appliance box all work if the size is right.",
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
        crumb="Brooder Guide"
        title="Brooder Setup: A Week-by-Week Checklist for Chicks"
        lede="A brooder has one job: to stand in for a hen for the first few weeks of a chick's life."
      />

      <GuideSection
        num="01"
        label="Setup"
        title="Before the chicks arrive: the setup checklist"
        id="g5-setup-heading"
      >
        <p>
          A brooder has one job: to stand in for a hen for the first few weeks
          of a chick&rsquo;s life. It must provide warmth the chicks can move
          toward or away from, enough floor space for fast-growing birds, clean
          water, food they can find, and a floor they do not slip on. None of
          that is complicated — but all of it changes week by week, which is
          where beginners get caught out. The brooder that was perfect on day
          one is cramped by week four.
        </p>
        <p>
          This checklist plans the whole six weeks in advance, using the same
          figures as the FlockCalc brooder planner: chicken chicks start at 0.5
          sq ft each and grow to 1 sq ft by weeks 4–6; quail chicks start at
          0.25 sq ft and grow to 0.5 sq ft. Heat starts at 95 °F (35 °C) in week
          1 and drops about 5 °F a week to 70 °F (21 °C) by week 6.
        </p>
        <p>
          Set the brooder up and run it before hatch day, not while chicks are
          peeping in a box beside you. You need:
        </p>
        <ul className="tight">
          <li>
            <strong>
              A draft-free container with walls about 18 inches high.
            </strong>{" "}
            A big plastic tote, a stock tank, or a cardboard appliance box all
            work if the size is right. Avoid square corners in small pens —
            corners are where chicks pile and smother, so round them off with a
            curve of cardboard.
          </li>
          <li>
            <strong>A non-slip floor.</strong> Put paper towels over the bedding
            for the first days so chicks find food, not shavings — newly hatched
            birds peck at whatever is underfoot, and you want their first meals
            to be feed.
          </li>
          <li>
            <strong>Heat on one side only.</strong> A lamp or heat source
            covering part of the brooder, never all of it, so chicks can move
            away to cool down.
          </li>
          <li>
            <strong>A thermometer at chick height</strong>, under the heat
            source, so you measure the temperature the chicks actually feel.
          </li>
          <li>
            <strong>Water and feed ready</strong>, with the heat already running
            so the floor is at temperature when the chicks go in.
          </li>
        </ul>
        <p>
          Timing note: if you hatched these chicks yourself, work out hatch day,
          candling day, and lockdown day from the date you set the eggs with the{" "}
          <Link href="/hatch-date-calculator">Hatch Date Calculator</Link> —
          chickens take 21 days, quail 18, ducks 28 — so the brooder is warm and
          waiting on the right date.
        </p>
      </GuideSection>

      <section className="section-block" aria-labelledby="g5-table-heading">
        <p className="kicker" aria-hidden="true">
          <CirclePlus size={16} />
          <span>02</span>&nbsp;&nbsp;Master table
        </p>
        <h2 id="g5-table-heading">The master table: space and heat, weeks 1 to 6</h2>
        <p>
          Everything below comes from this one table. Space is per chick;
          multiply by your chick count for that week&rsquo;s total.
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Week</th>
                <th>Heat under lamp</th>
                <th>Chicken space per chick</th>
                <th>Quail space per chick</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>95 °F (35 °C)</td>
                <td>0.5 sq ft</td>
                <td>0.25 sq ft</td>
              </tr>
              <tr>
                <td>2</td>
                <td>90 °F (32 °C)</td>
                <td>0.75 sq ft</td>
                <td>0.3 sq ft</td>
              </tr>
              <tr>
                <td>3</td>
                <td>85 °F (29 °C)</td>
                <td>0.75 sq ft</td>
                <td>0.4 sq ft</td>
              </tr>
              <tr>
                <td>4</td>
                <td>80 °F (27 °C)</td>
                <td>1 sq ft</td>
                <td>0.5 sq ft</td>
              </tr>
              <tr>
                <td>5</td>
                <td>75 °F (24 °C)</td>
                <td>1 sq ft</td>
                <td>0.5 sq ft</td>
              </tr>
              <tr>
                <td>6</td>
                <td>70 °F (21 °C)</td>
                <td>1 sq ft</td>
                <td>0.5 sq ft</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="table-note">
          The final row is the one to build for: your brooder, or the upgrade
          you move chicks into, must deliver the week 6 total for your whole
          group. Get your own totals from the{" "}
          <Link href="/brooder-planner">Brooder Size Calculator</Link> — enter
          chick count and species for every week&rsquo;s floor area alongside
          the heat schedule.
        </p>
      </section>

      <GuideSection
        num="03"
        label="Week 1"
        title="Week 1: 95 °F, and watch them settle"
        id="g5-week-1-heading"
      >
        <p>
          Space: 0.5 sq ft per chicken chick; 0.25 sq ft per quail chick. Heat:
          95 °F (35 °C) at chick height under the lamp.
        </p>
        <ul className="tight">
          <li>
            Move chicks in once the floor under the heat is at temperature.
          </li>
          <li>
            Show each chick the water — a gentle dip of the beak tells it where
            drinking happens.
          </li>
          <li>
            Keep feed where they stumble across it: on the paper towels at
            first, then in a feeder once they are eating confidently.
          </li>
          <li>
            Learn the behaviour check on day one: chicks huddled under the lamp
            are cold; chicks pressed against the far edges, panting, are too
            hot; evenly spread chicks that wander, eat, and sleep in loose
            groups are right.
          </li>
        </ul>
      </GuideSection>

      <GuideSection
        num="04"
        label="Week 2"
        title="Week 2: first space increase for chickens"
        id="g5-week-2-heading"
      >
        <p>
          Space: chicken chicks rise to 0.75 sq ft each; quail chicks to 0.3 sq
          ft each. Heat: down to 90 °F (32 °C).
        </p>
        <ul className="tight">
          <li>
            Raise the lamp or reduce the heat to hit the new temperature — do
            not assume last week&rsquo;s setting has drifted down on its own.
          </li>
          <li>
            Chicken chicks need half as much space again as last week. If your
            starter box was sized exactly to week 1, this is your first upgrade
            moment: move them to the bigger pen now rather than when problems
            appear.
          </li>
          <li>
            Too little space shows up fast as a brooder that gets dirty faster
            than you can clean it. If you are cleaning constantly, check the
            maths before you blame the bedding.
          </li>
        </ul>
      </GuideSection>

      <GuideSection
        num="05"
        label="Week 3"
        title="Week 3: feathers start, pecking can too"
        id="g5-week-3-heading"
      >
        <p>
          Space: chicken chicks stay at 0.75 sq ft each; quail chicks rise to
          0.4 sq ft each. Heat: down to 85 °F (29 °C).
        </p>
        <ul className="tight">
          <li>
            Watch for feather-pecking and uneven growth — classic signs that
            space is tight, as weaker chicks get pushed from feed and heat.
          </li>
          <li>
            Keep checking behaviour over the thermometer: the flock&rsquo;s
            distribution across the floor overrules the dial every time.
          </li>
        </ul>
      </GuideSection>

      <GuideSection
        num="06"
        label="Week 4"
        title="Week 4: full space for chickens, quail nearly there"
        id="g5-week-4-heading"
      >
        <p>
          Space: chicken chicks reach 1 sq ft each and stay there; quail chicks
          reach 0.5 sq ft each, their final figure. Heat: down to 80 °F (27 °C).
        </p>
        <ul className="tight">
          <li>
            Your chicken brooder is now at its final size for the remaining
            weeks. If you planned the box from the week 6 row of the table,
            nothing changes. If you did not, this is the non-negotiable upgrade
            week.
          </li>
          <li>
            Feed use climbs from here as the birds grow. The{" "}
            <Link href="/chicken-feed-calculator">
              Chicken Feed Calculator
            </Link>{" "}
            uses about 0.08 lb per chick per day for birds up to 6 weeks, before
            they step up to the grower rate.
          </li>
        </ul>
      </GuideSection>

      <GuideSection
        num="07"
        label="Week 5"
        title="Week 5: heat nearly off, quail nearly out"
        id="g5-week-5-heading"
      >
        <p>
          Space: unchanged — 1 sq ft per chicken chick, 0.5 sq ft per quail
          chick. Heat: down to 75 °F (24 °C).
        </p>
        <ul className="tight">
          <li>
            Quail chicks feather faster than chickens and are usually ready to
            leave the brooder at 4–5 weeks, going straight into their adult cage
            setup. Plan that cage, at 1 sq ft per bird, before you need it.
          </li>
          <li>
            Chicken chicks stay put. The test for leaving is full feathering
            plus night temperatures not far below what they have been weaned to,
            and most chicken breeds are not there until around week 6.
          </li>
        </ul>
      </GuideSection>

      <GuideSection
        num="08"
        label="Week 6"
        title="Week 6: moving-out week for chickens"
        id="g5-week-6-heading"
      >
        <p>
          Space: still 1 sq ft per chicken chick. Heat: down to 70 °F (21 °C),
          after which the lamp can come off — feathered chicks handle normal
          room temperature at this point.
        </p>
        <ul className="tight">
          <li>
            The moving test: fully feathered, around 6 weeks for most chicken
            breeds, with night temperatures not far below about 70 °F. Pass both
            parts and they are ready for the coop.
          </li>
          <li>
            Know the coop numbers before moving day: pullets graduate into
            housing planned at 3.5 sq ft of coop floor per standard bird — a
            house that fits the adults they are about to become.
          </li>
        </ul>
      </GuideSection>

      <GuideSection
        num="09"
        label="Worked example"
        title="Worked example: 10 chicken chicks, week by week"
        id="g5-example-heading"
      >
        <p>
          Ten is a common order size, so here is the full plan for 10 chicken
          chicks:
        </p>
        <ul className="tight">
          <li>
            <strong>Week 1:</strong> 10 × 0.5 sq ft = <strong>5 sq ft</strong> at
            95 °F. A large tote is fine.
          </li>
          <li>
            <strong>Week 2:</strong> 10 × 0.75 sq ft = <strong>7.5 sq ft</strong>{" "}
            at 90 °F.
          </li>
          <li>
            <strong>Week 3:</strong> still <strong>7.5 sq ft</strong> at 85 °F.
          </li>
          <li>
            <strong>Week 4:</strong> 10 × 1 sq ft = <strong>10 sq ft</strong> at
            80 °F — a 2 × 5 ft or 3 × 4 ft floor (12 sq ft, with welcome spare)
            covers it.
          </li>
          <li>
            <strong>Weeks 5–6:</strong> still <strong>10 sq ft</strong>, at 75 °F
            then 70 °F.
          </li>
        </ul>
        <p>
          The same logic for 12 quail chicks: week 1 needs 3 sq ft, week 2 needs
          3.6 sq ft, week 3 needs 4.8 sq ft, and from week 4 they need 6 sq ft —
          half the chicken group&rsquo;s final footprint. Note the shape of both
          examples: the brooder you need at the end is double the one you need
          at the start. Building for week 1 and improvising later is the most
          common brooder mistake of all.
        </p>
      </GuideSection>

      <FaqSection faqs={faqs} index="10" />

      <GuideSection
        num="11"
        label="Bottom line"
        title="The bottom line"
        id="g5-bottom-line-heading"
      >
        <p>
          Brooder success is a schedule, not a talent: space rising from 0.5 to
          1 sq ft per chicken chick (half that for quail), heat falling from 95
          °F to 70 °F in weekly 5 °F steps, behaviour checked daily against
          both. Build for week 6 from day one, run your chick count through the{" "}
          <Link href="/brooder-planner">Brooder Size Calculator</Link>, and the
          six weeks become a checklist instead of a series of surprises.
        </p>
      </GuideSection>

      <GuideCalcCards
        num="12"
        slugs={[
          "brooder-planner",
          "hatch-date-calculator",
          "chicken-feed-calculator",
        ]}
      />
    </div>
  );
}
