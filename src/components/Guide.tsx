import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, CirclePlus } from "lucide-react";
import { toolBySlug } from "@/lib/site";
import { TOOL_KICKERS } from "@/components/RelatedTools";

type SectionProps = {
  /** Two-digit section number, e.g. "01". */
  num: string;
  /** Kicker word shown after the number, e.g. "The basics". */
  label: string;
  title: string;
  id: string;
  children: ReactNode;
};

/**
 * Guide body section in the standard site pattern: kicker + H2 in the
 * left column, prose in the right column (same as tool pages).
 */
export function GuideSection({ num, label, title, id, children }: SectionProps) {
  return (
    <section className="section-block" aria-labelledby={id}>
      <div className="prose-grid">
        <div>
          <p className="kicker" aria-hidden="true">
            <CirclePlus size={16} />
            <span>{num}</span>&nbsp;&nbsp;{label}
          </p>
          <h2 id={id}>{title}</h2>
        </div>
        <div className="body-col">{children}</div>
      </div>
    </section>
  );
}

type CalcCardsProps = {
  /** Two-digit section number, e.g. "09". */
  num: string;
  slugs: string[];
};

/** End-of-guide cards for the calculators the guide links to. */
export function GuideCalcCards({ num, slugs }: CalcCardsProps) {
  const linked = slugs.map((s) => toolBySlug(s));
  return (
    <section className="section-block no-print" aria-labelledby="guide-calcs-heading">
      <p className="kicker" aria-hidden="true">
        <CirclePlus size={16} />
        <span>{num}</span>&nbsp;&nbsp;Keep planning
      </p>
      <h2 id="guide-calcs-heading">Calculators in this guide</h2>
      <div className="related-grid">
        {linked.map((t) => (
          <Link key={t.slug} href={t.path} className="related-card">
            <span className="bento-kicker">{TOOL_KICKERS[t.slug]}</span>
            <span className="related-name">{t.name}</span>
            <span className="related-blurb">{t.blurb}</span>
            <span className="bento-foot">
              <span className="bento-pill">
                Calculate
                <span className="btn-arrow sm" aria-hidden="true">
                  <ArrowUpRight size={15} />
                </span>
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
