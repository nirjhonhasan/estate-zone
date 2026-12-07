"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";

// Share the page (phone share menu) or copy its link
export default function ShareButton({ title }) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {
        // the user closed the share menu
      }
      return;
    }
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      onClick={handleShare}
      className="flex h-10 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 text-sm text-white/80 transition-colors hover:border-primary hover:text-primary"
    >
      {copied ? <Check className="size-4 text-primary" /> : <Share2 className="size-4" />}
      {copied ? "Link copied" : "Share"}
    </button>
  );
}
