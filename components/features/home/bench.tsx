// Benchmark charts for the landing page, on the ink band. The numbers are the ones in the benchmark repository: fib and
// π are the asm mode results against the same algorithm in each language, the others the nax README's (Nax v0.7.2).
// One metric per chart; zero-based scales; Nax is the single accent bar; every chart has an accessible sr-only table twin.

type Row = { name: string; value: number; label: string };

type Chart = {
  id: string;
  title: string;
  unit: string;
  better: string;
  rows: Row[];
};

const STATS = [
  { value: "~73", unit: "ms", label: "100 million C function calls (sqrt)", note: "Go ~2,178 ms" },
  { value: "~969", unit: "MB", label: "Peak memory of 1 million coroutines", note: "Go ~2,580 MB" },
  { value: "~104,000", unit: "req/s", label: "HTTP server", note: "Go ~90,000, Node.js ~66,000" },
];

const CHARTS: Chart[] = [
  {
    id: "http",
    title: "HTTP server (req/s)",
    unit: "requests per second",
    better: "higher is better",
    rows: [
      { name: "Nax", value: 104000, label: "~104,000" },
      { name: "Go", value: 90000, label: "~90,000" },
      { name: "Node.js", value: 66000, label: "~66,000" },
    ],
  },
  {
    id: "coroutine-time",
    title: "1 million coroutines: creation time",
    unit: "milliseconds",
    better: "lower is better",
    rows: [
      { name: "Nax", value: 559, label: "~559 ms" },
      { name: "Go", value: 1035, label: "~1,035 ms" },
    ],
  },
  {
    id: "coroutine-memory",
    title: "1 million coroutines: peak memory",
    unit: "MB",
    better: "lower is better",
    rows: [
      { name: "Nax", value: 969, label: "~969 MB" },
      { name: "Go", value: 2580, label: "~2,580 MB" },
    ],
  },
  {
    id: "ffi",
    title: "100 million C function calls (sqrt)",
    unit: "milliseconds",
    better: "lower is better",
    rows: [
      { name: "Nax", value: 73, label: "~73 ms" },
      { name: "Go", value: 2178, label: "~2,178 ms" },
    ],
  },
  {
    id: "fib",
    title: "Fibonacci(45)",
    unit: "milliseconds",
    better: "lower is better",
    rows: [
      { name: "Nax", value: 482.1, label: "~482 ms" },
      { name: "Rust", value: 538.8, label: "~539 ms" },
      { name: "C", value: 551.8, label: "~552 ms" },
      { name: "Go", value: 824.6, label: "~825 ms" },
    ],
  },
  {
    id: "pi",
    title: "Computing π, 1 billion iterations",
    unit: "milliseconds",
    better: "lower is better",
    rows: [
      { name: "Nax SIMD", value: 139.3, label: "~139 ms" },
      { name: "C SIMD", value: 203.7, label: "~204 ms" },
      { name: "Rust SIMD", value: 216.1, label: "~216 ms" },
      { name: "Go", value: 294.8, label: "~295 ms" },
    ],
  },
];

function BarChart({ chart }: { chart: Chart }) {
  const max = Math.max(...chart.rows.map((r) => r.value));
  return (
    <figure aria-labelledby={`bench-${chart.id}`} className="relative border-t border-[#FAFAF8]/15 pt-5">
      <figcaption>
        <h3 id={`bench-${chart.id}`} className="text-[15px] font-medium text-[#FAFAF8]">
          {chart.title}
        </h3>
      </figcaption>

      <div aria-hidden="true" className="mt-6 space-y-3.5">
        {chart.rows.map((row) => {
          const isNax = row.name.startsWith("Nax");
          return (
            <div key={row.name} className="grid grid-cols-[4.5rem_minmax(0,1fr)_5rem] items-center gap-3">
              <span className={`text-[12.5px] ${isNax ? "font-semibold text-[#FAFAF8]" : "text-[#FAFAF8]/50"}`}>
                {row.name}
              </span>
              <div className="h-2.5 min-w-0 bg-[#FAFAF8]/[0.05]">
                <div
                  title={`${row.name}: ${row.label} ${chart.unit}`}
                  className={`h-full min-w-[3px] ${isNax ? "bg-nax-red" : "bg-[#FAFAF8]/25"}`}
                  style={{ width: `${(row.value / max) * 100}%` }}
                />
              </div>
              <span
                className={`whitespace-nowrap text-right font-mono text-[12px] tabular-nums ${
                  isNax ? "font-medium text-[#FAFAF8]" : "text-[#FAFAF8]/50"
                }`}
              >
                {row.label}
              </span>
            </div>
          );
        })}
      </div>

      <div className="sr-only">
        <table>
          <caption>
            {chart.title} ({chart.unit}, {chart.better})
          </caption>
          <thead>
            <tr>
              <th scope="col">Language</th>
              <th scope="col">Result</th>
            </tr>
          </thead>
          <tbody>
            {chart.rows.map((row) => (
              <tr key={row.name}>
                <th scope="row">{row.name}</th>
                <td>{row.label}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

export function Benchmarks() {
  return (
    <div>
      <dl className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
        {STATS.map((s) => (
          <div key={s.label} className="min-w-0 border-t-2 border-[#FAFAF8]/85 pt-5">
            <dt className="text-[13.5px] text-[#FAFAF8]/55">{s.label}</dt>
            <dd className="mt-4">
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="font-sans text-[42px] font-light leading-none tracking-[-0.04em] tabular-nums text-nax-red lg:text-[50px]">
                  {s.value}
                </span>
                <span className="font-mono text-[14px] text-[#FAFAF8]/60">{s.unit}</span>
              </div>
              <div className="mt-3 text-[14px] text-[#FAFAF8]/50">{s.note}</div>
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
        {CHARTS.map((chart) => (
          <BarChart key={chart.id} chart={chart} />
        ))}
      </div>

      <p className="mt-12 border-t border-[#FAFAF8]/[0.12] pt-5 text-[13px] leading-[1.9] text-[#FAFAF8]/50">
        Environment: Linux virtual machine (aarch64, Apple M4).
        <br className="hidden sm:inline" />
        The full data and the methods are in the{" "}
        <a
          href="https://github.com/nature-lang/benchmark"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#FAFAF8]/80 underline underline-offset-4 transition-colors hover:text-nax-red"
        >
          benchmark repository
        </a>
        .
      </p>
    </div>
  );
}
