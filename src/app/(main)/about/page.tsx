import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import PageHead from "@/components/PageHead";
import { ogImage, site, tools } from "@/lib/site";
import { websiteSchema } from "@/lib/schema";

const TITLE = `About ${site.name} — Free Chicken, Quail & Duck Calculators`;
const DESC = `What ${site.name} is, where its poultry space and feed figures come from, how the free chicken, quail and duck calculators work, and how to get in touch.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${site.url}/about` },
  openGraph: {
    type: "website",
    url: `${site.url}/about`,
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

export default function AboutPage() {
  return (
    <div className="wrap">
      <JsonLd data={websiteSchema()} />
      <PageHead
        crumb="About"
        title={`About ${site.name}`}
        lede="FlockCalc is a small, free collection of calculators for backyard poultry keepers — the quick flock maths you would otherwise do on the back of a feed bag."
      />

      <section className="info-card" aria-labelledby="about-tools-heading">
        <div className="prose-grid">
          <div>
            <p className="kicker" aria-hidden="true">
              <span>01</span>&nbsp;&nbsp;The tools
            </p>
            <h2 id="about-tools-heading">What the site does</h2>
          </div>
          <div className="body-col">
            <p>
              Planning a flock means answering the same handful of questions over
              and over: how much space, how many birds, what will the eggs cost.
              Each calculator here answers one of those questions in seconds:
            </p>
            <ul className="tight">
              {tools.map((t) => (
                <li key={t.slug}>
                  <Link href={t.path}>{t.name}</Link> — {t.blurb}
                </li>
              ))}
            </ul>
            <p>
              There are no accounts, no ads walls and no tracking forms. Every
              calculator runs entirely in your browser — the numbers you type
              never leave your device.
            </p>
          </div>
        </div>
      </section>

      <section className="info-card" aria-labelledby="about-sources-heading">
        <div className="prose-grid">
          <div>
            <p className="kicker" aria-hidden="true">
              <span>02</span>&nbsp;&nbsp;Sources
            </p>
            <h2 id="about-sources-heading">How the figures are sourced</h2>
          </div>
          <div className="body-col">
            <p>
              We use the space allowances and feed figures published by
              university extension services and poultry organisations — the
              guidance written for backyard keepers, not factory minimums. Where
              sources give a range (and they often do), the calculators show the
              range and label the comfortable option honestly rather than
              quietly using the smallest number. Each tool page explains the
              exact figures it uses, in its &ldquo;How it works&rdquo; section.
            </p>
            <p>The published guidance we cross-check against includes:</p>
            <ul className="tight">
              <li>
                <a
                  href="https://extension.umn.edu/animals-and-livestock/poultry"
                  target="_blank"
                  rel="noreferrer"
                >
                  University of Minnesota Extension — poultry
                </a>
              </li>
              <li>
                <a
                  href="https://extension.psu.edu/animals-and-livestock/poultry"
                  target="_blank"
                  rel="noreferrer"
                >
                  Penn State Extension — poultry
                </a>
              </li>
              <li>
                <a
                  href="https://extension.msstate.edu/agriculture/livestock/poultry"
                  target="_blank"
                  rel="noreferrer"
                >
                  Mississippi State University Extension — poultry
                </a>
              </li>
              <li>
                <a
                  href="https://poultry.extension.org"
                  target="_blank"
                  rel="noreferrer"
                >
                  eXtension — poultry community of practice
                </a>
              </li>
            </ul>
            <p>
              These calculators are planning tools. Local rules on keeping
              poultry vary, and animal needs vary too — use the numbers as a
              well-sourced starting point, and give your birds more space
              whenever you can.
            </p>
          </div>
        </div>
      </section>

      <section className="info-card" aria-labelledby="about-builder-heading">
        <div className="prose-grid">
          <div>
            <p className="kicker" aria-hidden="true">
              <span>03</span>&nbsp;&nbsp;Who builds this
            </p>
            <h2 id="about-builder-heading">The person behind FlockCalc</h2>
          </div>
          <div className="body-col">
            <p>
              FlockCalc is built and maintained by Ali Rizwan, a web developer
              based in Pakistan. He doesn&rsquo;t keep a flock himself —
              FlockCalc exists because the maths of flock planning was
              scattered across forum threads and extension PDFs, and it
              deserved one honest home. That is also why every figure here
              comes from the published guidance above rather than from
              personal rule-of-thumb: the numbers can be checked, and when a
              reader sends a better source, the tools get updated.
            </p>
            <p>
              You can check his other work on{" "}
              <a
                href="https://github.com/alirizwan1231"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub — github.com/alirizwan1231
              </a>{" "}
              (FlockCalc&rsquo;s own source code lives there too), or reach
              him directly at{" "}
              <a href="mailto:alis5597153@gmail.com">alis5597153@gmail.com</a>.
            </p>
          </div>
        </div>
      </section>

      <section className="info-card dark" aria-labelledby="about-contact-heading">
        <div className="prose-grid">
          <div>
            <p className="kicker" aria-hidden="true">
              <span>04</span>&nbsp;&nbsp;Contact
            </p>
            <h2 id="about-contact-heading">Contact</h2>
          </div>
          <div className="body-col">
            <p>
              Spotted a figure you think is wrong, or a calculator you wish
              existed? Email{" "}
              <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a> — corrections
              with a source are especially welcome, and we update the tools
              when better guidance wins the argument.
            </p>
            <p style={{ marginBottom: 0 }}>
              <Link className="btn btn-primary has-arrow" href="/">
                Browse the calculators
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
