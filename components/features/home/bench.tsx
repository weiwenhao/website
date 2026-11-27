// Benchmark charts for the landing page, on the ink band. The numbers are the ones in the nax README (Nax v0.7.2).
// One metric per chart (a time and a memory figure never share an axis). Nax is the one accent
// color, the rest are neutral gray; every bar is labeled at its tip and every chart has a table twin.

type Row = { name: string; value: number; label: string };

type Chart = {
  id: string;
  title: string;
  unit: string;
  better: string;
  rows: Row[];
};

// Three headline figures taken from the charts below.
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
    unit: "seconds",
    better: "lower is better",
    rows: [
      { name: "Rust", value: 1.7, label: "~1.7 s" },
      { name: "Nax", value: 2.4, label: "~2.4 s" },
      { name: "Go", value: 2.4, label: "~2.4 s" },
      { name: "Node.js", value: 6.0, label: "~6.0 s" },
    ],
  },
  {
    id: "pi",
    title: "Computing π, 1 billion iterations",
    unit: "milliseconds",
    better: "lower is better",
    rows: [
      { name: "Nax", value: 512, label: "~512 ms" },
      { name: "Go", value: 512, label: "~512 ms" },
      { name: "Rust", value: 552, label: "~552 ms" },
      { name: "Node.js", value: 850, label: "~850 ms" },
    ],
  },
];

function BarChart({ chart }: { chart: Chart }) {
  const max = Math.max(...chart.rows.map((r) => r.value));
  return (
    <figure aria-labelledby={`bench-${chart.id}`} className="border border-white/20 p-6 sm:p-7">
      <figcaption>
        <h3 id={`bench-${chart.id}`} className="text-[16px] font-bold text-white">
          {chart.title}
        </h3>
      </figcaption>

      <div aria-hidden="true" className="mt-7 space-y-3.5">
        {chart.rows.map((row) => {
          const isNax = row.name === "Nax";
          return (
            <div key={row.name} className="grid grid-cols-[3.75rem_minmax(0,1fr)_5.25rem] items-center gap-3">
              <span className={`text-[13px] ${isNax ? "font-bold text-white" : "text-zinc-400"}`}>{row.name}</span>
              <div className="min-w-0">
                <div
                  title={`${row.name}: ${row.label} ${chart.unit}`}
                  className={`h-3 min-w-[4px] ${isNax ? "bg-nax-red" : "bg-zinc-600"}`}
                  style={{ width: `${(row.value / max) * 100}%` }}
                />
              </div>
              <span
                className={`whitespace-nowrap text-right font-mono text-[12.5px] tabular-nums ${
                  isNax ? "font-semibold text-white" : "text-zinc-400"
                }`}
              >
                {row.label}
              </span>
            </div>
          );
        })}
      </div>

      <table className="sr-only">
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
    </figure>
  );
}

export function Benchmarks() {
  return (
    <div>
      <dl className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {STATS.map((s) => (
          <div key={s.label} className="min-w-0 border-2 border-white p-6 xl:p-8">
            <dt className="text-[14px] text-zinc-400">{s.label}</dt>
            <dd className="mt-4">
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="text-[48px] font-bold leading-none tracking-[-0.04em] text-nax-red md:text-[36px] lg:text-[48px] xl:text-[60px]">
                  {s.value}
                </span>
                <span className="text-base text-zinc-300 xl:text-lg">{s.unit}</span>
              </div>
              <div className="mt-4 text-[15px] text-zinc-400">{s.note}</div>
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {CHARTS.map((chart) => (
          <BarChart key={chart.id} chart={chart} />
        ))}
      </div>

      <p className="mt-8 text-[13px] leading-[1.9] text-zinc-400">
        Environment: Nax v0.7.2, Go 1.25.5, Rust 1.92.0, Node.js v25.2.0, Linux virtual machine (aarch64, Apple M4, 9 cores, 8 GB).
        <br className="hidden sm:inline" />
        The full data and the methods are in the{" "}
        <a
          href="https://github.com/nature-lang/benchmark"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 transition-colors hover:text-nax-red"
        >
          benchmark repository
        </a>
        .
      </p>
    </div>
  );
}
