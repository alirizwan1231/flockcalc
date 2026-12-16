"use client";

import { useState } from "react";
import { site } from "@/lib/site";

export const EMBED_SNIPPET = `<iframe src="${site.url}/embed/coop-size-calculator" width="100%" height="640" style="border:0;border-radius:16px;max-width:880px" loading="lazy" title="Chicken Coop Size Calculator by FlockCalc"></iframe>`;

/** Dark code box with the embed iframe snippet and a copy button. */
export default function EmbedSnippet() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMBED_SNIPPET);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="snippet-box">
      <pre>
        <code>{EMBED_SNIPPET}</code>
      </pre>
      <div className="snippet-actions">
        <button type="button" className="btn btn-primary" onClick={copy}>
          Copy the snippet
        </button>
        {copied ? (
          <span className="snippet-copied" role="status">
            Copied — paste it into your post.
          </span>
        ) : null}
      </div>
    </div>
  );
}
