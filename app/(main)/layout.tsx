import type { Metadata } from "next";
import "@/globals.css";
import Link from "next/link";
import { ArrowUpRight, Github, Twitter } from "lucide-react";
import { Header } from "@/components/features/header";
import { ibmPlexMono, outfit } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "Nax Programming Language",
  description:
    "A progressive general-purpose programming language, from GC to portable assembly, from application development to systems programming, for building high-performance, cross-platform software in a concise and elegant way.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${ibmPlexMono.variable}`}>
      <body className="antialiased min-h-screen flex flex-col bg-[#FAFAF8] text-[#0E0E10] font-sans">
        <Header />

        <main className="flex-1">{children}</main>

        <footer className="mt-auto border-t border-[#0E0E10]/[0.12] bg-[#FAFAF8] text-[#252524]">
          <div className="container mx-auto px-4 py-12 sm:px-6">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
              <div>
                <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#737373]">
                  About Creator
                </h3>
                <p className="mt-4 text-[14px] text-[#252524]">I&apos;m Hacker.</p>
                <ul className="mt-3 space-y-2 text-[14px] text-[#525252]">
                  <li>
                    <a href="mailto:wwhacker@qq.com" className="transition-colors hover:text-nax-red">
                      wwhacker@qq.com
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/weiwenhao"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[13px] transition-colors hover:text-nax-red"
                    >
                      @weiwenhao
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#737373]">
                  Quick Links
                </h3>
                <ul className="mt-4 space-y-2.5 text-[14px] text-[#252524]">
                  <li>
                    <Link href="/docs/get-started" className="transition-colors hover:text-nax-red">
                      Get Started
                    </Link>
                  </li>
                  <li>
                    <a
                      href="https://github.com/naxlang/nax/tree/master/tests/features/cases"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 transition-colors hover:text-nax-red"
                    >
                      Examples
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#737373]" />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/weiwenhao/website"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 transition-colors hover:text-nax-red"
                    >
                      Edit on GitHub
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#737373]" />
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#737373]">
                  Social Media
                </h3>
                <div className="mt-4 flex items-center gap-2">
                  <a
                    href="https://github.com/naxlang/nax"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="inline-flex h-9 w-9 items-center justify-center border border-[#0E0E10]/15 text-[#252524] transition-colors hover:border-[#0E0E10] hover:bg-[#0E0E10] hover:text-[#FAFAF8]"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                  <a
                    href="https://x.com/nax_lang"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="X / Twitter"
                    className="inline-flex h-9 w-9 items-center justify-center border border-[#0E0E10]/15 text-[#252524] transition-colors hover:border-[#0E0E10] hover:bg-[#0E0E10] hover:text-[#FAFAF8]"
                  >
                    <Twitter className="h-4 w-4" />
                  </a>
                </div>
                <div className="mt-4 border-t border-[#0E0E10]/10 pt-3 text-[13px] text-[#525252]">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#737373]">
                    WeChat Group
                  </span>
                  <div className="mt-0.5 font-mono text-[13px] text-[#0E0E10]">nature-lang</div>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
