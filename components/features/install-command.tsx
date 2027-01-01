'use client';

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

const INSTALL_CMD = "curl -fsSL https://naxlang.org/install | bash";

const THEME = {
  dark: {
    bar: "border-[#FAFAF8]/20 bg-[#161618] hover:border-[#FAFAF8]/35",
    btn: "border-[#FAFAF8]/15 text-[#FAFAF8]/65 hover:bg-[#FAFAF8]/[0.08] hover:text-[#FAFAF8]",
  },
  light: {
    bar: "border-[#0E0E10] bg-[#0E0E10]",
    btn: "border-[#FAFAF8]/15 text-[#FAFAF8]/70 hover:bg-[#FAFAF8]/10 hover:text-[#FAFAF8]",
  },
};

export function InstallCommand({
  theme = "light",
  variant = "hero",
}: {
  theme?: "dark" | "light";
  variant?: "hero" | "docs";
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const t = THEME[theme];

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(INSTALL_CMD);
      if (timer.current) clearTimeout(timer.current);
      setCopied(true);
      timer.current = setTimeout(() => {
        timer.current = null;
        setCopied(false);
      }, 1800);
    } catch {
      // clipboard may be unavailable; command text stays selectable
    }
  };

  return (
    <div className={variant === "docs" ? "not-prose my-5" : ""}>
      <div
        className={`flex h-12 items-stretch rounded-none border transition-colors duration-500 ${t.bar}`}
      >
        <div className="no-scrollbar flex min-w-0 flex-1 items-center gap-2.5 overflow-x-auto px-4 font-mono text-[12.5px] leading-none text-[#FAFAF8] sm:text-[13px] lg:text-[12px] xl:text-[13px]">
          <span aria-hidden className="select-none font-semibold text-nax-red">
            $
          </span>
          <span className="whitespace-nowrap select-all">{INSTALL_CMD}</span>
        </div>

        <button
          type="button"
          onClick={copy}
          title={copied ? "Copied" : "Copy install command"}
          aria-label={copied ? "Copied" : "Copy install command"}
          className={`inline-flex shrink-0 items-center justify-center gap-1.5 border-l transition-colors ${
            variant === "docs" ? "px-4 font-mono text-[12px]" : "w-11"
          } ${copied ? "border-[#FAFAF8]/15 text-[#9FE3B6]" : t.btn}`}
        >
          {copied ? (
            <Check aria-hidden className="h-3.5 w-3.5" />
          ) : (
            <Copy aria-hidden className="h-3.5 w-3.5" />
          )}
          {variant === "docs" && <span>{copied ? "Copied" : "Copy"}</span>}
        </button>
      </div>
    </div>
  );
}
