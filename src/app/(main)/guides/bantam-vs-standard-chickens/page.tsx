import type { Metadata } from "next";
import Link from "next/link";
import { CirclePlus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import FaqSection from "@/components/FaqSection";
import PageHead from "@/components/PageHead";
import { GuideCalcCards, GuideSection } from "@/components/Guide";
import { ogImage, site } from "@/lib/site";
import { faqSchema, type Faq } from "@/lib/schema";

const PATH = "/guides/bantam-vs-standard-chickens";
const TITLE = "Bantam vs Standard Chickens: Space, Cost & Who They Suit";
const DESC =
  "Bantams need 2–3 sq ft of coop and about 8 sq ft of run per bird, against 3.5–4 and 10 for standard hens. The side-by-side numbers, and who each size suits.";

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
    q: "How much less space do bantams need than standard hens?",
    a: "Per bird, bantams need 2–3 sq ft of coop floor against 3.5–4 sq ft for a standard hen, and about 8 sq ft of run against 10 sq ft. Across a flock of six that is roughly 12–18 sq ft of coop for bantams versus 21–24 sq ft for standards — a meaningfully smaller build, not a half-size one.",
  },
  {
    q: "Can bantams and standard hens live together?",
    a: "Usually, yes — mixed flocks are common and generally settle. The planning rule is to size everything for the largest birds: coop and run at standard rates, and make sure feeders and waterers sit at heights the bantams can reach.",
  },
  {
    q: "Do bantams eat less than standard chickens?",
    a: "Yes — a bantam is a much smaller bird and eats noticeably less than a full-size hen, and its droppings and bedding use scale down with it. There is no single honest figure for the saving, because it varies by breed and bird, but keepers consistently find a bantam flock cheaper to run than the same headcount of standards.",
  },
  {
    q: "Are bantams or standard hens better for a small garden?",
    a: "Bantams, if eggs are not the whole point. They fit a smaller coop and run, scratch up less ground, and are easier for children to handle. If the goal is maximum eggs from minimum birds, standard laying breeds are the straightforward choice.",
  },
  {
    q: "How many bantams can fit in a coop built for six standard hens?",
    a: "Work it from the floor. A six-hen standard coop holds about 21–24 sq ft, and at 2 sq ft per bantam that same floor suits roughly 10–12 bantams. The run and roost still have to match the bigger headcount, though: 10 bantams need about 80 sq ft of run and 10 ft of roost, so the coop is rarely the only limit.",
  },
  {
    q: "Do bantams need less roost space than standard hens?",
    a: "No — allow about 1 ft of roost bar per bantam, the same as a standard hen. A bantam is lighter and shorter, but it is not half as wide when settled for the night, and cramped bars cause the same squabbling and box-sleeping in a small flock as in a large one. Build the bars level, so there is no favourite high perch to fight over.",
  },
  {
    q: "Do bantams need fewer nesting boxes than standard hens?",
    a: "No — the count follows the hens, not their size: divide by 3.5 and round up, so six bantams need 2 boxes and eight need 3. Bantams can use standard-size boxes happily. Too few boxes means queues at the favourite, eggs laid on the floor, and hens sleeping in boxes at night and fouling the bedding meant for laying.",
  },
  {
    q: "Can bantams live in a coop built for standard hens?",
    a: "Yes — a standard coop is simply generous space for bantams, and extra room does them no harm. Check the fittings rather than the floor: feeders and waterers must sit low enough for small birds to reach, ramps should not be steep, and any mesh or gaps sized for standards should not let a small bantam squeeze out or a predator reach in.",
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
        crumb="Breed Size Guide"
        title="Bantam vs Standard Chickens"
        lede="Same species, very different footprint — the side-by-side numbers, and how to choose between them."
      />

      <section className="section-block" aria-labelledby="g15-table-heading">
        <p className="kicker" aria-hidden="true">
          <CirclePlus size={16} />
          <span>01</span>&nbsp;&nbsp;The comparison
        </p>
        <h2 id="g15-table-heading">The space numbers, side by side</h2>
        <p>
          A bantam is a miniature chicken — in some breeds a true mini version
          of a standard breed, in others a naturally small breed of its own.
          The planning figures scale with the bird, but not by half: a bantam
          still needs room to move, feed, dust-bathe and keep out of a flock
          mate&rsquo;s way.
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Per bird</th>
                <th>Bantam</th>
                <th>Standard hen</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Coop floor</td>
                <td>2–3 sq ft</td>
                <td>3.5–4 sq ft</td>
              </tr>
              <tr>
                <td>Run</td>
                <td>~8 sq ft</td>
                <td>10 sq ft</td>
              </tr>
              <tr>
                <td>Roost bar</td>
                <td>~1 ft</td>
                <td>~1 ft</td>
              </tr>
              <tr>
                <td>Nesting boxes</td>
                <td>1 per 3–4 hens</td>
                <td>1 per 3–4 hens</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="table-note">
          The roost and nesting figures do not scale down with the bird:
          bantams take up a similar width on the bar and share boxes at the
          same rate. It is the floor and run — the expensive parts of a build —
          where the saving lives.
        </p>
        <p>
          Worked through for a flock of six, the difference is a coop of
          roughly 12–18 sq ft for bantams against 21–24 sq ft for standards,
          and a run of about 48 sq ft against 60 sq ft. That is the difference
          between a coop that fits a small garden corner and one that takes
          over it.
        </p>
      </section>

      <GuideSection
        num="02"
        label="Feed & running"
        title="Feed and running costs"
        id="g15-feed-heading"
      >
        <p>
          Bantams eat less than standard hens — a smaller bird runs a smaller
          feed bill, and produces less droppings and slower bedding turnover
          in proportion. We deliberately do not print a precise per-bird
          figure for that saving: it varies too much between a tiny true
          bantam and a larger miniaturised breed to quote one number honestly.
          What can be said is that the direction is reliable, and across a
          flock kept for years it is a real, if modest, saving.
        </p>
        <p>
          The trade sits on the other side of the ledger: bantam eggs are
          smaller too. If your flock exists to fill the egg basket, standards
          do that job bird for bird; if eggs are a bonus on top of the
          keeping, bantams cost less to get there. The{" "}
          <Link href="/chicken-coop-size-calculator">
            Chicken Coop Size Calculator
          </Link>{" "}
          plans both sizes side by side, so you can compare the build each
          choice commits you to.
        </p>
      </GuideSection>

      <GuideSection
        num="03"
        label="Who they suit"
        title="Who bantams suit — and who standards suit"
        id="g15-suit-heading"
      >
        <p>
          <strong>Choose bantams if</strong> your garden is small, the flock
          is partly for children or grandchildren to handle, or you want birds
          that are gentler on the ground — bantams scratch with less force and
          a lawn survives them better. They also suit keepers who enjoy the
          ornamental breeds, many of which only exist in bantam form.
        </p>
        <p>
          <strong>Choose standards if</strong> eggs are the main event, you
          have the room for the bigger build, or you want the widest choice of
          hardy laying breeds. Standards are also the simpler default for a
          first flock: most advice, equipment and coop kits are sized for
          them.
        </p>
        <p>
          Still deciding how many birds either way? The{" "}
          <Link href="/how-many-chickens-do-i-need">
            How Many Chickens Do I Need?
          </Link>{" "}
          calculator starts from your egg use, and our{" "}
          <Link href="/guides/how-much-space-do-chickens-really-need">
            space guide
          </Link>{" "}
          explains the rates behind the table above.
        </p>
      </GuideSection>

      <GuideSection
        num="04"
        label="Mixed flocks"
        title="Keeping both: the mixed-flock rule"
        id="g15-mixed-heading"
      >
        <p>
          Plenty of flocks mix bantams and standards, and they usually rub
          along fine. The one planning rule that matters: size everything —
          coop floor, run, roost length — for the largest birds in the flock,
          at standard rates. A coop sized for the big hens is generous for the
          small ones; a coop sized for the bantams is a crowding problem for
          the standards sharing it.
        </p>
        <p>
          The practical watch-outs are reach, not room: feeders and waterers
          set for standard hens can sit too high for the smallest bantams, so
          check the little birds can actually eat and drink before you call
          the setup finished.
        </p>
      </GuideSection>

      <GuideSection
        num="05"
        label="Worked example"
        title="Worked example: eight bantams in a small suburban garden"
        id="g15-example-heading"
      >
        <p>
          Take Sara, whose garden has one sunny corner to spare and who
          wants eight Pekin bantams — birds for the pleasure of keeping
          them, with eggs as a bonus. Start with the floor. At the bantam
          rate the sum is 8 × 2 sq ft = 16 sq ft, so the build is 4 × 4 ft
          exactly. The same eight birds at standard rates would need
          8 × 3.5 = 28 sq ft at the tight end and 8 × 4 = 32 sq ft at the
          comfortable end, so the bantam house is a genuinely smaller
          build, not a token saving.
        </p>
        <p>
          Next, the run: 8 × 8 sq ft = 64 sq ft, laid out as an 8 × 8 ft
          square in the corner — against 8 × 10 = 80 sq ft for standards.
          Inside, the sums stop shrinking. Roost comes to 8 × 1 ft = 8 ft,
          built as two level bars of 4 ft, and boxes follow from
          8 ÷ 3.5 = 2.29, rounded up to 3. Run the footprint through the{" "}
          <Link href="/chicken-run-size-calculator">
            Chicken Run Size Calculator
          </Link>{" "}
          and the run, at least, is exactly the square the garden offered.
        </p>
        <p>
          What the saving buys Sara is choice: the 4 × 4 ft house leaves
          most of the corner for the run instead of the building, and the
          feed bill runs below a standard flock&rsquo;s without anyone
          needing to pretend a precise figure for it. What it does not buy
          is permission to squeeze the fittings — the bars and boxes above
          are full standard size, because the birds&rsquo; behaviour on
          them is.
        </p>
      </GuideSection>

      <GuideSection
        num="06"
        label="Reasoning"
        title="Why bantam space shrinks — but roost and boxes do not"
        id="g15-reasoning-heading"
      >
        <p>
          Floor and run scale with the whole bird. A bantam turning,
          scratching and dust-bathing works a smaller patch of ground than
          a standard hen doing the same things, so the area each bird needs
          to move, feed and keep out of a flock mate&rsquo;s way genuinely
          falls — to 2 sq ft of coop and about 8 sq ft of run. That is a
          real reduction, earned by the bird&rsquo;s size, not an excuse to
          halve everything in sight.
        </p>
        <p>
          Roosting and laying, though, are behaviours, not bulk. Settled
          side by side for the night, a bantam takes up close to the same
          width on the bar as a standard hen, so the allowance stays at
          about 1 ft per bird. And a laying hen queues for a favourite box
          at the same rate whatever her size, which is why boxes still
          follow hens ÷ 3.5, rounded up. Our{" "}
          <Link href="/guides/how-much-space-do-chickens-really-need">
            space guide
          </Link>{" "}
          works through the reasoning behind each of these rates.
        </p>
        <p>
          There are fixed costs in any coop, too: a door a keeper can reach
          through, room to clean, feeder space that does not vanish just
          because the birds are small. That is why the honest bantam saving
          is a smaller building and run — not a half-size version of every
          dimension in the standard plan.
        </p>
      </GuideSection>

      <GuideSection
        num="07"
        label="Mistakes"
        title="Mistakes bantam keepers make when sizing down"
        id="g15-mistakes-heading"
      >
        <p>
          The commonest error is halving everything: a keeper who gives
          eight bantams 4 ft of roost and a single box, because the birds
          are &ldquo;half size&rdquo;, gets nightly squabbles over the bar
          and a morning queue at the box, with the losers laying on the
          floor. The second is sizing a mixed flock at bantam rates — the
          standards sharing that coop are crowded from day one, and the
          bantams get blamed for a planning error. Test any mixed
          footprint in the{" "}
          <Link href="/chicken-coop-size-calculator">
            Chicken Coop Size Calculator
          </Link>{" "}
          at standard rates before you build it.
        </p>
        <p>
          The third mistake is fitting a standard coop kit out and never
          checking the reach: feeders and waterers hung for big hens can
          sit above a small bantam&rsquo;s comfortable height, and a steep
          kit ramp that a standard hen strolls up can defeat a short-legged
          Pekin. The fourth is a low fence on the run. Many bantams fly
          far better than heavy standard breeds, and an unsheeted 4 ft
          fence that would hold a big layer is a mild suggestion to them.
        </p>
        <p>
          The last is planning the flock by headcount alone. Eight bantams
          lay smaller eggs than eight standards, so a keeper who counted
          birds instead of eggs can end up short at the basket — or,
          overcorrecting, squeeze in extra birds the corner cannot hold.
          Start from the eggs you actually use, and let the numbers above
          size the flock.
        </p>
      </GuideSection>

      <FaqSection faqs={faqs} index="08" />

      <GuideSection
        num="09"
        label="Bottom line"
        title="The bottom line"
        id="g15-bottom-line-heading"
      >
        <p>
          Bantams save real space and some feed — 2–3 sq ft of coop and about
          8 sq ft of run per bird, against 3.5–4 and 10 for standards — and
          suit small gardens and family flocks. Standards earn their bigger
          footprint back in eggs. Pick by the job you want the flock to do,
          then size the build with the numbers above.
        </p>
      </GuideSection>

      <GuideCalcCards
        num="10"
        slugs={[
          "chicken-coop-size-calculator",
          "how-many-chickens-do-i-need",
          "chicken-run-size-calculator",
        ]}
      />
    </div>
  );
}
