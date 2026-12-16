import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import PageHead from "@/components/PageHead";
import { ogImage, site } from "@/lib/site";
import { websiteSchema } from "@/lib/schema";

const TITLE = `Contact ${site.name}`;
const DESC = `Get in touch with ${site.name}: send a correction with a source, request a calculator, or ask about embedding the free coop calculator on your blog.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${site.url}/contact` },
  openGraph: {
    type: "website",
    url: `${site.url}/contact`,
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

export default function ContactPage() {
  return (
    <div className="wrap">
      <JsonLd data={websiteSchema()} />
      <PageHead
        crumb="Contact"
        title={`Contact ${site.name}`}
        lede="One inbox, read by the person who builds the tools. Corrections, requests and embed enquiries are all welcome."
      />

      <section className="info-card" aria-labelledby="contact-email-heading">
        <div className="prose-grid">
          <div>
            <p className="kicker" aria-hidden="true">
              <span>01</span>&nbsp;&nbsp;Email
            </p>
            <h2 id="contact-email-heading">Write to us</h2>
          </div>
          <div className="body-col">
            <p>
              Email{" "}
              <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>{" "}
              — that is the only contact channel, and it reaches Ali Rizwan,
              who builds and maintains FlockCalc, directly.
            </p>
            <p>The most useful things to send:</p>
            <ul className="tight">
              <li>
                <strong>A correction</strong> — a figure you believe is wrong,
                ideally with the source you would trust instead. Corrections
                with a source are how the tools get better.
              </li>
              <li>
                <strong>A calculator request</strong> — the flock maths you
                keep doing on paper. New tools are chosen from these emails.
              </li>
              <li>
                <strong>An embed or collaboration enquiry</strong> — the coop
                calculator is free to embed on blogs; start at the{" "}
                <Link href="/embed">embed page</Link> and write if you need a
                different size or a duck, quail or feed version.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="info-card dark" aria-labelledby="contact-expect-heading">
        <div className="prose-grid">
          <div>
            <p className="kicker" aria-hidden="true">
              <span>02</span>&nbsp;&nbsp;What to expect
            </p>
            <h2 id="contact-expect-heading">What to expect</h2>
          </div>
          <div className="body-col">
            <p>
              FlockCalc is a one-person site, so replies are written by a
              human and usually land within a few days. There is no support
              ticket system and no mailing list to end up on — your address is
              used only to reply to you.
            </p>
            <p style={{ marginBottom: 0 }}>
              <Link className="btn btn-primary has-arrow" href="/about">
                More about FlockCalc
                <span className="btn-arrow" aria-hidden="true">
                  <ArrowUpRight size={17} />
                </span>
              </Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
