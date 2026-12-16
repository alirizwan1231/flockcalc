import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import PageHead from "@/components/PageHead";
import { ogImage, site } from "@/lib/site";
import { websiteSchema } from "@/lib/schema";

const TITLE = "Terms of Use — FlockCalc";
const DESC =
  "FlockCalc's terms of use: free planning calculators for backyard poultry, figures that are estimates rather than professional advice, and external links.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${site.url}/terms` },
  openGraph: {
    type: "website",
    url: `${site.url}/terms`,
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

export default function TermsPage() {
  return (
    <div className="wrap">
      <JsonLd data={websiteSchema()} />
      <PageHead
        crumb="Terms"
        title="Terms of Use"
        lede="FlockCalc is a free planning tool. By using the site you agree to these terms — they are short and written in plain English."
      />

      <section className="info-card" aria-labelledby="terms-service-heading">
        <div className="prose-grid">
          <div>
            <p className="kicker" aria-hidden="true">
              <span>01</span>&nbsp;&nbsp;The service
            </p>
            <h2 id="terms-service-heading">What FlockCalc is</h2>
          </div>
          <div className="body-col">
            <p>
              FlockCalc provides free online calculators and guides for
              backyard poultry keepers: coop and cage sizes, feed amounts, egg
              production and costs, hatch dates and similar planning figures.
              The tools are provided for personal planning use, free of
              charge, with no account required.
            </p>
            <p>
              We may update, add or remove calculators and guides at any time,
              and the figures a tool uses may change if better published
              guidance becomes available.
            </p>
          </div>
        </div>
      </section>

      <section className="info-card" aria-labelledby="terms-estimates-heading">
        <div className="prose-grid">
          <div>
            <p className="kicker" aria-hidden="true">
              <span>02</span>&nbsp;&nbsp;Estimates
            </p>
            <h2 id="terms-estimates-heading">Estimates, not professional advice</h2>
          </div>
          <div className="body-col">
            <p>
              Every figure on this site is a planning estimate based on
              published extension and poultry-organisation guidance. Real
              birds vary: by breed, age, health, weather and management. A
              calculator result is a well-sourced starting point, not a
              guarantee of how many eggs your hens will lay or how much feed
              they will eat.
            </p>
            <p>
              Nothing on FlockCalc is veterinary, legal, financial or other
              professional advice. Local rules on keeping poultry vary widely
              and always override general guidance — check your local
              regulations before building housing or buying birds, and consult
              a vet about animal health. When in doubt, give your birds more
              space than the minimum a calculator suggests.
            </p>
          </div>
        </div>
      </section>

      <section className="info-card" aria-labelledby="terms-use-heading">
        <div className="prose-grid">
          <div>
            <p className="kicker" aria-hidden="true">
              <span>03</span>&nbsp;&nbsp;Use &amp; links
            </p>
            <h2 id="terms-use-heading">Acceptable use and external links</h2>
          </div>
          <div className="body-col">
            <p>
              Use the calculators freely for your own flock planning, and link
              to our pages whenever you like. Please do not attempt to disrupt
              the site, scrape it at a volume that burdens the hosting, or
              present FlockCalc&rsquo;s content as your own work.
            </p>
            <p>
              Pages may link to external websites for further reading. Those
              links are provided for convenience; we do not control or endorse
              the content of external sites and are not responsible for them.
            </p>
            <p>
              The site is provided &ldquo;as is&rdquo;, without warranties of
              any kind. To the extent permitted by law, we are not liable for
              losses arising from reliance on a planning estimate. Questions
              about these terms: email{" "}
              <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>{" "}
              or see the <Link href="/about">About page</Link>.
            </p>
            <p style={{ marginBottom: 0 }}>
              Last updated: 2 November 2026. Continued use of the site after a
              change to these terms counts as acceptance of the new version.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
