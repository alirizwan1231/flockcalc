import type { Metadata } from "next";
import Link from "next/link";
import { CirclePlus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import BrooderCalc from "@/components/BrooderCalc";
import { CalcBadge } from "@/components/CalcChrome";
import FaqSection from "@/components/FaqSection";
import PageHead from "@/components/PageHead";
import RelatedTools from "@/components/RelatedTools";
import { ogImage, site, toolBySlug } from "@/lib/site";
import { breadcrumbSchema, faqSchema, toolSchema, type Faq } from "@/lib/schema";
import { BROODER_HEAT, brooderSpace, fmt, r1 } from "@/lib/math";

const tool = toolBySlug("brooder-planner");
const TITLE = `Brooder Size Calculator — Space & Heat Planner`;
const DESC =
  "Free brooder size calculator: floor space per week for chicken and quail chicks from hatch to week 6, plus the heat-lamp temperature schedule. No sign-up.";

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
    q: "How much brooder space do chicks need?",
    a: "Chicken chicks need about 0.5 sq ft each in week 1, growing to 1 sq ft each by weeks 4–6. Quail chicks need about half that: 0.25 sq ft rising to 0.5 sq ft. Too little space shows up fast as feather-pecking, uneven growth and a brooder that gets dirty faster than you can clean it.",
  },
  {
    q: "What temperature should a brooder be?",
    a: "Start at 95 °F (35 °C) measured at chick height under the lamp for week 1, then drop about 5 °F each week: 90, 85, 80, 75 and 70 °F by week 6, by which point feathered chicks handle normal room temperature. Heat only part of the brooder so chicks can move away to cool down.",
  },
  {
    q: "How do I tell if chicks are too hot or too cold?",
    a: "Watch the birds, not just the thermometer. Chicks huddled in a pile directly under the lamp are cold; chicks pressed against the far edges, panting, are too hot. Evenly spread chicks that wander, eat and sleep in loose groups are at the right temperature.",
  },
  {
    q: "When can chicks leave the brooder?",
    a: "When they are fully feathered — around 6 weeks for most chicken breeds — and night temperatures are not far below what they have been weaned to (about 70 °F). Quail chicks feather faster and are usually ready at 4–5 weeks, going straight into their adult cage setup.",
  },
  {
    q: "What makes a good brooder box?",
    a: "Draft-free walls about 18 inches high, a non-slip floor (paper towels over bedding for the first days so chicks find food, not shavings), and no square corners in small pens — corners are where chicks pile and smother. A big plastic tote, a stock tank or a cardboard appliance box all work if the size is right.",
  },
  {
    q: "How big should a brooder be for 10 chicks?",
    a: "Plan for the final size, not the first week. Ten chicken chicks need 10 × 0.5 = 5 sq ft in week 1, 7.5 sq ft in weeks 2–3, and 10 × 1 = 10 sq ft from week 4 to week 6 — a 2 × 5 ft or 3 × 3.5 ft floor. Start them in one partitioned corner near the lamp and open the rest up as they grow.",
  },
  {
    q: "How much brooder space do 20 quail chicks need?",
    a: "Quail chicks run at about half the chicken allowance: 20 × 0.25 = 5 sq ft in week 1, rising through 0.3 and 0.4 sq ft each to 20 × 0.5 = 10 sq ft by week 4. They feather faster than chickens and usually leave the brooder at 4–5 weeks, straight into their adult cage, so the 10 sq ft figure is the largest pen most quail batches ever need.",
  },
  {
    q: "Can I put day-old chicks straight into a full-size brooder?",
    a: "Yes, if you partition it. Day-olds need heat, food and water within a few steps, so give 12 chicks just their week 1 area — 6 sq ft — inside the full 12 sq ft pen, using a cardboard divider. Move the divider out at weeks 2 and 4 as the allowance rises to 0.75 and then 1 sq ft per chick. An unpartitioned big pen risks chicks wandering, chilling and missing the lamp.",
  },
  {
    q: "When can I turn the brooder heat off?",
    a: "At about week 6 for chicken chicks, once the schedule has stepped down to 70 °F (21 °C) and the birds are fully feathered — no downy patches left on the head or back. Turn the lamp off during the day first, then overnight. Quail finish sooner: feathered and off heat at 4–5 weeks. If nights turn cold, give a few extra days at the last step rather than rushing.",
  },
];

const CHICKEN_PLAN = brooderSpace(1, "chicken");
const QUAIL_PLAN = brooderSpace(1, "quail");

export default function BrooderPage() {
  return (
    <div className="wrap">
      <JsonLd data={toolSchema(tool)} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(tool)} />

      <PageHead
        crumb="Brooder Size Calculator"
        title="Brooder Size Calculator"
        lede="Chicks double in size while you watch. Enter your chick count for the brooder floor area week by week — plus the heat schedule that goes with it."
      />

      <CalcBadge />
      <BrooderCalc />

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
              Brooder space is a moving target, so the calculator plans it
              week by week: <strong>chicken chicks start at 0.5 sq ft
              each</strong> and grow to <strong>1 sq ft by weeks 4–6</strong>;
              quail chicks start at 0.25 sq ft and grow to 0.5. Multiply by
              your chick count for each week's total, and plan your box —
              or your upgrade path — around the final figure.
            </p>
            <p>
              Worked example: 6 chicken chicks need 3 sq ft in week 1 (a
              large tote is fine) but <strong>6 sq ft by week 6</strong> —
              a 2 × 3 ft floor. Heat drops in step beside them: 95 °F the
              first week, down 5 °F a week until the lamp is off and the
              fully-feathered youngsters are ready for the coop. Hatched your
              own? Work backwards with the hatch date calculator before the
              eggs even go in.
            </p>
            <div className="btn-row">
              <Link className="btn" href="/hatch-date-calculator">
                Hatch date
              </Link>
              <Link className="btn" href="/chicken-feed-calculator">
                Chicken feed
              </Link>
              <Link className="btn" href="/how-many-chickens-do-i-need">
                How many chickens
              </Link>
              <Link className="btn" href="/quail-coop-size-calculator">
                Quail coop size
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
        <h2 id="table-heading">Brooder temperature schedule</h2>
        <p>
          Temperature at chick height under the heat source. Reduce by about
          5 °F (3 °C) a week — and always let the chicks' behaviour overrule
          the chart.
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Week</th>
                <th>Temperature</th>
                <th>Temperature (°C)</th>
                <th>Chicken space / chick</th>
                <th>Quail space / chick</th>
              </tr>
            </thead>
            <tbody>
              {BROODER_HEAT.map((h, i) => (
                <tr key={h.week}>
                  <td>Week {h.week}</td>
                  <td>{h.f} °F</td>
                  <td>{h.c} °C</td>
                  <td>{fmt(CHICKEN_PLAN.weeks[i].perBird)} sq ft</td>
                  <td>{fmt(QUAIL_PLAN.weeks[i].perBird)} sq ft</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="table-note">
          After week 6, fully feathered chicks at 70 °F (21 °C) are ready to
          move out — see the coop calculators for the space they graduate
          into. Quail chicks typically move to adult housing a week earlier,
          at 4–5 weeks.
        </p>
      </section>

      <section className="section-block" aria-labelledby="example-heading">
        <div className="prose-grid">
          <div>
            <p className="kicker" aria-hidden="true">
              <CirclePlus size={16} />
              <span>03</span>&nbsp;&nbsp;Example
            </p>
            <h2 id="example-heading">
              Worked example: 12 chicken chicks in a stock tank pen
            </h2>
          </div>
          <div className="body-col">
            <p>
              Take 12 chicken chicks arriving as day-olds. Week 1 needs
              12 × 0.5 = <strong>6 sq ft</strong>, so a large plastic tote
              or a 2 × 3 ft stock tank does the job, with the lamp at one
              end holding 95 °F (35 °C) underneath it. By weeks 2–3 the
              allowance rises to 0.75 sq ft each: 12 × 0.75 ={" "}
              <strong>9 sq ft</strong>, and the tote is already too small.
              Weeks 4–6 need the full 1 sq ft each —{" "}
              <strong>12 sq ft in total</strong>, a 3 × 4 ft floor (about
              0.9 × 1.2 metres) — while the heat steps down through 80,
              75 and finally 70 °F.
            </p>
            <p>
              The keeper who plans backwards builds the 3 × 4 ft pen
              once, fits a cardboard divider to give the day-olds just
              their 6 sq ft corner beside the lamp, and moves the divider
              out as the schedule grows. At week 6, fully feathered and
              weaned to 70 °F, the twelve move out to the coop — check
              its floor area with the{" "}
              <Link href="/chicken-coop-size-calculator">
                chicken coop size calculator
              </Link>{" "}
              before moving day, not after. Twelve quail chicks follow
              the same shape at half scale: 3 sq ft in week 1 and only
              6 sq ft by week 4.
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
            <h2 id="reasoning-heading">
              Why brooder space and heat move together
            </h2>
          </div>
          <div className="body-col">
            <p>
              The two schedules on this page are really one schedule. A
              day-old chick cannot regulate its own body temperature, so
              it needs 95 °F air within a few steps — which is why week 1
              space is small: a tiny chick in a huge pen wanders, chills
              and may never find its way back to the lamp. As feathers
              replace down, the chick holds its own heat better, so the
              lamp drops 5 °F a week and reaches 70 °F — ordinary room
              temperature — just as the last down disappears at about
              week 6.
            </p>
            <p>
              At the same time the bird itself is growing fast, roughly
              doubling its footprint over the six weeks, which is what
              the space figures track: 0.5 sq ft in week 1, 0.75 in weeks
              2–3 and 1 sq ft from week 4. The extra floor is not just
              standing room. A bigger pen lets mobile chicks move away
              from the lamp to cool down, which is how they regulate
              their temperature once they are on their feet — a brooder
              heated evenly wall to wall gives them no choice at all.
              Every chick must also reach food and water without
              climbing over six others.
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
            <h2 id="mistakes-heading">Four brooder mistakes</h2>
          </div>
          <div className="body-col">
            <p>
              <strong>Sizing for the chicks you see today.</strong> A
              tote that looks generous under 12 day-old chicks (6 sq ft)
              holds half the space those same birds need at week 4 (12 sq
              ft). The failure arrives quietly — feather-pecking, filthy
              bedding, chicks sleeping in the feeder. Build or buy for
              the week 6 figure and partition down, never the other way
              round.
            </p>
            <p>
              <strong>Heating the whole brooder evenly.</strong> The
              95 °F figure is the temperature under the lamp, not the
              temperature of the whole box. Chicks regulate themselves by
              moving: under the lamp to warm up, out towards the edges to
              cool down. Keep the lamp at one end, and keep enough floor
              — 1 sq ft per chick by week 4 — for a genuine cool zone to
              exist.
            </p>
            <p>
              <strong>Dropping the heat by the calendar alone.</strong>{" "}
              The 5 °F-a-week schedule assumes ordinary room temperatures
              and healthy, feathering chicks. A cold snap, a draughty
              room or a slow-feathering breed can leave week 4 chicks
              needing their 80 °F a few days longer. Read the birds:
              piled tight and cheeping loudly under the lamp means cold,
              whatever the chart says; spread out at the far edges,
              panting, means hot.
            </p>
            <p>
              <strong>Leaving square corners and a slippery floor.</strong>{" "}
              Startled chicks pile into corners, and the birds at the
              bottom smother — round off a small pen&rsquo;s corners with
              a strip of cardboard. Slick floors are the other quiet
              problem: paper towels over bedding give grip in the first
              days, while chicks learn what food looks like. Quail keepers: quail
              leave at 4–5 weeks, so size their next home with the{" "}
              <Link href="/quail-coop-size-calculator">
                quail coop size calculator
              </Link>{" "}
              rather than guessing.
            </p>
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} index="06" />
      <RelatedTools currentSlug={tool.slug} />
    </div>
  );
}
