'use client';

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, Copy, ExternalLink, Play, RotateCw } from "lucide-react";
import { CodeSnippet } from "@/components/features/home/code-snippet";
import { EXAMPLES } from "@/components/features/home/examples";
import { PLAYGROUND_TIMEOUT_MS, runPlayground, type PlaygroundMode } from "@/lib/playground-api";

export type Mode = PlaygroundMode;

const MODES: Mode[] = ["n", "x"];

// The tabs of each run mode, labeled with the example ids from examples.ts.
// The five before the last tab are language features supported by both modes, and the last tab shows cross-mode interop.
// macro works in both modes too: in .n it follows them, in .x it sits at the front with asm and inst, the newest features.
const SHARED = ["error", "nullable", "match", "generics", "interface"];
const IDS: Record<Mode, string[]> = {
  n: ["http", "coroutine", "channel", "json", ...SHARED, "macro", "interop"],
  x: ["arena", "asm", "inst", "macro", "heap", "vec", "libc", ...SHARED, "interop"],
};

const find = (mode: Mode, id: string) => EXAMPLES.find((e) => e.id === id && e.file.endsWith(`.${mode}`))!;

type RunState =
  | { kind: "idle" }
  | { kind: "running" }
  | { kind: "done"; output: string; elapsedMs: number }
  | { kind: "error"; message: string };

// n is the paper editor, x the ink one; both stay strictly zero-radius to match the Swiss grid.
const THEME = {
  n: {
    snippet: "light" as const,
    frame: "border-[#0E0E10]/20 bg-[#FAFAF8] shadow-[10px_10px_0_0_rgba(14,14,16,0.16)]",
    line: "border-[#0E0E10]/10",
    bar: "bg-[#F0F0EE]",
    spec: "text-[#737373]",
    file: "text-[#525252] hover:text-[#0E0E10]",
    fileOn: "bg-[#FAFAF8] text-[#0E0E10]",
    copy: "text-[#525252] hover:text-[#0E0E10]",
    iconBtn: "text-[#525252] hover:bg-[#0E0E10]/[0.06] hover:text-[#0E0E10]",
    tabs: "bg-[#FAFAF8]",
    tab: "text-[#737373] hover:text-[#0E0E10]",
    tabOn: "font-medium text-[#0E0E10]",
    underline: "bg-nax-red",
    scroll: "[scrollbar-color:#D4D4D2_transparent]",
    out: "bg-[#F0F0EE]/85",
    cmd: "text-[#525252]",
    cmdHover: "hover:text-[#0E0E10]",
    prompt: "text-[#A3A3A3]",
    result: "text-[#0E0E10]",
    muted: "text-[#737373]",
    run: "text-[#0E0E10] hover:text-nax-red",
    error: "text-[#CF222E]",
    live: "text-[#116329]",
  },
  x: {
    snippet: "dark" as const,
    frame: "border-[#FAFAF8]/15 bg-[#141416] shadow-[10px_10px_0_0_rgba(237,72,69,0.22)]",
    line: "border-[#FAFAF8]/10",
    bar: "bg-[#0B0B0D]",
    spec: "text-[#FAFAF8]/45",
    file: "text-[#FAFAF8]/45 hover:text-[#FAFAF8]/85",
    fileOn: "bg-[#141416] text-[#FAFAF8]",
    copy: "text-[#FAFAF8]/55 hover:text-[#FAFAF8]",
    iconBtn: "text-[#FAFAF8]/55 hover:bg-[#FAFAF8]/[0.08] hover:text-[#FAFAF8]",
    tabs: "bg-[#141416]",
    tab: "text-[#FAFAF8]/45 hover:text-[#FAFAF8]",
    tabOn: "font-medium text-[#FAFAF8]",
    underline: "bg-nax-red",
    scroll: "[scrollbar-color:#3A3A3E_transparent]",
    out: "bg-[#0E0E10]",
    cmd: "text-[#FAFAF8]/60",
    cmdHover: "hover:text-[#FAFAF8]",
    prompt: "text-[#FAFAF8]/30",
    result: "text-[#FAFAF8]",
    muted: "text-[#FAFAF8]/50",
    run: "text-[#FAFAF8] hover:text-nax-red",
    error: "text-[#FF7B72]",
    live: "text-[#9FE3B6]",
  },
};

// The hero code window. Every band keeps a fixed height so switching modes, tabs, or running live never shifts the hero.
export function CodeBlock({ mode, onModeChange }: { mode: Mode; onModeChange: (mode: Mode) => void }) {
  const [picked, setPicked] = useState<Record<Mode, string>>({ n: IDS.n[0], x: IDS.x[0] });
  const [copied, setCopied] = useState(false);
  const [runState, setRunState] = useState<RunState>({ kind: "idle" });
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeRun = useRef<AbortController | null>(null);
  const t = THEME[mode];
  const activeId = picked[mode];
  const example = find(mode, activeId);

  const clearCopyState = () => {
    if (copyTimer.current) {
      clearTimeout(copyTimer.current);
      copyTimer.current = null;
    }
    setCopied(false);
  };

  useEffect(() => {
    return () => {
      if (copyTimer.current) {
        clearTimeout(copyTimer.current);
      }
      activeRun.current?.abort();
    };
  }, []);

  useEffect(() => {
    clearCopyState();
    activeRun.current?.abort();
    activeRun.current = null;
    setRunState({ kind: "idle" });
  }, [mode, activeId]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(example.code);
      if (copyTimer.current) {
        clearTimeout(copyTimer.current);
      }
      setCopied(true);
      copyTimer.current = setTimeout(() => {
        copyTimer.current = null;
        setCopied(false);
      }, 1600);
    } catch {
      // clipboard may be unavailable; the code stays selectable
    }
  };

  const runLive = async () => {
    if (!example.browser || runState.kind === "running") {
      return;
    }

    activeRun.current?.abort();
    const controller = new AbortController();
    activeRun.current = controller;
    let timedOut = false;
    const timeoutId = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, PLAYGROUND_TIMEOUT_MS);

    const startedAt = performance.now();
    setRunState({ kind: "running" });

    try {
      const output = await runPlayground(example.code, mode, controller.signal);
      if (activeRun.current !== controller) {
        return;
      }
      setRunState({
        kind: "done",
        output: output.replace(/\r?\n$/, ""),
        elapsedMs: Math.round(performance.now() - startedAt),
      });
    } catch (error) {
      if (controller.signal.aborted && !timedOut) {
        return;
      }
      if (activeRun.current !== controller) {
        return;
      }
      const message = timedOut
        ? "Request timed out"
        : error instanceof Error
          ? error.message
          : String(error);
      setRunState({ kind: "error", message });
    } finally {
      clearTimeout(timeoutId);
      if (activeRun.current === controller) {
        activeRun.current = null;
      }
    }
  };

  const isRunning = runState.kind === "running";

  return (
    <div className={`overflow-hidden rounded-none border transition-all duration-500 ${t.frame}`}>
      {/* Chrome top bar: sharp file tabs + architectural mode spec + action icons */}
      <div className={`flex h-11 items-stretch border-b pr-2.5 transition-colors duration-500 sm:pr-3 ${t.line} ${t.bar}`}>
        <div role="tablist" aria-label="Run modes" className="flex shrink-0 items-stretch">
          {MODES.map((m) => {
            const selected = m === mode;
            return (
              <button
                key={m}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls="hero-panel"
                onClick={() => onModeChange(m)}
                className={`relative -mb-px flex items-center whitespace-nowrap border-r border-t-2 px-4 font-mono text-[13px] transition-colors duration-300 sm:px-5 ${
                  selected ? `${t.line} border-t-nax-red font-medium ${t.fileOn}` : `border-t-transparent ${t.line} ${t.file}`
                }`}
              >
                main<span className="text-nax-red">.{m}</span>
              </button>
            );
          })}
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-0.5 self-center">
          {example.browser && (
            <Link
              href={
                mode === "x"
                  ? `/playground#mode=x&code=${encodeURIComponent(example.code)}`
                  : `/playground#code=${encodeURIComponent(example.code)}`
              }
              title="Open in Playground"
              aria-label="Open in Playground"
              className={`inline-flex h-7 w-7 items-center justify-center rounded-none transition-colors ${t.iconBtn}`}
            >
              <ExternalLink aria-hidden className="h-3.5 w-3.5" />
            </Link>
          )}
          <button
            type="button"
            onClick={copy}
            title={copied ? "Copied" : "Copy"}
            aria-label={copied ? "Copied" : "Copy"}
            className={`inline-flex h-7 w-7 items-center justify-center rounded-none transition-colors ${copied ? t.live : t.iconBtn}`}
          >
            {copied ? <Check aria-hidden className="h-3.5 w-3.5" /> : <Copy aria-hidden className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {/* Single-row syntax example tabs */}
      <div
        role="tablist"
        aria-label="Syntax examples"
        className={`no-scrollbar flex h-[41px] flex-nowrap items-stretch overflow-x-auto border-b px-2 transition-colors duration-500 ${t.line} ${t.tabs}`}
      >
        {IDS[mode].map((id) => {
          const selected = id === activeId;
          return (
            <button
              key={id}
              role="tab"
              type="button"
              id={`hero-tab-${mode}-${id}`}
              aria-selected={selected}
              aria-controls="hero-panel"
              onClick={() => setPicked((p) => ({ ...p, [mode]: id }))}
              className={`relative shrink-0 whitespace-nowrap px-2 font-mono text-[11.5px] transition-colors ${selected ? t.tabOn : t.tab}`}
            >
              {id}
              {selected && <span aria-hidden className={`absolute inset-x-2 bottom-0 h-[2px] ${t.underline}`} />}
            </button>
          );
        })}
      </div>

      {/* Fixed-height code panel with Swiss tabular line numbers */}
      <div
        role="tabpanel"
        id="hero-panel"
        aria-labelledby={`hero-tab-${mode}-${activeId}`}
        className={`h-[456px] overflow-auto px-5 py-4 [scrollbar-width:thin] ${t.scroll}`}
      >
        <CodeSnippet code={example.code} theme={t.snippet} showLineNumbers className="text-[13px] leading-[1.75]" />
      </div>

      {/* Fixed-height terminal output bar */}
      <div
        className={`flex h-[104px] flex-col border-t px-5 py-3 font-mono text-[12.5px] leading-6 transition-colors duration-500 ${t.line} ${t.out}`}
      >
        <div className="flex shrink-0 items-center justify-between gap-3">
          {example.browser ? (
            <button
              type="button"
              onClick={runLive}
              disabled={isRunning}
              className={`min-w-0 truncate text-left transition-colors disabled:pointer-events-none ${t.cmd} ${t.cmdHover}`}
            >
              <span className={`select-none ${t.prompt}`}>$ </span>
              {example.cmd}
            </button>
          ) : (
            <div className={`min-w-0 truncate ${t.cmd}`}>
              <span className={`select-none ${t.prompt}`}>$ </span>
              {example.cmd}
            </div>
          )}

          {example.browser && (
            <div className="flex shrink-0 items-center gap-3">
              {runState.kind === "done" && (
                <span className={`font-mono text-[11px] font-medium tabular-nums ${t.live}`}>
                  {(runState.elapsedMs / 1000).toFixed(1)}s
                </span>
              )}
              <button
                type="button"
                onClick={runLive}
                disabled={isRunning}
                className={`inline-flex items-center gap-1.5 font-mono text-[11.5px] font-medium uppercase tracking-[0.08em] transition-colors disabled:pointer-events-none disabled:opacity-50 ${
                  runState.kind === "done" || runState.kind === "error" ? t.copy : t.run
                }`}
              >
                {runState.kind === "done" || runState.kind === "error" ? (
                  <>
                    <RotateCw aria-hidden className="h-3 w-3" />
                    {runState.kind === "error" ? "Retry" : "Re-run"}
                  </>
                ) : (
                  <>
                    <Play aria-hidden className="h-2.5 w-2.5 fill-nax-red text-nax-red" />
                    {isRunning ? "Running..." : "Run"}
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        <div
          aria-live="polite"
          className={`mt-1 min-h-0 flex-1 overflow-auto whitespace-pre-wrap break-words [scrollbar-width:thin] ${t.scroll}`}
        >
          {runState.kind === "running" && <span className={t.muted}>Running in sandbox...</span>}
          {runState.kind === "error" && <span className={t.error}>Error: {runState.message}</span>}
          {runState.kind === "done" && <span className={t.result}>{runState.output}</span>}
          {runState.kind === "idle" && !example.browser && example.output && (
            <span className={t.result}>{example.output}</span>
          )}
        </div>
      </div>
    </div>
  );
}
