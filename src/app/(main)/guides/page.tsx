import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import PageHead from "@/components/PageHead";
import { ogImage, site } from "@/lib/site";
import { websiteSchema } from "@/lib/schema";

const TITLE = "Backyard Poultry Guides — Chickens, Quail & Ducks";
const DESC =
  "Plain-English guides for backyard chickens, quail and ducks: coop space, feed costs, cage setup, duck housing and brooder checklists, with real numbers.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${site.url}/guides` },
  openGraph: {
    type: "website",
    url: `${site.url}/guides`,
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

const GUIDES = [
  {
    href: "/guides/how-much-space-do-chickens-really-need",
    kicker: "Chickens",
    name: "How Much Space Do Chickens Really Need? Real Numbers",
    blurb:
      "Honest coop and run numbers by breed size — 3.5 sq ft per standard hen, 10 sq ft of run, plus roost and nesting rules — and why coop sellers' claims are often too small.",
  },
  {
    href: "/guides/cost-to-keep-6-hens-for-a-year",
    kicker: "Egg costs",
    name: "How Much Does It Cost to Keep 6 Hens for a Year?",
    blurb:
      "The full feed maths for a year: 540 lb of feed, about $337.50 at $25 a bag, 1,560 eggs — and what that makes each dozen really cost.",
  },
  {
    href: "/guides/quail-cage-size-guide",
    kicker: "Quail",
    name: "Quail Cage Size & Setup Guide: Space, Height, Feed & Layout",
    blurb:
      "1 sq ft of floor per bird: cage sizes for coveys of 6 to 30, the 12-inch ceiling rule, breeding space, wire vs solid floors, feed, light and layout.",
  },
  {
    href: "/guides/duck-coop-mistakes-beginners-make",
    kicker: "Ducks",
    name: "Duck Coop Mistakes Beginners Make (and How to Fix Them)",
    blurb:
      "Chicken-sized space, roosts ducks never use, water in the sleeping area, poor ventilation — the classic mistakes and the duck numbers that fix them.",
  },
  {
    href: "/guides/duck-house-size-guide",
    kicker: "Ducks",
    name: "Duck House Size Guide: How Much Space Per Duck?",
    blurb:
      "4 sq ft of house floor per standard duck (3 light, 5 heavy): house sizes for 2 to 10 ducks, the 18–24 inch floor-level door, deep bedding, and why ducks need no roosts.",
  },
  {
    href: "/guides/duck-run-size-guide",
    kicker: "Ducks",
    name: "Duck Run Size Guide: How Much Run Space Per Duck?",
    blurb:
      "At least 10 sq ft of run per duck, 15 is kinder: run sizes for 2 to 10 ducks, fence heights by breed, water on gravel, and the mud management that keeps a duck run alive.",
  },
  {
    href: "/guides/brooder-setup-week-by-week-checklist",
    kicker: "Chicks",
    name: "Brooder Setup: A Week-by-Week Checklist for Chicks",
    blurb:
      "Space and heat for every week from hatch to week 6 for chicken and quail chicks, with setup checklists and a worked 10-chick plan.",
  },
  {
    href: "/guides/chicken-feed-per-month",
    kicker: "Feed",
    name: "Chicken Feed Per Month: How Much Feed Do Chickens Eat?",
    blurb:
      "A laying hen eats 7.5 lb a month: daily and monthly amounts for chicks, growers and layers, how long a 50 lb bag lasts, and a worked 10-hen month.",
  },
  {
    href: "/guides/nesting-box-size-guide",
    kicker: "Chickens",
    name: "Nesting Box Size & Height: The Complete Guide",
    blurb:
      "The 12-inch cube, one box per 3–4 hens, the wall space a row takes, and the height rule that keeps hens from sleeping in the boxes.",
  },
  {
    href: "/guides/chicken-roost-bar-guide",
    kicker: "Chickens",
    name: "Chicken Roost Bars: Length, Height & Spacing Per Bird",
    blurb:
      "About 1 ft of roost per bird, total lengths by flock size up to 24 hens, why a flat 2×4 beats a round pole, and why roosts sit above the boxes.",
  },
  {
    href: "/guides/when-do-chickens-start-laying-eggs",
    kicker: "Laying",
    name: "When Do Chickens Start Laying? Age by Breed & Delays",
    blurb:
      "First eggs at 18–24 weeks: the timeline by breed type, the full set-egg-to-first-egg wait, and the light, feed and season delays that hold pullets up.",
  },
  {
    href: "/guides/quail-feed-per-month",
    kicker: "Quail",
    name: "Quail Feed Per Month: How Much Do Coturnix Quail Eat?",
    blurb:
      "Adults eat 22 g a day — about 0.66 kg a month each: covey-size tables, 50 lb bag life, protein levels, and the spillage that inflates real feed use.",
  },
  {
    href: "/guides/how-many-chickens-fit-in-a-4x8-coop",
    kicker: "Chickens",
    name: "How Many Chickens Fit in a Coop? 4×4 to 8×8, Counted Honestly",
    blurb:
      "4 hens in a 4×4, 6 in a 4×6, 8 in a 4×8, 12 in a 6×8, 16 in an 8×8 — honest counts at 4 sq ft per hen, with bantams, run, roost and boxes for each.",
  },
  {
    href: "/guides/chicken-coop-size-for-10-hens",
    kicker: "Chickens",
    name: "Chicken Coop Size Chart: Coop & Run Space for 4–30 Hens",
    blurb:
      "The full chart for 4, 6, 10, 12, 20, 25 and 30 hens: coop and run sq ft, suggested builds, nesting boxes, roost length and monthly feed for every flock size.",
  },
  {
    href: "/guides/bantam-vs-standard-chickens",
    kicker: "Chickens",
    name: "Bantam vs Standard Chickens: Space, Cost & Who They Suit",
    blurb:
      "Bantams: 2–3 sq ft of coop and about 8 sq ft of run per bird. Standards: 3.5–4 and 10. The side-by-side numbers, and who each size suits.",
  },
  {
    href: "/guides/coop-size-in-square-metres",
    kicker: "Chickens",
    name: "Chicken Coop Size in Square Metres: The Metric Chart",
    blurb:
      "0.37 m² of coop and 0.93 m² of run per hen: the full metric chart for 4 to 25 hens with metric build sizes, roosts in metres, and the conversion warning for US plans.",
  },
] as const;

export default function GuidesPage() {
  return (
    <div className="wrap">
      <JsonLd data={websiteSchema()} />
      <PageHead
        crumb="Guides"
        title="Backyard Poultry Guides"
        lede="The thinking behind the calculators, in plain English: how much space birds really need, what a flock costs to run, and the setups that work — every guide uses the same figures as the tools."
      />

      <section className="section-block" aria-label="All guides">
        <div className="related-grid">
          {GUIDES.map((g) => (
            <Link key={g.href} href={g.href} className="related-card">
              <span className="bento-kicker">{g.kicker}</span>
              <span className="related-name">{g.name}</span>
              <span className="related-blurb">{g.blurb}</span>
              <span className="bento-foot">
                <span className="bento-pill">
                  Read the guide
                  <span className="btn-arrow sm" aria-hidden="true">
                    <ArrowUpRight size={15} />
                  </span>
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
