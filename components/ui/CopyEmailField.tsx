"use client";

import type { CopyButtonProps } from "@/lib/types";
import { useState } from "react";

const CopyEmailField = ({ text, label = "Copy" }: CopyButtonProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="rounded-xl border border-border bg-card-surface px-4 py-3 text-lg font-semibold"
    >
      {copied ? "Copied!" : label}
    </button>
  );
};

export default CopyEmailField;
