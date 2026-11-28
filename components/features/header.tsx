import Link from 'next/link';
import Image from 'next/image';
import { Github, Heart } from 'lucide-react';
import { LandingNav } from "@/components/features/landing-nav";
import { LanguageSwitcher } from "@/components/features/language-switcher";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#0E0E10]/[0.12] bg-[#FAFAF8]/95 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-5 lg:gap-7">
          <Link href="/" className="flex items-center gap-3">
            {/* Horizontal lockup: original geometric emblem + Outfit Bold wordmark in brand red */}
            <Image
              src="/logo-horizontal.svg"
              alt="Nax Logo"
              width={94}
              height={34}
              priority
            />
          </Link>
          <span aria-hidden className="hidden h-4 w-px bg-[#0E0E10]/15 md:block" />
          <LandingNav />
        </div>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <a
            href="https://github.com/naxlang/nax"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Nax on GitHub"
            className="inline-flex h-8 w-8 items-center justify-center border border-transparent text-[#252524] transition-colors hover:border-[#0E0E10]/15 hover:text-[#0E0E10]"
          >
            <Github className="h-[18px] w-[18px]" />
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://github.com/sponsors/weiwenhao"
            className="inline-flex h-10 items-center gap-1.5 border-2 border-[#F35774] bg-[#F35774] px-4 text-[14px] font-semibold text-white transition hover:border-[#E34764] hover:bg-[#E34764] active:scale-[0.98]"
          >
            <Heart className="h-4 w-4" />
            <span>Donate</span>
          </a>
        </div>
      </div>
    </header>
  );
}
