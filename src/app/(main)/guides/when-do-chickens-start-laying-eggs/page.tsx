import type { Metadata } from "next";
import Link from "next/link";
import { CirclePlus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import FaqSection from "@/components/FaqSection";
import PageHead from "@/components/PageHead";
import { GuideCalcCards, GuideSection } from "@/components/Guide";
import { ogImage, site } from "@/lib/site";
import { faqSchema, type Faq } from "@/lib/schema";

const PATH = "/guides/when-do-chickens-start-laying-eggs";
const TITLE = "When Do Chickens Start Laying? Age by Breed & Delays";
const DESC =
  "When do chickens start laying eggs? Most pullets lay their first egg at 18–24 weeks: the timeline by breed type, what delays it, and when to expect yours.";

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
    q: "How many weeks old are chickens when they start laying eggs?",
    a: "Most chickens start laying eggs at about 18–24 weeks old — roughly five months. Fast-maturing hybrid layers often start at 18–20 weeks, standard breeds around 20–22 weeks, and slow heritage breeds can take the full 24 weeks or a little longer, especially if they reach that age in mid-winter.",
  },
  {
    q: "When do young hens start laying?",
    a: "Most pullets start laying at 18–24 weeks old, depending on breed and season. Fast-maturing hybrids tend to the early end of that window and slower heritage breeds to the later end. If you are raising chicks rather than buying point-of-lay hens, plan for roughly five months before the first egg.",
  },
  {
    q: "Why is my 20-week-old hen not laying yet?",
    a: "Twenty weeks is inside the normal window, not past it — heritage and dual-purpose breeds commonly start towards 24 weeks. If she is past the window, check the calendar (short winter days delay laying — hens need about 14 hours of light), her feed (she should be on layer feed from about 18 weeks), and her water. Most late starters are waiting on season, not suffering from anything.",
  },
  {
    q: "How long after hatching do chickens lay their first egg?",
    a: "About 18–24 weeks after hatch day. Chicken eggs themselves take 21 days to hatch, so the full wait from setting eggs to first eggs is roughly five to six months: about 22 March hatch for eggs set on 1 March, with first eggs from late July to early September depending on breed.",
  },
  {
    q: "Do chickens lay eggs in their first winter?",
    a: "Pullets who come into lay before winter often keep laying through their first one, unlike older hens, who slow down in winter and pause while moulting. A pullet who only reaches laying age in mid-winter may wait for lengthening days instead. Either pattern is normal.",
  },
  {
    q: "How many eggs will my hens lay once they start?",
    a: "By breed type: high producers about 5.5 eggs per hen per week, standard layers about 4.5, heritage and dual-purpose breeds about 3.5. Ten standard hens at 4.5 each lay about 45 eggs a week. The Egg Production Calculator turns your flock size and rate into weekly, monthly and yearly totals.",
  },
  {
    q: "What are the signs a pullet is about to start laying?",
    a: "Watch for her comb and wattles growing and reddening, a new interest in the nest boxes — sitting in them and rearranging the bedding — and the squat, where she crouches when you approach or reach over her. Her pelvic bones widen too. Once these signs appear, the first egg is usually days to a couple of weeks away.",
  },
  {
    q: "Can chickens start laying before 18 weeks?",
    a: "Occasionally, but it is not something to aim for. A fast hybrid may surprise you at 16 or 17 weeks, yet 18 weeks is the front edge of the normal window and most breeds start later. Pushing pullets into lay early with extra light or rich feed tends to mean small eggs and a hen who wears out sooner.",
  },
  {
    q: "Should I add light in winter so my pullets start laying?",
    a: "You can, and many keepers do: layers respond to about 14 hours of light, so a timer adding light in the early morning can bring winter pullets into lay. Keep it consistent, and add it in the morning rather than the evening so the hens still roost at dusk. Or simply let them wait for spring — the wait does the hen no harm.",
  },
  {
    q: "Why did my pullet lay a few eggs and then stop?",
    a: "It is usually the normal, untidy start of lay rather than a problem. New layers often lay a few eggs, pause while the cycle calibrates, then settle into their breed's rhythm. Short winter days can also pause a bird who has only just started. If she is eating, drinking and bright, give her a week or two before worrying.",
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
        crumb="Laying Age Guide"
        title="When Do Chickens Start Laying? Age by Breed & Delays"
        lede="Most pullets lay their first egg at 18–24 weeks old, depending on breed and season — here is the full timeline and what can hold it up."
      />

      <section className="section-block" aria-labelledby="g9-timeline-heading">
        <p className="kicker" aria-hidden="true">
          <CirclePlus size={16} />
          <span>01</span>&nbsp;&nbsp;By breed type
        </p>
        <h2 id="g9-timeline-heading">The timeline by breed type</h2>
        <p>
          Every new keeper asks it, usually while staring at a five-month-old
          pullet who is eating enthusiastically and producing nothing. The
          honest answer is a window, not a date:{" "}
          <strong>most pullets start laying at 18–24 weeks old</strong>. If you
          raised them from chicks, plan on roughly five months before the first
          egg. Breed is the biggest single factor, and it works through the
          same divide that sets laying rates later in life:
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Breed type</th>
                <th>First egg</th>
                <th>Laying rate in lay</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>High-production hybrids &amp; Leghorn types</td>
                <td>Early end — from about 18 weeks</td>
                <td>about 5.5 eggs/week</td>
              </tr>
              <tr>
                <td>Standard backyard breeds</td>
                <td>Middle of the window</td>
                <td>about 4.5 eggs/week</td>
              </tr>
              <tr>
                <td>Heritage &amp; dual-purpose breeds</td>
                <td>Later end — towards 24 weeks</td>
                <td>about 3.5 eggs/week</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="table-note">
          The breeds that start earliest also lay hardest — nothing is wrong
          with a heritage pullet who keeps you waiting until week 23; she is
          running her breed&rsquo;s schedule. The feeding stages used in the
          calculators mirror the same calendar: chicks 0–6 weeks, growers
          7–17 weeks, layers from 18 weeks on. That 18-week switch to layer
          feed is timed for the front edge of the laying window.
        </p>
      </section>

      <GuideSection
        num="02"
        label="Full wait"
        title="Counting the full wait: from set egg to first egg"
        id="g9-wait-heading"
      >
        <p>
          If you hatch your own, the wait starts before the chick exists.
          Chicken eggs take <strong>21 days</strong> to hatch, counted from the
          day they are set — the{" "}
          <Link href="/hatch-date-calculator">Hatch Date Calculator</Link>{" "}
          works out the hatch day, lockdown and candling dates. Add the
          growing period and the full pipeline for eggs set on 1 March looks
          like this:
        </p>
        <ul className="tight">
          <li>
            <strong>1 March:</strong> eggs set
          </li>
          <li>
            <strong>About 22 March:</strong> hatch day (21 days)
          </li>
          <li>
            <strong>Late July:</strong> earliest first eggs (18 weeks after
            hatch)
          </li>
          <li>
            <strong>Early September:</strong> first eggs at the slow end (24
            weeks after hatch)
          </li>
        </ul>
        <p>
          So from setting eggs to breakfast is roughly{" "}
          <strong>five to six months</strong>, and about five months of it is
          simply a chick growing up. This is why experienced keepers hatch in
          spring: chicks set in March reach laying age in high summer, with
          long days to support them. Chicks hatched late in the year reach
          18–24 weeks in the middle of winter — which brings us to the delays.
        </p>
      </GuideSection>

      <GuideSection
        num="03"
        label="Delays"
        title="What delays the first egg"
        id="g9-delays-heading"
      >
        <p>
          <strong>Short days.</strong> Light is the biggest lever on laying —
          layers need about <strong>14 hours of light</strong> to produce at
          their best, and the laying system switches on in response to day
          length. A pullet who reaches maturity in November may simply hold
          off until days lengthen, even at 26 or 28 weeks. She is not broken;
          she is seasonal.
        </p>
        <p>
          <strong>The season she was hatched.</strong> Autumn-hatched birds
          reach laying age in winter and commonly wait for spring, while
          spring-hatched birds reach it in summer and start on schedule. Two
          pullets of the same breed can honestly differ by a month or more on
          hatch season alone.
        </p>
        <p>
          <strong>Feed stage.</strong> A pullet still on grower feed at 20
          weeks is missing the calcium a shell needs. The switch at about 18
          weeks — grower to layer feed, with its added calcium — is part of
          the laying trigger as much as a nutrition change. Constant clean
          water matters just as much; a hen short on water does not lay.
        </p>
        <p>
          <strong>Moult and stress.</strong> Older hens pause laying while
          moulting, and any hen lays less under stress — a move, a predator
          scare, a flock reshuffle. A young pullet just moved to a new coop may
          take an extra week or two to start, and that is normal. And
          sometimes the delay is just the window itself: 24 weeks is inside
          normal for heritage breeds.
        </p>
      </GuideSection>

      <GuideSection
        num="04"
        label="First eggs"
        title="What the start of lay looks like"
        id="g9-start-heading"
      >
        <p>
          The first eggs are rarely perfect. Expect smaller eggs at first —
          pullet eggs — and an irregular rhythm: an egg, two days off, two
          eggs, a miss. A hen&rsquo;s laying cycle runs a little over 24
          hours, so even in full lay the laying time drifts later each day
          until she skips a day and restarts; five to six eggs a week from a
          top layer already reflects those skipped days. Soft or shell-less
          eggs in the first week or two are common while the system calibrates,
          and usually settle as long as layer feed and calcium are in place.
        </p>
        <p>
          Once a pullet is laying steadily, her breed&rsquo;s rate applies:
          about 5.5 eggs a week for high producers, 4.5 for standard layers,
          3.5 for heritage breeds. Ten standard hens at 4.5 each lay about 45
          eggs a week — roughly 195 a month and around 2,340 a year before
          winter slowdowns. The{" "}
          <Link href="/egg-production-calculator">
            Egg Production Calculator
          </Link>{" "}
          runs that maths for your flock size and rate.
        </p>
      </GuideSection>

      <GuideSection
        num="05"
        label="Worked example"
        title="Worked example: planning a spring flock"
        id="g9-example-heading"
      >
        <p>Say you want eggs from your own birds by high summer:</p>
        <ul className="tight">
          <li>
            Set chicken eggs on <strong>1 March</strong> → hatch about{" "}
            <strong>22 March</strong>
          </li>
          <li>
            Chicks brood for their first 6 weeks (heat stepping down from
            about 95 °F in week 1), growers until about 18 weeks
          </li>
          <li>
            Switch to layer feed at about <strong>18 weeks — late July</strong>
          </li>
          <li>
            First eggs: <strong>late July</strong> for early hybrid types,
            through to <strong>early September</strong> for slower heritage
            birds
          </li>
        </ul>
        <p>
          Total feed before the first egg is worth knowing too: a growing bird
          eats about 0.08 lb a day as a chick and 0.16 lb a day as a grower —
          roughly 16 lb of feed per bird from hatch to laying age, before she
          has laid a single egg. That is the real price of raising from chicks
          rather than buying point-of-lay pullets, and it is why point-of-lay
          birds cost more: somebody else paid it. If you are still choosing
          flock size, start from the eggs you eat with the{" "}
          <Link href="/how-many-chickens-do-i-need">
            How Many Chickens Calculator
          </Link>
          .
        </p>
      </GuideSection>

      <GuideSection
        num="06"
        label="Worked example"
        title="Worked example: autumn-hatched pullets, first eggs in spring"
        id="g9-example2-heading"
      >
        <p>
          Take the opposite plan to the spring flock above: 8 standard-breed
          pullets hatched in autumn. Set the eggs on 1 September and they
          hatch about 22 September, after the usual 21 days. Brooding takes
          the first 6 weeks and growers carry them onwards — but 18 weeks
          from 22 September lands on about 26 January, in the shortest days
          of the year, and even the slow end of the window, 24 weeks, lands
          only on about 9 March.
        </p>
        <p>
          That timing changes the expectation, not the hen. At 18 weeks in
          late January she is mature, but the days are far short of the
          roughly 14 hours of light layers do best on, so most standard
          pullets hold off and start as the days lengthen: first eggs from
          late February into March is the honest plan, heritage birds later
          still. The{" "}
          <Link href="/hatch-date-calculator">Hatch Date Calculator</Link>{" "}
          works the hatch day out from any set date you are considering.
        </p>
        <p>
          The longer wait costs feed, and it is worth pricing. Getting a
          bird to 18 weeks takes roughly 16 lb of feed — about 0.08 lb a
          day as a chick and 0.16 lb a day as a grower — so 8 × 16 = 128 lb
          before the laying window even opens. Six extra weeks on grower
          feed adds 42 × 0.16 = about 6.7 lb a bird, roughly 54 lb more,
          taking the flock to about 182 lb eaten before the first egg. Once
          they start, 8 hens at 0.25 lb a day eat 2 lb of layer feed a day
          and, at the standard rate of 4.5 eggs a week each, return about
          36 eggs a week — run that side of the sum for any flock in the{" "}
          <Link href="/egg-production-calculator">
            Egg Production Calculator
          </Link>{" "}
          runs that side of the sum for any flock.
        </p>
      </GuideSection>

      <GuideSection
        num="07"
        label="Reasoning"
        title="Why day length, not age alone, gives the final say"
        id="g9-reasoning-heading"
      >
        <p>
          Age is the entry ticket, not the starting gun. A pullet&rsquo;s
          reproductive system matures on her breed&rsquo;s schedule — that
          is the whole reason hybrids can start at 18 weeks while heritage
          breeds take until 24 — but maturity alone does not switch laying
          on. The signal that does is day length: lengthening days tell her
          body the season supports chicks, and the laying system responds. That is why two pullets of the same breed and
          the same age can honestly start a month apart, one in June and
          one in January.
        </p>
        <p>
          It also explains the pattern that confuses new keepers every
          winter: a pullet already in lay often keeps laying through her
          first winter, while her sister who reaches maturity in mid-winter
          waits for spring. A system already running has momentum, and a
          young bird has no moult to pause for; one that has not started
          simply never gets the signal.
        </p>
        <p>
          The planning consequence is that an honest expectation stacks the
          two spreads: the breed spread, 18 to 24 weeks, plus whatever the
          season adds when that window lands in winter. Plan on the late
          end and treat anything earlier as a bonus. Our{" "}
          <Link href="/guides/chicken-feed-per-month">
            chicken feed per month guide
          </Link>{" "}
          lays out the chick, grower and layer stages that run alongside
          the wait.
        </p>
      </GuideSection>

      <GuideSection
        num="08"
        label="Mistakes"
        title="Mistakes keepers make while waiting for the first egg"
        id="g9-mistakes-heading"
      >
        <p>
          The commonest mistake is treating 18 weeks as a promise. It is
          the front edge of the window, reached only by the fastest
          hybrids; a heritage pullet at 23 weeks is not late, she is on her
          breed&rsquo;s schedule. The second is hatching in autumn and
          expecting eggs by mid-winter — the season maths above says
          spring, and no amount of staring into the nest boxes changes the
          day length.
        </p>
        <p>
          The third is getting the layer feed switch wrong in either
          direction. Changing months too early loads an immature bird with
          calcium she cannot yet use; leaving pullets on grower feed well
          past 18–20 weeks starves the first shells of the calcium they
          need. The fourth is diluting the ration with scratch and scraps,
          so the protein and calcium in the proper feed get crowded out
          just as the bird is trying to start.
        </p>
        <p>
          The last is concluding a pullet is not laying when she is laying
          somewhere you have not looked — a quiet corner of the run, a gap
          behind the coop. Check for a secret nest, and check the calendar,
          before concluding anything: most late starters are waiting on
          light or breed timing, not suffering. If you are still choosing
          how many birds to hatch, start from the eggs you eat with the{" "}
          <Link href="/how-many-chickens-do-i-need">
            How Many Chickens Calculator
          </Link>
          .
        </p>
      </GuideSection>

      <FaqSection faqs={faqs} index="09" />

      <GuideSection
        num="10"
        label="Bottom line"
        title="The bottom line"
        id="g9-bottom-line-heading"
      >
        <p>
          Expect the first egg between 18 and 24 weeks — earlier for hybrids,
          later for heritage breeds, and later still if that window lands in
          winter, when light, not the hen, is usually the holdup. Count
          backwards before you set eggs or buy chicks: spring hatching puts
          first eggs in summer, and the full set-to-breakfast run is about five
          to six months. Once your pullets are in lay, the{" "}
          <Link href="/egg-production-calculator">
            Egg Production Calculator
          </Link>{" "}
          shows what the flock should give you each week.
        </p>
      </GuideSection>

      <GuideCalcCards
        num="11"
        slugs={[
          "egg-production-calculator",
          "hatch-date-calculator",
          "how-many-chickens-do-i-need",
        ]}
      />
    </div>
  );
}
