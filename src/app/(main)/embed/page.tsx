import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import PageHead from "@/components/PageHead";
import EmbedSnippet from "@/components/EmbedSnippet";
import { ogImage, site } from "@/lib/site";
import { websiteSchema } from "@/lib/schema";

const TITLE = "Embed Our Calculators — FlockCalc";
const DESC =
  "Put FlockCalc's free chicken coop size calculator on your own blog or poultry site with one copy-paste iframe snippet. Free for bloggers, attribution included.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${site.url}/embed` },
  openGraph: {
    type: "website",
    url: `${site.url}/embed`,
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

export default function EmbedPage() {
  return (
    <div className="wrap">
      <JsonLd data={websiteSchema()} />
      <PageHead
        crumb="Embed Our Calculators"
        title="Embed Our Calculators"
        lede="Run a chicken, homesteading or gardening blog? Give your readers the coop maths right inside your post — free, with one copy-paste snippet."
      />

      <section className="info-card" aria-labelledby="embed-what-heading">
        <div className="prose-grid">
          <div>
            <p className="kicker" aria-hidden="true">
              <span>01</span>&nbsp;&nbsp;The widget
            </p>
            <h2 id="embed-what-heading">What you get</h2>
          </div>
          <div className="body-col">
            <p>
              The embed is our full{" "}
              <Link href="/chicken-coop-size-calculator">
                chicken coop size calculator
              </Link>
              , minus the site chrome: your readers enter their flock size and
              breed size and get coop and run area, roost length and nesting
              boxes, without leaving your page. It is responsive — set it to
              any width and it adapts — and it loads lazily so it never slows
              your post down.
            </p>
            <p>
              It is free for blogs and poultry sites of any size. The only
              condition is that the small &ldquo;Powered by FlockCalc&rdquo;
              line stays in place — it is part of the widget, so there is
              nothing extra for you to add.
            </p>
          </div>
        </div>
      </section>

      <section className="info-card" aria-labelledby="embed-how-heading">
        <div className="prose-grid">
          <div>
            <p className="kicker" aria-hidden="true">
              <span>02</span>&nbsp;&nbsp;How to embed
            </p>
            <h2 id="embed-how-heading">Copy, paste, publish</h2>
          </div>
          <div className="body-col">
            <p>
              Copy the snippet below and paste it into your post wherever you
              write HTML — a Custom HTML block in WordPress, the HTML view in
              Blogger, or straight into a page template. The widget is 640 px
              tall and stretches to the full width of your content column (up
              to 880 px).
            </p>
            <EmbedSnippet />
            <p>
              Want a different default height? Change <code>height="640"</code>{" "}
              to any value between about 560 and 760 — the calculator scrolls
              gracefully inside its frame on small screens.
            </p>
            <p style={{ marginBottom: 0 }}>
              Questions, or want a calculator for quail, ducks or feed costs
              as a widget too? Email{" "}
              <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>{" "}
              and we will see what we can do.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
