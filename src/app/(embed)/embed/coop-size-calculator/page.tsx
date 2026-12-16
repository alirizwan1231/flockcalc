import type { Metadata } from "next";
import CoopCalc from "@/components/CoopCalc";
import EggMark from "@/components/EggMark";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Chicken Coop Size Calculator — FlockCalc",
  description:
    "Embeddable chicken coop size calculator: coop and run space, roost length and nesting boxes for your flock. Powered by FlockCalc.",
  robots: { index: false, follow: true },
};

/**
 * Chrome-free coop calculator for embedding in an iframe on blogs
 * and poultry sites. Same calculator and maths as the main tool at
 * /chicken-coop-size-calculator — see /embed for the copy-paste snippet.
 */
export default function EmbedCoopSizeCalculatorPage() {
  return (
    <div className="embed-shell">
      <div className="embed-head">
        <span className="embed-brand">
          <EggMark size={26} />
          <span className="embed-title">Chicken Coop Size Calculator</span>
        </span>
        <a
          className="embed-open"
          href={`${site.url}/chicken-coop-size-calculator`}
          target="_blank"
          rel="noopener"
        >
          Open full tool ↗
        </a>
      </div>

      <CoopCalc />

      <p className="embed-powered">
        Powered by{" "}
        <a
          href={`${site.url}/chicken-coop-size-calculator`}
          target="_blank"
          rel="noopener"
        >
          FlockCalc
        </a>{" "}
        — free calculators for backyard chickens, quail and ducks.
      </p>
    </div>
  );
}
