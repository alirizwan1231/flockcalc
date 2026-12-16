import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import PageHead from "@/components/PageHead";
import { ogImage, site } from "@/lib/site";
import { websiteSchema } from "@/lib/schema";

const TITLE = "Privacy Policy — FlockCalc";
const DESC =
  "FlockCalc's privacy policy: no accounts and no personal data collected by the site itself, calculators that run entirely in your browser, and hosting logs.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${site.url}/privacy` },
  openGraph: {
    type: "website",
    url: `${site.url}/privacy`,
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

export default function PrivacyPage() {
  return (
    <div className="wrap">
      <JsonLd data={websiteSchema()} />
      <PageHead
        crumb="Privacy"
        title="Privacy Policy"
        lede="The short version: FlockCalc has no accounts and collects no personal data itself — every calculator runs entirely in your browser."
      />

      <section className="info-card" aria-labelledby="privacy-collect-heading">
        <div className="prose-grid">
          <div>
            <p className="kicker" aria-hidden="true">
              <span>01</span>&nbsp;&nbsp;Data
            </p>
            <h2 id="privacy-collect-heading">What we collect: nothing</h2>
          </div>
          <div className="body-col">
            <p>
              FlockCalc has no user accounts, no sign-up forms, no comment
              systems and no checkout. There is nothing to register for, so the
              site itself collects no names, email addresses, passwords or
              payment details from visitors.
            </p>
            <p>
              Every calculator runs entirely in your browser. The numbers you
              type — flock sizes, feed prices, dates — are processed on your
              own device and are never sent to us or stored anywhere. Close the
              tab and they are gone.
            </p>
          </div>
        </div>
      </section>

      <section className="info-card" aria-labelledby="privacy-hosting-heading">
        <div className="prose-grid">
          <div>
            <p className="kicker" aria-hidden="true">
              <span>02</span>&nbsp;&nbsp;Hosting
            </p>
            <h2 id="privacy-hosting-heading">Hosting and server logs</h2>
          </div>
          <div className="body-col">
            <p>
              Like almost every website, FlockCalc is delivered by a hosting
              provider, and that provider&rsquo;s systems automatically record
              standard technical information when a page is requested — such as
              IP addresses, browser type and timestamps — for security,
              reliability and abuse prevention. We do not use those logs to
              identify or profile individual visitors.
            </p>
            <p>
              FlockCalc does not run advertising, does not sell or rent any
              data (we have none to sell), and does not set advertising or
              behavioural tracking cookies.
            </p>
          </div>
        </div>
      </section>

      <section className="info-card" aria-labelledby="privacy-links-heading">
        <div className="prose-grid">
          <div>
            <p className="kicker" aria-hidden="true">
              <span>03</span>&nbsp;&nbsp;Links &amp; email
            </p>
            <h2 id="privacy-links-heading">External links and email</h2>
          </div>
          <div className="body-col">
            <p>
              Some pages link to external websites. Those sites have their own
              privacy policies, and we are not responsible for how they handle
              your data — check their policies if that matters to you.
            </p>
            <p>
              If you email us, we receive your email address and whatever you
              write, and we use it only to reply. We do not add email
              correspondents to any mailing list. Questions about this policy:
              email{" "}
              <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>{" "}
              or see the <Link href="/about">About page</Link>.
            </p>
            <p style={{ marginBottom: 0 }}>
              Last updated: 2 November 2026. If this policy changes, the new
              version will be posted on this page.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
