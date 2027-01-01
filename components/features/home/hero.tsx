'use client';

import { useState } from "react";
import Link from "next/link";
import { CodeBlock, type Mode } from "@/components/features/code-block";
import { InstallCommand } from "@/components/features/install-command";

// Hero entrance helper; the keyframes live in globals.css.
const rise = (i: number) => ({ "--i": i }) as React.CSSProperties;

// n is the Swiss paper hero, x the ink one. The red panel and the red button stay consistent in both.
const THEME = {
  n: {
    section: "bg-[#FAFAF8]",
    text: "text-[#525252]",
    strong: "text-[#0E0E10]",
    secondary: "border-[#0E0E10] text-[#0E0E10] hover:bg-[#0E0E10] hover:text-[#FAFAF8]",
  },
  x: {
    section: "bg-[#0E0E10]",
    text: "text-zinc-300",
    strong: "text-[#FAFAF8]",
    secondary: "border-[#FAFAF8] text-[#FAFAF8] hover:bg-[#FAFAF8] hover:text-[#0E0E10]",
  },
};

// The mode is chosen with the two file tabs of the code window, and the whole hero follows it.
export function Hero() {
  const [mode, setMode] = useState<Mode>("x");
  const t = THEME[mode];
  // The title is Nax: the N is the .n mode and the x is the .x mode. The letter of the chosen mode is red, the rest follows the theme.
  const letter = (m: Mode) => `transition-colors duration-500 ${mode === m ? "text-nax-red" : t.strong}`;

  return (
    <section className={`relative isolate overflow-hidden transition-colors duration-500 ${t.section}`}>
      {/* Right-half red panel, dotted to echo the ellipsis and fading seamlessly into the red band below */}
      <div aria-hidden className="absolute inset-y-0 right-0 -z-10 hidden w-1/2 bg-[#D93A36] lg:block">
        <div className="absolute inset-0 [background-image:radial-gradient(rgba(0,0,0,0.16)_1.25px,transparent_1.25px)] [background-size:18px_18px] [mask-image:linear-gradient(to_bottom,#000_45%,transparent)]" />
      </div>

      <div className="container mx-auto px-4 pb-24 pt-14 sm:px-6 lg:pb-32 lg:pt-20">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h1
              style={rise(0)}
              className={`nax-rise text-[88px] font-bold leading-[0.88] tracking-[-0.05em] transition-colors duration-500 sm:text-[112px] lg:text-[132px] ${t.strong}`}
            >
              <span className={letter("n")}>N</span>a<span className={letter("x")}>x</span> ...
            </h1>

            <p
              style={rise(1)}
              className={`nax-rise mt-7 max-w-[30em] text-pretty text-[18.5px] leading-[1.88] transition-colors duration-500 sm:text-[19.5px] sm:leading-[1.88] ${t.text}`}
            >
              A progressive general-purpose programming language, from GC to portable assembly, from application
              development to systems programming, for building high-performance,{" "}
              <span className="whitespace-nowrap">cross-platform</span> software in a{" "}
              <span className={`whitespace-nowrap font-semibold transition-colors duration-500 ${t.strong}`}>
                concise and elegant
              </span>{" "}
              way.
            </p>

            <div style={rise(2)} className="nax-rise mt-8 max-w-[30rem]">
              <InstallCommand theme={mode === "x" ? "dark" : "light"} />
            </div>

            <div style={rise(3)} className="nax-rise mt-5 flex flex-wrap items-center gap-3">
              <Link
                href="/docs/get-started"
                className="inline-flex h-12 items-center gap-2 border border-nax-red bg-nax-red px-7 text-[15px] font-medium text-white transition hover:border-[#D43835] hover:bg-[#D43835] active:scale-[0.98]"
              >
                Get Started
                <span aria-hidden>→</span>
              </Link>
              <Link
                href="/playground"
                className={`inline-flex h-12 items-center border px-7 text-[15px] font-medium transition active:scale-[0.98] ${t.secondary}`}
              >
                Try in Browser
              </Link>
            </div>
          </div>

          <div style={rise(4)} className="nax-rise min-w-0 lg:col-span-7">
            <CodeBlock mode={mode} onModeChange={setMode} />
          </div>
        </div>
      </div>
    </section>
  );
}
