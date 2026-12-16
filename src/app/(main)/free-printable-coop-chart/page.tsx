import type { Metadata } from "next";
import Link from "next/link";
import { CirclePlus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import PageHead from "@/components/PageHead";
import RelatedTools from "@/components/RelatedTools";
import { ogImage, site } from "@/lib/site";
import { websiteSchema } from "@/lib/schema";

const TITLE = "Chicken Coop Size Chart — Free Printable PDF (A4)";
const DESC =
  "Download FlockCalc's free one-page printable chicken coop size chart: coop and run space, roost length and nesting boxes for 4 to 12 hens, plus bantam figures. A4 PDF, no sign-up.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${site.url}/free-printable-coop-chart` },
  openGraph: {
    type: "website",
    url: `${site.url}/free-printable-coop-chart`,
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

const CHART_ROWS = [
  { hens: 4, coop: "16 sq ft", coopM: "1.5 m²", run: "40 sq ft", runM: "3.7 m²", roost: "4 ft", boxes: "1–2", example: "4 × 4 ft" },
  { hens: 6, coop: "24 sq ft", coopM: "2.2 m²", run: "60 sq ft", runM: "5.6 m²", roost: "6 ft", boxes: "2", example: "4 × 6 ft" },
  { hens: 8, coop: "32 sq ft", coopM: "3.0 m²", run: "80 sq ft", runM: "7.4 m²", roost: "8 ft", boxes: "2–3", example: "4 × 8 ft" },
  { hens: 10, coop: "40 sq ft", coopM: "3.7 m²", run: "100 sq ft", runM: "9.3 m²", roost: "10 ft", boxes: "3", example: "5 × 8 ft" },
  { hens: 12, coop: "48 sq ft", coopM: "4.5 m²", run: "120 sq ft", runM: "11.1 m²", roost: "12 ft", boxes: "3–4", example: "6 × 8 ft" },
];

export default function FreePrintableCoopChartPage() {
  return (
    <div className="wrap">
      <JsonLd data={websiteSchema()} />
      <PageHead
        crumb="Chicken Coop Size Chart"
        title="Chicken Coop Size Chart — Free & Printable"
        lede="The whole coop-size table on one A4 page — coop and run space, roost length and nesting boxes for 4 to 12 hens. Print it, pin it inside the coop door, and build with confidence."
      />

      <section className="info-card" aria-labelledby="chart-download-heading">
        <div className="prose-grid">
          <div>
            <p className="kicker" aria-hidden="true">
              <span>01</span>&nbsp;&nbsp;Download
            </p>
            <h2 id="chart-download-heading">Get the chart (PDF)</h2>
          </div>
          <div className="body-col">
            <p>
              No sign-up, no email address, no catch — the button below
              downloads the PDF straight away. It is a single A4 page, sized
              for standard home printers, and it works just as well saved on
              a phone for the trip to the timber yard.
            </p>
            <div className="btn-row">
              <a className="btn btn-primary" href="/free-coop-chart.pdf" download>
                Download the free chart (PDF)
              </a>
              <Link className="btn" href="/chicken-coop-size-calculator">
                Use the calculator instead
              </Link>
            </div>
            <p style={{ marginBottom: 0 }}>
              Planning something the chart doesn&rsquo;t cover — a bigger
              flock, bantams by the dozen, an odd-shaped shed? The{" "}
              <Link href="/chicken-coop-size-calculator">
                coop size calculator
              </Link>{" "}
              works for any flock from 1 to 50 birds and any breed size.
            </p>
          </div>
        </div>
      </section>

      <section className="section-block" aria-labelledby="chart-table-heading">
        <p className="kicker" aria-hidden="true">
          <CirclePlus size={16} />
          <span>02</span>&nbsp;&nbsp;On the chart
        </p>
        <h2 id="chart-table-heading">What the chart covers</h2>
        <p>
          The chart uses the comfortable planning figures for standard hens:{" "}
          <strong>4 sq ft of coop and 10 sq ft of run per bird</strong>,{" "}
          <strong>1 ft of roost per bird</strong> and{" "}
          <strong>one nesting box per 3–4 hens</strong>. Here is the full
          table, exactly as printed:
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Hens</th>
                <th>Coop</th>
                <th>Coop (m²)</th>
                <th>Run</th>
                <th>Run (m²)</th>
                <th>Roost bar</th>
                <th>Nest boxes</th>
                <th>Example coop</th>
              </tr>
            </thead>
            <tbody>
              {CHART_ROWS.map((r) => (
                <tr key={r.hens}>
                  <td>{r.hens} hens</td>
                  <td>{r.coop}</td>
                  <td>{r.coopM}</td>
                  <td>{r.run}</td>
                  <td>{r.runM}</td>
                  <td>{r.roost}</td>
                  <td>{r.boxes}</td>
                  <td>{r.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="table-note">
          Bantams need less: 2–3 sq ft of coop and about 8 sq ft of run per
          bird, with the same roost and nesting-box allowances. Large, heavy
          breeds need more — about 4.5 sq ft of coop and 12 sq ft of run per
          bird. Both notes are on the printed chart too.
        </p>
      </section>

      <RelatedTools currentSlug="chicken-coop-size-calculator" />
    </div>
  );
}
