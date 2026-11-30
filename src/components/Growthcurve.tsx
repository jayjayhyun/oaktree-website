import { useEffect, useRef, useState } from "react";

type Company = {
  name: string;
  category: string;
  tagline: string;
  url: string;
  growth: string; // seed, sprout, sapling, tree or forest
  ongoing: boolean; // true = you are still working with this company
  journey: { date: string; note: string }[]; // one entry per stage reached, e.g. { date: "Jan 2024", note: "Founded" }
};

const STAGES = [
  { key: "seed", label: "Seed" },
  { key: "sprout", label: "Sprout" },
  { key: "sapling", label: "Sapling" },
  { key: "tree", label: "Tree" },
  { key: "forest", label: "Forest" },
];
const stageIndex = (growth: string) => Math.max(0, STAGES.findIndex((s) => s.key === growth));

const COLORS = ["#15803d", "#0f766e", "#b45309", "#4338ca", "#be123c"]; // one per company
const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const DAY = 86400000;

// "Jan 2024" or "2024" -> a timestamp
const toTime = (date: string) => {
  const parts = date.trim().toLowerCase().split(/\s+/);
  const year = Number(parts[parts.length - 1]);
  const month = parts.length > 1 ? Math.max(0, MONTHS.indexOf(parts[0].slice(0, 3))) : 0;
  return Date.UTC(year, month, 1);
};

// Chart size (all in the SVG's own units)
const W = 1000, H = 380, LEFT = 100, RIGHT = 960, TOP = 24, BOTTOM = 336;
const stageY = (n: number) => BOTTOM - 20 - n * ((BOTTOM - TOP - 40) / 4);

const css = `
@keyframes gc-fade { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
@keyframes gc-ping { 0% { transform: scale(1); opacity: 0.6; } 100% { transform: scale(3); opacity: 0; } }
.gc-fade { animation: gc-fade 0.4s ease-out; }
.gc-ping { transform-box: fill-box; transform-origin: center; animation: gc-ping 2.4s ease-out infinite; }
@media (prefers-reduced-motion: reduce) { .gc-fade, .gc-ping { animation: none !important; } }
`;

const GrowthCurve = ({ companies }: { companies: Company[] }) => {
  const [selected, setSelected] = useState(0);
  const [inView, setInView] = useState(false);
  const [now, setNow] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => setNow(Date.now()), []);

  // Draws the lines when the chart scrolls into view
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!companies.length) return null;

  const series = companies.map((company, i) => {
    const stage = stageIndex(company.growth);
    const points = company.journey
      .slice(0, stage + 1)
      .map((entry, n) => ({ n, entry, t: toTime(entry.date) }))
      .filter((p) => Number.isFinite(p.t));
    return { company, stage, points, color: COLORS[i % COLORS.length] };
  });

  // Time scale: from just before the first milestone to today
  const times = series.flatMap((s) => s.points.map((p) => p.t));
  const start = (times.length ? Math.min(...times) : 0) - DAY * 60;
  const end = Math.max(now ?? 0, ...times, start + DAY) + DAY * 45;
  const x = (t: number) => LEFT + ((t - start) / (end - start)) * (RIGHT - LEFT);

  const ticks: { year: number; x: number }[] = [];
  for (let year = new Date(start).getUTCFullYear(), k = 0; k < 100; year++, k++) {
    const t = Date.UTC(year, 0, 1);
    if (t > end) break;
    if (t >= start) ticks.push({ year, x: x(t) });
  }

  const current = series[selected] ?? series[0];
  const drawOrder = series.map((_, i) => i).sort((a, b) => Number(a === selected) - Number(b === selected));

  return (
    <section className="relative z-10 pt-20">
      <style>{css}</style>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <h2 className="text-3xl font-bold text-gray-900">Growth over time</h2>
          <p className="mt-3 text-gray-600">
            Each line follows one company from its first day to the stage it has reached today. A line rises every time a company reaches a new stage. Select a company to see its milestones.
          </p>
        </div>

        <div className="mb-4 flex flex-wrap gap-2">
          {series.map((s, i) => (
            <button
              key={s.company.name}
              type="button"
              aria-pressed={i === selected}
              onClick={() => setSelected(i)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                i === selected ? "border-gray-900 bg-gray-900 text-white" : "border-gray-300 text-gray-700 hover:border-gray-500"
              }`}
            >
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: s.color }} />
              {s.company.name}
            </button>
          ))}
        </div>

        <div ref={ref} className="overflow-x-auto rounded-2xl border border-gray-200 bg-white p-4 sm:p-6">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label="Chart of the stage each company has reached over time"
            className="h-auto w-full min-w-[640px]"
          >
            {STAGES.map((stage, n) => (
              <g key={stage.key}>
                <line x1={LEFT} x2={RIGHT} y1={stageY(n)} y2={stageY(n)} className="stroke-gray-200" />
                <text x={LEFT - 14} y={stageY(n) + 5} textAnchor="end" fontSize="15" className="fill-gray-500">
                  {stage.label}
                </text>
              </g>
            ))}

            {ticks.map((tick) => (
              <g key={tick.year}>
                <line x1={tick.x} x2={tick.x} y1={TOP} y2={BOTTOM} className="stroke-gray-100" />
                <text x={tick.x} y={BOTTOM + 28} textAnchor="middle" fontSize="15" className="fill-gray-500">
                  {tick.year}
                </text>
              </g>
            ))}

            {now !== null && (
              <g>
                <line x1={x(now)} x2={x(now)} y1={TOP} y2={BOTTOM} strokeDasharray="4 5" className="stroke-gray-300" />
                <text x={x(now)} y={TOP - 8} textAnchor="end" fontSize="14" className="fill-gray-500">Today</text>
              </g>
            )}

            {drawOrder.map((i) => {
              const s = series[i];
              const active = i === selected;
              const last = s.points[s.points.length - 1];
              const d = s.points.map((p, k) => `${k ? "L" : "M"}${x(p.t)} ${stageY(p.n)}`).join(" ");

              return (
                <g key={s.company.name} className="transition-opacity duration-300" style={{ opacity: active ? 1 : 0.3 }}>
                  <path
                    d={d}
                    pathLength={1}
                    fill="none"
                    stroke={s.color}
                    strokeWidth={active ? 3.5 : 2.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray="1"
                    strokeDashoffset={inView ? 0 : 1}
                    className="transition-[stroke-dashoffset] duration-[1400ms] ease-out motion-reduce:transition-none"
                    style={{ transitionDelay: `${i * 250}ms` }}
                  />

                  {/* Still at this stage today */}
                  {last && s.company.ongoing && now !== null && (
                    <>
                      <path
                        d={`M${x(last.t)} ${stageY(last.n)}H${x(now)}`}
                        fill="none"
                        stroke={s.color}
                        strokeWidth="2.5"
                        strokeDasharray="6 6"
                        className="transition-opacity duration-700 motion-reduce:transition-none"
                        style={{ opacity: inView ? 1 : 0, transitionDelay: `${1400 + i * 250}ms` }}
                      />
                      <circle cx={x(now)} cy={stageY(last.n)} r="5" fill={s.color} />
                      <circle cx={x(now)} cy={stageY(last.n)} r="5" fill="none" stroke={s.color} strokeWidth="2" className="gc-ping" />
                    </>
                  )}

                  {s.points.map((p, k) => (
                    <circle
                      key={p.n}
                      cx={x(p.t)}
                      cy={stageY(p.n)}
                      r="6.5"
                      fill="#ffffff"
                      stroke={s.color}
                      strokeWidth="3"
                      className="cursor-pointer transition-opacity duration-500 motion-reduce:transition-none"
                      style={{ opacity: inView ? 1 : 0, transitionDelay: `${i * 250 + (k / Math.max(s.points.length - 1, 1)) * 1200}ms` }}
                      onClick={() => setSelected(i)}
                    >
                      <title>{`${s.company.name}, ${STAGES[p.n].label}, ${p.entry.date}: ${p.entry.note}`}</title>
                    </circle>
                  ))}
                </g>
              );
            })}
          </svg>

          <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-xs text-gray-500">
            <span className="inline-flex items-center gap-2"><span className="h-0.5 w-6 bg-gray-600" />Journey so far</span>
            <span className="inline-flex items-center gap-2"><span className="w-6 border-t-2 border-dashed border-gray-600" />Still at this stage today</span>
          </div>
        </div>

        {/* Milestones of the selected company */}
        <div key={current.company.name} className="gc-fade mt-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm text-gray-500">{current.company.category}</p>
              <h3 className="text-2xl font-bold text-gray-900">{current.company.name}</h3>
              <p className="mt-1 text-gray-600">{current.company.tagline}</p>
            </div>
            <a
              href={current.company.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-900 transition-colors hover:border-gray-900"
            >
              Visit website
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-4 w-4">
                <path d="M8 5H5.5A1.5 1.5 0 0 0 4 6.5v8A1.5 1.5 0 0 0 5.5 16h8a1.5 1.5 0 0 0 1.5-1.5V12M11 4h5v5M16 4l-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>

          <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {STAGES.map((stage, n) => {
              const entry = current.company.journey[n];
              const reached = n <= current.stage && entry;

              return reached ? (
                <li key={stage.key} className="rounded-xl border border-gray-200 bg-white p-4" style={{ borderTopColor: current.color, borderTopWidth: 4 }}>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-medium text-gray-500">{stage.label}</p>
                    {n === current.stage && (
                      <span className="rounded-full bg-gray-900 px-2 py-0.5 text-[11px] font-medium text-white">Current</span>
                    )}
                  </div>
                  <p className="mt-2 text-sm font-semibold text-gray-900">{entry.date}</p>
                  <p className="mt-1 text-sm text-gray-600">{entry.note}</p>
                </li>
              ) : (
                <li key={stage.key} className="rounded-xl border border-dashed border-gray-300 p-4 text-gray-400">
                  <p className="text-xs font-medium">{stage.label}</p>
                  <p className="mt-2 text-sm">{n === current.stage + 1 ? "Next stage" : "Not reached yet"}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default GrowthCurve;
