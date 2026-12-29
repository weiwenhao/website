import { ArrowUpRight } from "lucide-react";
import { CodeSnippet } from "@/components/features/home/code-snippet";

type Tone = "paper" | "ink" | "red";

const HEAD: Record<Tone, { rule: string; index: string; title: string; lead: string }> = {
  paper: {
    rule: "border-[#0E0E10]",
    index: "text-[#0E0E10]/20",
    title: "text-[#0E0E10]",
    lead: "text-[#525252]",
  },
  ink: {
    rule: "border-[#FAFAF8]/80",
    index: "text-[#FAFAF8]/20",
    title: "text-[#FAFAF8]",
    lead: "text-[#FAFAF8]/65",
  },
  red: {
    rule: "border-[#FAFAF8]/45",
    index: "text-[#FAFAF8]/45",
    title: "text-[#FAFAF8]",
    lead: "text-[#FAFAF8]/90",
  },
};

export function SectionHead({
  index,
  title,
  lead,
  tone = "paper",
}: {
  index: string;
  title: string;
  lead?: React.ReactNode;
  tone?: Tone;
}) {
  const c = HEAD[tone];
  return (
    <div className={`grid grid-cols-1 gap-x-10 gap-y-4 border-t-2 pt-7 lg:grid-cols-12 ${c.rule}`}>
      <div className={`font-mono text-[40px] font-light leading-none tracking-[-0.04em] tabular-nums lg:col-span-3 lg:text-[52px] ${c.index}`}>
        {index}
      </div>
      <div className="lg:col-span-9">
        <h2 className={`text-balance text-[34px] font-light leading-[1.1] tracking-[-0.025em] sm:text-[44px] lg:text-[52px] ${c.title}`}>
          {title}
        </h2>
        {lead && <p className={`mt-5 max-w-3xl text-pretty text-[16.5px] leading-[1.8] ${c.lead}`}>{lead}</p>}
      </div>
    </div>
  );
}

const PILLARS = [
  {
    code: "1",
    title: "Lightweight & Concise & Natural",
    text: "Lightweight, concise, consistent syntax design, easy to master and quickly get started",
  },
  {
    code: "2",
    title: "Safe & Reliable",
    text: "Strong typing, static analysis and compilation, memory safety, typed error handling, easily write safe and reliable software",
  },
  {
    code: "3",
    title: "High Performance",
    text: "Direct native machine code, portable and extensible assembly, zero-overhead C FFI, and shared-stack coroutines—built for fast compilation and peak runtime performance",
  },
];

export function Pillars() {
  return (
    <div className="space-y-14">
      <div className="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-3">
        {PILLARS.map((p) => (
          <div key={p.title} className="border-t border-[#FAFAF8]/35 pt-5">
            <div className="font-mono text-[12px] font-medium text-[#FAFAF8]/70">{p.code}</div>
            <h3 className="mt-3 text-[20px] font-medium leading-snug text-[#FAFAF8]">{p.title}</h3>
            <p className="mt-3 text-pretty text-[15px] leading-[1.8] text-[#FAFAF8]/85">{p.text}</p>
          </div>
        ))}
      </div>

      {/* Dual-mode compare: unified open two-column layout directly on the red band, matching the three pillars above */}
      <div className="grid grid-cols-1 gap-x-12 gap-y-12 lg:grid-cols-2 lg:gap-x-16">
        <div className="border-t-2 border-[#FAFAF8]/75 pt-6">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-[15px] font-medium text-[#FAFAF8]">main.x</span>
            <span aria-hidden className="font-mono text-[13px] text-[#FAFAF8]/40">
              /
            </span>
            <span className="text-[13px] tracking-[0.02em] text-[#FAFAF8]/75">Peak Performance</span>
          </div>
          <h3 className="mt-5 text-[24px] font-light tracking-[-0.02em] text-[#FAFAF8]">
            No-GC &amp; Manual Memory
          </h3>
          <ul className="mt-4 space-y-2.5 text-[15px] leading-[1.78] text-[#FAFAF8]/85">
            <li className="flex items-baseline gap-3">
              <span className="font-mono text-[11px] text-[#FAFAF8]/50">—</span>
              <span>Portable, maintainable, and extensible assembly</span>
            </li>
            <li className="flex items-baseline gap-3">
              <span className="font-mono text-[11px] text-[#FAFAF8]/50">—</span>
              <span>No GC, no coroutine scheduler, no runtime startup overhead</span>
            </li>
            <li className="flex items-baseline gap-3">
              <span className="font-mono text-[11px] text-[#FAFAF8]/50">—</span>
              <span>
                System ABI compatibility with C FFI and{" "}
                <code className="bg-[#FAFAF8]/15 px-1.5 py-0.5 font-mono text-[12.5px] text-[#FAFAF8]">.n</code>{" "}
                interop
              </span>
            </li>
          </ul>
        </div>

        <div className="border-t-2 border-[#FAFAF8]/75 pt-6">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-[15px] font-medium text-[#FAFAF8]">main.n</span>
            <span aria-hidden className="font-mono text-[13px] text-[#FAFAF8]/40">
              /
            </span>
            <span className="text-[13px] tracking-[0.02em] text-[#FAFAF8]/75">Concise &amp; Elegant</span>
          </div>
          <h3 className="mt-5 text-[24px] font-light tracking-[-0.02em] text-[#FAFAF8]">
            GC &amp; Shared-Stack Coroutines
          </h3>
          <ul className="mt-4 space-y-2.5 text-[15px] leading-[1.78] text-[#FAFAF8]/85">
            <li className="flex items-baseline gap-3">
              <span className="font-mono text-[11px] text-[#FAFAF8]/50">—</span>
              <span>High-performance GC and tcmalloc-inspired memory allocator</span>
            </li>
            <li className="flex items-baseline gap-3">
              <span className="font-mono text-[11px] text-[#FAFAF8]/50">—</span>
              <span>Shared-stack coroutine scheduler and libuv-based network IO</span>
            </li>
            <li className="flex items-baseline gap-3">
              <span className="font-mono text-[11px] text-[#FAFAF8]/50">—</span>
              <span>
                Direct <code className="bg-[#FAFAF8]/15 px-1.5 py-0.5 font-mono text-[12.5px] text-[#FAFAF8]">import</code>{" "}
                and calls into{" "}
                <code className="bg-[#FAFAF8]/15 px-1.5 py-0.5 font-mono text-[12.5px] text-[#FAFAF8]">.x</code> modules
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

const CONCURRENCY_TOKENS = ["go", "future", "channel", "select"];

const TARGET_MATRIX = [
  { os: "Linux", format: "ELF", archs: ["amd64", "arm64", "riscv64"] },
  { os: "macOS", format: "Mach-O", archs: ["amd64", "arm64"] },
  { os: "Windows", format: "COFF / PE", archs: ["amd64"] },
];

const FFI_CODE = `import libc

fn main() {
    f64 r = libc.sqrt(144.0)
    println(r) // 12.000000
}`;

const MACRO_CODE = `macro sum_to(literal n) -> {
    int total = 0
    for int i = 1; i <= n.val; i += 1 {
        total += i
    }
    return quote {
        $total
    }
}

fn main() {
    println(@sum_to(100)) // 5050
}`;

// What one VADD of an f64x8 becomes on each target, taken from the disassembly of a compiled program.
const ASM_CODE = `f64x8 s = VADD x, y`;
const ASM_ROWS = [
  { arch: "arm64", level: "NEON", inst: "fadd v.2d", count: 4 },
  { arch: "amd64", level: "SSE", inst: "addpd xmm", count: 4 },
  { arch: "amd64", level: "AVX2 · --cpu x86-64-v3", inst: "vaddpd ymm", count: 2 },
  { arch: "amd64", level: "AVX-512 · --cpu x86-64-v4", inst: "vaddpd zmm", count: 1 },
];

const TYPE_TOKENS = ["generics", "enum", "tagged union", "interface", "nullable(?)", "errable(!)"];
const TOOL_TOKENS = ["npkg", "lsp", "nax fmt", "test"];

export function Features() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      <div className="flex flex-col border-t-2 border-[#0E0E10] bg-[#FAFAF8] p-8 sm:p-9 lg:col-span-5">
        <h3 className="text-[22px] font-medium tracking-[-0.015em] text-[#0E0E10]">Built-in Concurrency</h3>
        <p className="mt-3 text-pretty text-[15.5px] leading-[1.8] text-[#525252]">
          Built-in concurrency primitives go, future, channel and select, on shared stack coroutines that switch millions
          of times per second
        </p>
        <div className="mt-auto pt-8">
          <div className="grid grid-cols-2 gap-px bg-[#0E0E10]/10">
            {CONCURRENCY_TOKENS.map((token) => (
              <div key={token} className="bg-[#F0F0EE] px-4 py-3 font-mono text-[13px] font-medium text-[#0E0E10]">
                {token}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col border-t-2 border-[#0E0E10] bg-[#FAFAF8] p-8 sm:p-9 lg:col-span-7">
        <h3 className="text-[22px] font-medium tracking-[-0.015em] text-[#0E0E10]">Native Toolchain</h3>
        <p className="mt-3 text-pretty text-[15.5px] leading-[1.8] text-[#525252]">
          Compiles straight to machine code of the target platform without LLVM, with its own assembler and ELF, Mach-O
          and COFF/PE linkers, and supports cross-compilation
        </p>
        <div className="mt-auto pt-8">
          <div className="border-t border-[#0E0E10]/15">
            {TARGET_MATRIX.map((row) => (
              <div
                key={row.os}
                className="grid grid-cols-[5.5rem_5.5rem_1fr] items-center gap-3 border-b border-[#0E0E10]/10 py-2.5 text-[13px]"
              >
                <span className="font-medium text-[#0E0E10]">{row.os}</span>
                <span className="font-mono text-[11.5px] text-[#737373]">{row.format}</span>
                <div className="flex flex-wrap gap-1.5">
                  {row.archs.map((arch) => (
                    <span key={arch} className="bg-[#F0F0EE] px-2 py-0.5 font-mono text-[11.5px] text-[#252524]">
                      {arch}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col border-t-2 border-[#0E0E10] bg-[#FAFAF8] p-8 sm:p-9 lg:col-span-6">
        <h3 className="text-[22px] font-medium tracking-[-0.015em] text-[#0E0E10]">Zero-Overhead C FFI</h3>
        <p className="mt-3 text-pretty text-[15.5px] leading-[1.8] text-[#525252]">
          Call C standard library functions without any performance loss, and link static libraries built by any
          language
        </p>
        <div className="mt-auto pt-8">
          <div className="overflow-x-auto bg-[#F0F0EE] px-5 py-4">
            <CodeSnippet code={FFI_CODE} theme="light" showLineNumbers className="text-[12.5px] leading-[1.75]" />
          </div>
        </div>
      </div>

      <div className="flex flex-col border-t-2 border-[#0E0E10] bg-[#FAFAF8] p-8 sm:p-9 lg:col-span-6">
        <h3 className="text-[22px] font-medium tracking-[-0.015em] text-[#0E0E10]">Type System and Tooling</h3>
        <p className="mt-3 text-pretty text-[15.5px] leading-[1.8] text-[#525252]">
          A complete type system with generics, enum, tagged union, interface, nullable(?) and errable(!). The npkg
          package manager, editor LSP support, nax fmt, and tests written directly in source files
        </p>
        <div className="mt-auto space-y-4 pt-8">
          <div className="flex flex-wrap gap-1.5">
            {TYPE_TOKENS.map((chip) => (
              <span key={chip} className="bg-[#F0F0EE] px-2.5 py-1.5 font-mono text-[12px] text-[#252524]">
                {chip}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5 border-t border-[#0E0E10]/10 pt-4">
            {TOOL_TOKENS.map((chip) => (
              <span key={chip} className="bg-[#0E0E10] px-2.5 py-1.5 font-mono text-[12px] text-[#FAFAF8]">
                {chip}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col border-t-2 border-[#0E0E10] bg-[#FAFAF8] p-8 sm:p-9 lg:col-span-5">
        <h3 className="text-[22px] font-medium tracking-[-0.015em] text-[#0E0E10]">Compile-Time Macros</h3>
        <p className="mt-3 text-pretty text-[15.5px] leading-[1.8] text-[#525252]">
          Hygienic macros expanded at compile time, with quote templates and multiple patterns, and macro bodies that run
          as code in the compiler
        </p>
        <div className="mt-auto pt-8">
          <div className="overflow-x-auto bg-[#F0F0EE] px-5 py-4">
            <CodeSnippet code={MACRO_CODE} theme="light" showLineNumbers className="text-[12.5px] leading-[1.75]" />
          </div>
        </div>
      </div>

      <div className="flex flex-col border-t-2 border-[#0E0E10] bg-[#FAFAF8] p-8 sm:p-9 lg:col-span-7">
        <h3 className="text-[22px] font-medium tracking-[-0.015em] text-[#0E0E10]">Portable Assembly</h3>
        <p className="mt-3 text-pretty text-[15.5px] leading-[1.8] text-[#525252]">
          Assembly written in .x files with typed variables, automatic register allocation and ABI, and SIMD vector types
          from 128 to 512 bits, built for arm64, amd64 and riscv64 from one source, with custom machine instructions via
          inst
        </p>
        <div className="mt-auto space-y-4 pt-8">
          <div className="overflow-x-auto bg-[#F0F0EE] px-5 py-3">
            <CodeSnippet code={ASM_CODE} theme="light" className="text-[12.5px] leading-[1.75]" />
          </div>
          <div className="border-t border-[#0E0E10]/15">
            {ASM_ROWS.map((row) => (
              <div
                key={row.level}
                className="grid grid-cols-[4rem_minmax(0,1fr)] items-center gap-x-3 gap-y-1 border-b border-[#0E0E10]/10 py-2.5 text-[13px] sm:grid-cols-[4rem_14rem_1fr]"
              >
                <span className="font-medium text-[#0E0E10]">{row.arch}</span>
                <span className="font-mono text-[11.5px] text-[#737373]">{row.level}</span>
                <span className="col-span-2 flex items-center gap-2 sm:col-span-1">
                  <span className="bg-[#F0F0EE] px-2 py-0.5 font-mono text-[11.5px] text-[#252524]">{row.inst}</span>
                  <span className="font-mono text-[11.5px] text-[#737373]">× {row.count}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const USE_CASES = [
  { title: "Server Applications", text: "API, command line, MCP services, network middleware" },
  { title: "Systems Programming", text: "Operating systems, IoT, container systems" },
  { title: "Game Development", text: "Game engines and game development" },
  { title: "Explore Possibilities", text: "Databases, programming education, GUI, computer science ..." },
];

export function UseCases() {
  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {USE_CASES.map(({ title, text }, i) => (
        <div key={title} className="border-t-2 border-[#0E0E10] pt-5">
          <div className="font-mono text-[12px] font-medium tracking-[0.12em] text-nax-red">
            {String(i + 1).padStart(2, "0")}
          </div>
          <h3 className="mt-3 text-[21px] font-medium leading-snug text-[#0E0E10]">{title}</h3>
          <p className="mt-2.5 text-pretty text-[15px] leading-[1.8] text-[#525252]">{text}</p>
        </div>
      ))}
    </div>
  );
}

const PROJECTS = [
  {
    name: "cpui-x",
    text: "Lightweight native desktop UI library rendered purely on CPU",
    href: "https://github.com/weiwenhao/cpui-x",
  },
  {
    name: "nacoo",
    text: "macOS launcher built on cpui-x, only 4 MB binary",
    href: "https://github.com/weiwenhao/nacoo",
  },
  {
    name: "naxui",
    text: "Native GPU-rendered declarative UI framework for desktop and Web",
    href: "https://github.com/wzzc-dev/naxui",
  },
  { name: "Dbdriver", text: "mysql/postgresql/redis driver", href: "https://github.com/weiwenhao/dbdriver" },
  {
    name: "API Framework",
    text: "RESTful API example, also usable as an API framework",
    href: "https://github.com/weiwenhao/emoji-api",
  },
  { name: "Parker", text: "Lightweight packaging tool", href: "https://github.com/weiwenhao/parker" },
  { name: "Llama.n", text: "Llama2 implementation in the Nax language", href: "https://github.com/weiwenhao/llama.n" },
  { name: "Tetris Game", text: "Tetris game, macOS only", href: "https://github.com/weiwenhao/tetris" },
  {
    name: "Playground Server",
    text: "Playground server API implementation",
    href: "https://github.com/weiwenhao/playground",
  },
];

export function ProjectList() {
  return (
    <div>
      <div className="border-b-2 border-[#0E0E10] pb-4">
        <h3 className="text-[22px] font-medium tracking-[-0.015em] text-[#0E0E10]">Projects Built with Nax</h3>
      </div>
      <ul className="divide-y divide-[#0E0E10]/[0.12]">
        {PROJECTS.map((p, i) => (
          <li key={p.name}>
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group -mx-3 grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 gap-y-1 px-3 py-5 transition-colors hover:bg-[#F0F0EE] md:grid-cols-[3rem_14rem_1fr_auto]"
            >
              <span className="font-mono text-[12px] tabular-nums text-nax-red">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-[18px] font-medium text-[#0E0E10] transition-colors group-hover:text-nax-red">
                {p.name}
              </span>
              <span className="col-start-2 text-[14.5px] leading-relaxed text-[#525252] md:col-start-auto">
                {p.text}
              </span>
              <ArrowUpRight
                aria-hidden
                className="col-start-3 row-start-1 h-4 w-4 justify-self-end text-[#737373] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-nax-red md:col-start-auto md:row-start-auto"
              />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

const REGULAR_SPONSORS = ["cn-lang", "zhangchunlin", "mmachatschek", "infinilabs"];

export function Sponsors() {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="lg:col-start-4 lg:col-span-9">
        <a
          href="https://github.com/linky6565"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center justify-between gap-4 bg-[#0E0E10] p-5 text-[#FAFAF8] transition-colors hover:bg-[#17171A] sm:p-6"
        >
          <span aria-hidden className="absolute inset-y-0 left-0 w-[3px] bg-nax-red" />
          <div className="flex items-center gap-4 pl-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://github.com/linky6565.png"
              alt="linky6565 logo"
              width={48}
              height={48}
              loading="lazy"
              className="h-12 w-12 border border-[#FAFAF8]/15 bg-[#FAFAF8]/10 object-cover"
            />
            <div>
              <div className="font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#F25C59]">
                Special Sponsor
              </div>
              <div className="mt-1 font-mono text-[16px] font-medium text-[#FAFAF8]">linky6565</div>
            </div>
          </div>
          <ArrowUpRight
            aria-hidden
            className="h-4 w-4 shrink-0 text-[#FAFAF8]/45 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-nax-red"
          />
        </a>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {REGULAR_SPONSORS.map((name) => (
            <a
              key={name}
              href={`https://github.com/${name}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 border border-[#0E0E10]/10 bg-[#FAFAF8] p-3.5 transition-colors hover:border-[#0E0E10]"
            >
              <div className="flex min-w-0 items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://github.com/${name}.png`}
                  alt={`${name} logo`}
                  width={32}
                  height={32}
                  loading="lazy"
                  className="h-8 w-8 shrink-0 bg-[#F0F0EE] object-cover"
                />
                <span className="truncate font-mono text-[13px] text-[#252524] group-hover:text-[#0E0E10]">
                  {name}
                </span>
              </div>
              <ArrowUpRight
                aria-hidden
                className="h-3.5 w-3.5 shrink-0 text-[#737373] transition-colors group-hover:text-nax-red"
              />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
