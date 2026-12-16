import type { Metadata } from "next";
import Link from "next/link";
import { CirclePlus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import HatchCalc from "@/components/HatchCalc";
import { CalcBadge } from "@/components/CalcChrome";
import FaqSection from "@/components/FaqSection";
import PageHead from "@/components/PageHead";
import RelatedTools from "@/components/RelatedTools";
import { ogImage, site, toolBySlug } from "@/lib/site";
import { breadcrumbSchema, faqSchema, toolSchema, type Faq } from "@/lib/schema";
import { INCUBATION_DAYS, type IncubationSpecies } from "@/lib/math";

const tool = toolBySlug("hatch-date-calculator");
const TITLE = `Hatch Date Calculator — Incubation & Hatch Day Planner`;
const DESC =
  "Free hatch date calculator: pick your species and the day eggs are set to get the hatch date, lockdown day and candling milestone for chickens, ducks and quail.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${site.url}${tool.path}` },
  openGraph: {
    type: "website",
    url: `${site.url}${tool.path}`,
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
    q: "How long do chicken eggs take to hatch?",
    a: "21 days from the day they are set, at a steady 37.5 °C (99.5 °F) in a forced-air incubator. Bantam eggs sometimes pip a day early, and a slightly cool incubator can stretch the hatch to day 22–23 — which is why day 21 is a target, not a deadline.",
  },
  {
    q: "What is lockdown in incubation?",
    a: "The final three days before hatch: you stop turning the eggs, raise the humidity (typically to around 65–70%), and stop opening the incubator. The chick is positioning itself to hatch, and opening the lid dumps the humid air it needs to avoid sticking to the shell membrane.",
  },
  {
    q: "When is lockdown day for chicken, duck and quail eggs?",
    a: "Lockdown always starts 3 days before the hatch date. Chicken eggs hatch on day 21, so lockdown begins on day 18. Duck eggs hatch on day 28, so lockdown begins on day 25. Coturnix quail eggs hatch on day 17–18, so lockdown begins on day 15. The calculator above works out all three dates — hatch, lockdown and candling — from the day you set the eggs.",
  },
  {
    q: "When should I candle eggs?",
    a: "Around 40% of the way through incubation — about day 7–8 for chickens, day 10–11 for ducks — is the classic first look, when veins and a dark embryo are easy to see in a dark room. Earlier candling risks chilling or dropping eggs for little information; clears (infertile eggs) can be removed at this check.",
  },
  {
    q: "Why is my hatch late (or early)?",
    a: "Temperature is almost always why. A incubator running half a degree cool delays development and pushes hatch late; running hot speeds it up and weakens chicks. Count the set day as day 0 as well — a common off-by-one is expecting hatch a day before it is due.",
  },
  {
    q: "How long do duck, quail, turkey and goose eggs take?",
    a: "Most duck breeds take 28 days (Muscovies are the exception at about 35). Coturnix quail take 17–18 days, turkeys 28 days, and geese around 29–31 days depending on breed — this calculator uses 18 for quail and 30 for geese as planning figures.",
  },
  {
    q: "Can I hatch chicken and quail eggs in the same incubator?",
    a: "Yes, if you stagger the setting. Quail hatch on day 18 and chickens on day 21, so set the chicken eggs first and add the quail eggs three days later: both batches then reach lockdown on the same day and hatch together. Set both on the same day and you are forced to stop turning one batch at the wrong time.",
  },
  {
    q: "How long can I store eggs before setting them?",
    a: "Set eggs within about 7 days of laying for the best hatch rates; up to 10–14 days is possible, but hatchability falls the longer they wait. Store them pointed-end down in a cool room — roughly 13–16 °C (55–60 °F) — and tilt or turn them once a day so the yolk doesn't settle against the shell. A fridge is too cold, and a warm kitchen counter ages them fast.",
  },
  {
    q: "What humidity should I run during incubation?",
    a: "For chicken eggs, around 45–50% relative humidity for the first 18 days, raised to 65–70% at lockdown, is the usual target. What you are really managing is weight loss: an egg should lose about 12–13% of its set weight by hatch day. If in doubt, weigh a few marked eggs weekly — their loss tells you more than a cheap hygrometer does.",
  },
  {
    q: "How many eggs should a beginner set?",
    a: "Set more than the number of chicks you want. Fresh eggs from your own flock might hatch at 60–80% in a home incubator; posted or shipped eggs usually do worse. And roughly half of any hatch will be males, so decide what happens to the cockerels before you set, not after they hatch.",
  },
];

const SPECIES_ROWS = (
  Object.keys(INCUBATION_DAYS) as IncubationSpecies[]
).map((id) => ({ id, ...INCUBATION_DAYS[id] }));

export default function HatchDatePage() {
  return (
    <div className="wrap">
      <JsonLd data={toolSchema(tool)} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(tool)} />

      <PageHead
        crumb="Hatch Date Calculator"
        title="Hatch Date Calculator"
        lede="Set eggs today — when do they hatch? Pick your species and setting date for the hatch day, the lockdown date, and when to candle, all counted for you."
      />

      <CalcBadge />
      <HatchCalc />

      <section className="section-block" aria-labelledby="how-heading">
        <div className="prose-grid">
          <div>
            <p className="kicker" aria-hidden="true">
              <CirclePlus size={16} />
              <span>01</span>&nbsp;&nbsp;Method
            </p>
            <h2 id="how-heading">How it works</h2>
          </div>
          <div className="body-col">
            <p>
              Incubation counts <strong>full days from the set date</strong> —
              the day eggs go in is day 0. Hatch day is simply{" "}
              <strong>set date + the species' incubation period</strong>:
              21 days for chickens, 28 for ducks and turkeys, 18 for quail,
              30 for geese. Lockdown is always three days before hatch, and
              the first candling check lands at about 40% of the way through.
            </p>
            <p>
              Worked example: chicken eggs set on{" "}
              <strong>1 March</strong> candle around 9 March, go into lockdown
              on 19 March, and hatch on <strong>22 March</strong>. All dates
              are calculated in UTC so a daylight-saving change mid-incubation
              can never shift your hatch day by an hour — or a day. Once they
              hatch, the{" "}
              <Link href="/guides/brooder-setup-week-by-week-checklist">
                brooder setup checklist
              </Link>{" "}
              walks through the first six weeks, week by week.
            </p>
            <div className="btn-row">
              <Link className="btn" href="/brooder-planner">
                Brooder planner
              </Link>
              <Link className="btn" href="/how-many-chickens-do-i-need">
                How many chickens
              </Link>
              <Link className="btn" href="/egg-production-calculator">
                Egg production
              </Link>
              <Link className="btn" href="/chicken-feed-calculator">
                Chicken feed
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block" aria-labelledby="table-heading">
        <p className="kicker" aria-hidden="true">
          <CirclePlus size={16} />
          <span>02</span>&nbsp;&nbsp;Reference
        </p>
        <h2 id="table-heading">Incubation periods by species</h2>
        <p>
          The planning figures this calculator uses. Individual breeds and
          incubator temperatures can shift a hatch by a day either way.
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Species</th>
                <th>Incubation</th>
                <th>Candle around</th>
                <th>Lockdown from</th>
              </tr>
            </thead>
            <tbody>
              {SPECIES_ROWS.map((s) => (
                <tr key={s.id}>
                  <td>{s.label}</td>
                  <td>{s.days} days</td>
                  <td>day {Math.round(s.days * 0.4)}</td>
                  <td>day {s.days - 3}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="table-note">
          Muscovy ducks break the duck rule at about 35 days — if you are
          setting Muscovy eggs, count 35 days and lockdown from day 32.
        </p>
      </section>

      <section className="section-block" aria-labelledby="example-heading">
        <div className="prose-grid">
          <div>
            <p className="kicker" aria-hidden="true">
              <CirclePlus size={16} />
              <span>03</span>&nbsp;&nbsp;Example
            </p>
            <h2 id="example-heading">Worked example: planning backwards to a 3 May hatch</h2>
          </div>
          <div className="body-col">
            <p>
              Most people count forwards from the day eggs arrive.
              Experienced hatchers count backwards from the day they
              need birds — say ducklings hatched for the first weekend
              of May, ready for a school project or a very good birthday
              present.
            </p>
            <p>
              Ducks take 28 days, so the set date is 3 May minus 28 days
              = <strong>5 April</strong>. Candling, at about 40% of the
              way through, lands on day 11 — <strong>16 April</strong>.
              Lockdown, three days before hatch, is day 25 —{" "}
              <strong>30 April</strong>. Hatch day:{" "}
              <strong>3 May</strong>. Every date falls out of that one
              subtraction; the calculator above does the same job for
              any species and any target date.
            </p>
            <p>
              Build in a day of slack at the end: a slightly cool
              incubator can push a hatch a day late, and ducklings that
              arrive on the 4th are a better surprise than a deadline
              missed on the 3rd. And have the brooder warm before
              lockdown, not after the first pip — the{" "}
              <Link href="/brooder-planner">brooder planner</Link>{" "}
              works out the space and heat the new arrivals will need.
            </p>
          </div>
        </div>
      </section>

      <section className="section-block" aria-labelledby="reasoning-heading">
        <div className="prose-grid">
          <div>
            <p className="kicker" aria-hidden="true">
              <CirclePlus size={16} />
              <span>04</span>&nbsp;&nbsp;Reasoning
            </p>
            <h2 id="reasoning-heading">What actually sets the hatch date</h2>
          </div>
          <div className="body-col">
            <p>
              Temperature is the clock. An embryo develops at a rate set
              by the warmth around it: at a steady 37.5 °C a chicken
              takes 21 days, half a degree cooler stretches the
              schedule, and half a degree hotter compresses it and
              weakens the chicks. Below roughly 21 °C development
              effectively pauses — which is why a hen can lay an egg a
              day for a fortnight and yet, once she starts sitting, the
              whole clutch hatches together: development only really
              started for all of them on the same day.
            </p>
            <p>
              The other dates have jobs to do. Turning stops the embryo
              sticking to the shell membrane and evens out temperature —
              a broody hen shifts her eggs constantly. It stops at
              lockdown because the chick is by then rotating into
              hatching position, beak toward the air cell. And the
              humidity ritual is about weight: an egg must lose around
              12–13% of its weight as water vapour by hatch day, which
              is why humidity is raised at the end — once the chick
              pips, dry air would shrink-wrap the membrane onto it.
            </p>
          </div>
        </div>
      </section>

      <section className="section-block" aria-labelledby="mistakes-heading">
        <div className="prose-grid">
          <div>
            <p className="kicker" aria-hidden="true">
              <CirclePlus size={16} />
              <span>05</span>&nbsp;&nbsp;Mistakes
            </p>
            <h2 id="mistakes-heading">Four hatch-date mistakes beginners make</h2>
          </div>
          <div className="body-col">
            <p>
              <strong>The off-by-one panic.</strong> Count the set day
              as day 1 and you will spend the evening of "day 21"
              staring at silent eggs that are actually on day 20 — and,
              worse, you might give up on day 22 on a hatch that a
              cool-running incubator would have delivered on day 23.
              Count the set day as day 0, as this calculator does.
            </p>
            <p>
              <strong>Opening the lid in lockdown.</strong> Every peek
              dumps the humid air the hatching chicks need. A chick that
              pipped into dry air can end up glued to its own membrane.
              From lockdown to the last hatch, the incubator stays shut.
            </p>
            <p>
              <strong>"Helping" too early.</strong> From pip to zip can
              take 12–24 hours, and the chick rests for long stretches
              of it. Peeling shell early tears blood vessels and
              unabsorbed yolk. Slow is normal; intervene only when a
              hatch has clearly stalled for a full day, if at all.
            </p>
            <p>
              <strong>Mixed dates with no plan.</strong> Eggs set on
              different days — or different species set together —
              reach lockdown on different days, and one incubator can
              only run one humidity and one turning regime. Either
              stagger deliberately so the lockdowns coincide, or run
              separate hatches.
            </p>
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} index="06" />
      <RelatedTools currentSlug={tool.slug} />
    </div>
  );
}
