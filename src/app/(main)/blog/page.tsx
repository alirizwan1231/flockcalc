import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import PageHead from "@/components/PageHead";
import { ogImage, site } from "@/lib/site";
import { websiteSchema } from "@/lib/schema";

const TITLE = "The FlockCalc Blog — Notes on Flock Maths & Bird Keeping";
const DESC =
  "The FlockCalc blog: honest numbers on backyard eggs and flock costs — the stories and reasoning behind the calculators, in plain English.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${site.url}/blog` },
  openGraph: {
    type: "website",
    url: `${site.url}/blog`,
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

const POSTS = [
  {
    href: "/blog/what-a-dozen-backyard-eggs-really-costs",
    kicker: "Egg costs",
    name: "What a Dozen Backyard Eggs Really Costs",
    blurb:
      "Feed-only maths says about $2.60 a dozen. The honest all-in figure is $2–4 — here is every cost that hides between those two numbers, and why “free eggs” never were.",
  },
] as const;

export default function BlogPage() {
  return (
    <div className="wrap">
      <JsonLd data={websiteSchema()} />
      <PageHead
        crumb="Blog"
        title="The FlockCalc Blog"
        lede="Notes from behind the calculators: what backyard eggs really cost and the reasoning behind the numbers. Every post uses the same figures as the tools."
      />

      <section className="section-block" aria-label="All blog posts">
        <div className="related-grid">
          {POSTS.map((p) => (
            <Link key={p.href} href={p.href} className="related-card">
              <span className="bento-kicker">{p.kicker}</span>
              <span className="related-name">{p.name}</span>
              <span className="related-blurb">{p.blurb}</span>
              <span className="bento-foot">
                <span className="bento-pill">
                  Read the post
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
