'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, ChevronDown, Github, Heart, Menu, X } from 'lucide-react';
import { LandingNav } from "@/components/features/landing-nav";
import { LanguageSwitcher } from "@/components/features/language-switcher";

const DOC_LINKS = [
  { title: 'Install & Get Started', href: '/docs/get-started' },
  { title: 'X Syntax', href: '/docs/x-syntax' },
  { title: 'N Syntax', href: '/docs/syntax' },
  { title: 'Std Library', href: '/stds' },
];

const MAIN_LINKS = [
  { title: 'Contribute', href: '/docs/contribute' },
  { title: 'News', href: '/news' },
  { title: 'Blog', href: '/blog' },
  { title: 'Playground', href: '/playground' },
];

const PROJECT_LINKS = [
  { title: 'Nacoo', desc: 'Native macOS launcher built on CPUI-X', href: 'https://github.com/weiwenhao/nacoo' },
  { title: 'CPUI-X', desc: 'Cross-platform native desktop UI library rendered on CPU', href: 'https://github.com/weiwenhao/cpui-x' },
  { title: 'NaxUI', desc: 'Native GPU-rendered declarative UI framework', href: 'https://github.com/wzzc-dev/naxui' },
  { title: 'Dbdriver', desc: 'MySQL, PostgreSQL, and Redis database driver', href: 'https://github.com/weiwenhao/dbdriver' },
  { title: 'API Framework', desc: 'RESTful API example & framework', href: 'https://github.com/weiwenhao/emoji-api' },
  { title: 'Llama.n', desc: 'Llama 2 model inference implementation', href: 'https://github.com/weiwenhao/llama.n' },
  { title: 'Tetris Game', desc: 'Tetris game, macOS only', href: 'https://github.com/weiwenhao/tetris' },
  { title: 'Playground Server', desc: 'Playground server API', href: 'https://github.com/weiwenhao/playground' },
];

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
    setProjectsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#0E0E10]/[0.12] bg-[#FAFAF8]/95 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between gap-2 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-5 lg:gap-7">
          <Link href="/" className="flex shrink-0 items-center">
            <Image
              src="/logo-horizontal.svg"
              alt="Nax Logo"
              width={94}
              height={34}
              className="h-8 w-auto sm:h-[34px]"
              priority
            />
          </Link>
          <span aria-hidden className="hidden h-4 w-px bg-[#0E0E10]/15 lg:block" />
          <div className="hidden lg:block">
            <LandingNav />
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <LanguageSwitcher />
          <a
            href="https://github.com/naxlang/nax"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Nax on GitHub"
            className="inline-flex h-9 w-9 items-center justify-center border border-transparent text-[#252524] transition-colors hover:border-[#0E0E10]/15 hover:text-[#0E0E10]"
          >
            <Github className="h-[18px] w-[18px]" />
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://github.com/sponsors/weiwenhao"
            className="inline-flex h-9 items-center gap-1.5 border-2 border-[#F35774] bg-[#F35774] px-3 text-[13px] font-semibold text-white transition hover:border-[#E34764] hover:bg-[#E34764] active:scale-[0.98] sm:h-10 sm:px-4 sm:text-[14px]"
          >
            <Heart className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            <span>Donate</span>
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center border border-[#0E0E10]/15 text-[#0E0E10] transition-colors hover:border-[#0E0E10] lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile & tablet navigation panel */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-[#0E0E10]/[0.12] bg-[#FAFAF8] lg:hidden"
        >
          <div className="container mx-auto px-4 py-4 sm:px-6">
            <div className="pb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#737373]">Documents</div>
            <ul className="divide-y divide-[#0E0E10]/10 border-t border-[#0E0E10]/10">
              {DOC_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-3 text-[15px] font-medium text-[#0E0E10] transition-colors hover:text-nax-red"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>

            <ul className="mt-2 divide-y divide-[#0E0E10]/10 border-t border-[#0E0E10]/15">
              {MAIN_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-3 text-[15px] font-medium text-[#0E0E10] transition-colors hover:text-nax-red"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => setProjectsOpen((v) => !v)}
                  aria-expanded={projectsOpen}
                  className="flex w-full items-center justify-between py-3 text-[15px] font-medium text-[#0E0E10]"
                >
                  <span>Projects</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#737373] transition-transform duration-200 ${projectsOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {projectsOpen && (
                  <ul className="space-y-1 pb-3 pl-3">
                    {PROJECT_LINKS.map((p) => (
                      <li key={p.title}>
                        <a
                          href={p.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center justify-between gap-3 py-2 text-[14px] text-[#252524] transition-colors hover:text-nax-red"
                        >
                          <span className="font-medium">{p.title}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#737373]" />
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            </ul>
          </div>
        </nav>
      )}
    </header>
  );
}
