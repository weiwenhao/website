type Row = { name: string; value: number; label: string };

type Chart = {
  id: string;
  title: string;
  unit: string;
  better: string;
  rows: Row[];
};

type ModeGroup = {
  mode: "x" | "n";
  title: string;
  gridClass: string;
  charts: Chart[];
};

const GROUPS: ModeGroup[] = [
  {
    mode: "x",
    title: "X Mode",
    gridClass: "grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3",
    charts: [
      {
        id: "nacoo-size",
        title: "Binary Size",
        unit: "MB",
        better: "lower is better",
        rows: [
          { name: "Nax", value: 3.7, label: "~3.7 MB" },
          { name: "Rust", value: 4.9, label: "~4.9 MB" },
          { name: "Swift", value: 20.7, label: "~20.7 MB" },
        ],
      },
      {
        id: "nacoo-memory",
        title: "Runtime Memory",
        unit: "MB",
        better: "lower is better",
        rows: [
          { name: "Nax", value: 11.8, label: "~11.8 MB" },
          { name: "Rust", value: 16.8, label: "~16.8 MB" },
          { name: "Swift", value: 57.1, label: "~57.1 MB" },
        ],
      },
      {
        id: "nacoo-compile",
        title: "Compile Time",
        unit: "seconds",
        better: "lower is better",
        rows: [
          { name: "Nax", value: 1.1, label: "~1.1 s" },
          { name: "Rust", value: 50.1, label: "~50.1 s" },
          { name: "Swift", value: 205.6, label: "~205.6 s" },
        ],
      },
      {
        id: "nacoo-startup",
        title: "Startup Time",
        unit: "milliseconds",
        better: "lower is better",
        rows: [
          { name: "Nax", value: 121, label: "~121 ms" },
          { name: "Rust", value: 125, label: "~125 ms" },
          { name: "Swift", value: 359, label: "~359 ms" },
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
        title: "Computing π, 1B iterations (SIMD)",
        unit: "milliseconds",
        better: "lower is better",
        rows: [
          { name: "Nax SIMD", value: 139.3, label: "~139 ms" },
          { name: "C SIMD", value: 203.7, label: "~204 ms" },
          { name: "Rust SIMD", value: 216.1, label: "~216 ms" },
          { name: "Go", value: 294.8, label: "~295 ms" },
        ],
      },
    ],
  },
  {
    mode: "n",
    title: "N Mode",
    gridClass: "grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2",
    charts: [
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
    ],
  },
];

function BarChart({ chart }: { chart: Chart }) {
  const max = Math.max(...chart.rows.map((r) => r.value));
  return (
    <figure aria-labelledby={`bench-${chart.id}`} className="relative border-t border-[#FAFAF8]/15 pt-5">
      <figcaption>
        <h4 id={`bench-${chart.id}`} className="text-[15px] font-medium text-[#FAFAF8]">
          {chart.title}
        </h4>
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
    <div className="space-y-16">
      {GROUPS.map((group) => (
        <div key={group.mode}>
          <h3 className="border-t-2 border-[#FAFAF8]/85 pt-5 text-[18px] font-medium text-[#FAFAF8]">
            {group.title}
          </h3>

          <div className={`mt-8 grid ${group.gridClass}`}>
            {group.charts.map((chart) => (
              <BarChart key={chart.id} chart={chart} />
            ))}
          </div>
        </div>
      ))}

      <p className="border-t border-[#FAFAF8]/[0.12] pt-5 text-[13px] leading-[1.9] text-[#FAFAF8]/50">
        Environment: Apple M4. Sources:{" "}
        <a
          href="https://github.com/weiwenhao/nacoo/tree/main/benchmark"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#FAFAF8]/80 underline underline-offset-4 transition-colors hover:text-nax-red"
        >
          Nacoo
        </a>
        ,{" "}
        <a
          href="https://github.com/nature-lang/benchmark"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#FAFAF8]/80 underline underline-offset-4 transition-colors hover:text-nax-red"
        >
          benchmark
        </a>
        .
      </p>
    </div>
  );
}
