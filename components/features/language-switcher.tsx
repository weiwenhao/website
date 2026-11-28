'use client';

import { usePathname } from 'next/navigation';

export function LanguageSwitcher() {
  const pathname = usePathname();

  // The Chinese site is served under /cn (see rewrites in next.config.mjs), mirroring the English paths.
  // Use a plain anchor so the browser does a full navigation into the other app.
  const targetHref = pathname === '/' ? '/cn' : `/cn${pathname}`;

  return (
    <a
      href={targetHref}
      title="切换到中文站"
      className="inline-flex h-8 items-center justify-center border border-[#0E0E10]/15 px-2.5 font-mono text-[11.5px] font-medium tracking-[0.12em] text-[#525252] transition-colors hover:border-[#0E0E10] hover:text-[#0E0E10]"
    >
      CN
    </a>
  );
}
