import { useEffect, useRef, useState } from "react";
import LineArt from "../components/LineArt";

// The words for each stage. Edit freely.
const STAGES = [
  {
    key: "seed",
    label: "Seed",
    headline: "Every great company starts as an idea.",
    text: "Before there is a product, a team or a customer, there is a founder with a bold idea. This is where we plant.",
    help: ["Back founders early", "Sharpen the idea", "Open the first doors"],
  },
  {
    key: "sprout",
    label: "Sprout",
    headline: "The first signs of life.",
    text: "The idea breaks the surface. A first product takes shape and the first customers say yes.",
    help: ["Build the first version", "Find the first customers", "Make early introductions"],
  },
  {
    key: "sapling",
    label: "Sapling",
    headline: "Roots before height.",
    text: "Growth needs a strong base: the team, the systems and the habits that hold a company up when the wind blows.",
    help: ["Build the right team", "Put the right systems in place", "Prepare for the next round"],
  },
  {
    key: "tree",
    label: "Tree",
    headline: "Standing on its own.",
    text: "The company is strong and steady, growing season after season with a wide canopy of customers and partners.",
    help: ["Expand into new markets", "Build lasting partnerships", "Grow with confidence"],
  },
  {
    key: "forest",
    label: "Forest",
    headline: "Growing others.",
    text: "A mature company gives back. It mentors founders, backs new ideas and opens doors, and one tree becomes a forest.",
    help: ["Mentor the next generation", "Share networks and lessons", "Plant new seeds"],
  },
];


const css = `
@keyframes lr-rise { 0% { transform: translateY(0); opacity: 0; } 25% { opacity: 0.9; } 100% { transform: translateY(-26px); opacity: 0; } }
.lr-rise { animation: lr-rise 3s ease-out infinite; }
@media (prefers-reduced-motion: reduce) { .lr-rise { animation: none !important; } }
`;

// Words slide up when their chapter appears
const rc = (on: boolean) =>
  `transition-all duration-700 ease-out motion-reduce:transition-none ${on ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`;
const rd = (on: boolean, delay: number) => ({ transitionDelay: on ? `${delay}ms` : "0ms" });

const OaksJourney = ({ ctaHref, ctaLabel = "Talk to us" }: { ctaHref?: string; ctaLabel?: string }) => {
  const [reached, setReached] = useState(-1); // the last chapter that has come into view
  const [progress, setProgress] = useState(0); // how far down the vine has grown (0 to 1)
  const wrapRef = useRef<HTMLDivElement>(null);
  const chapterRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const vh = window.innerHeight;
      const wrap = wrapRef.current;
      if (wrap) {
        const rect = wrap.getBoundingClientRect();
        setProgress(Math.min(Math.max((vh * 0.5 - rect.top) / rect.height, 0), 1));
      }
      chapterRefs.current.forEach((el, n) => {
        if (el && el.getBoundingClientRect().top < vh * 0.62) setReached((r) => Math.max(r, n));
      });
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="relative z-10 mt-20 overflow-hidden bg-green-950 py-24 text-white">
      <style>{css}</style>
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-96 w-[60rem] -translate-x-1/2 rounded-full bg-green-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-2xl px-4 text-center">
        <h2 className="text-3xl font-bold md:text-4xl">How we help companies grow</h2>
        <p className="mt-4 text-green-100/70">
          Every company we work with follows the same path. Scroll down the vine and watch one grow from a seed into a forest.
        </p>
      </div>

      <div ref={wrapRef} className="relative mx-auto mt-16 max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* The vine that grows as you scroll */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 inset-x-4 sm:inset-x-6 lg:inset-x-8">
          <div className="absolute inset-y-0 left-8 w-px bg-green-300/15 lg:left-1/2">
            <div
              className="h-full w-px origin-top bg-green-300 shadow-[0_0_12px_rgba(134,239,172,0.8)]"
              style={{ transform: `scaleY(${progress})` }}
            />
          </div>
        </div>

        <ol>
          {STAGES.map((stage, n) => {
            const on = n <= reached;
            const flip = n % 2 === 1;
            return (
              <li
                key={stage.key}
                ref={(el) => {
                  chapterRefs.current[n] = el;
                }}
                className="relative grid min-h-[90vh] items-center gap-8 pl-16 lg:grid-cols-2 lg:gap-28 lg:pl-0"
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-8 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-all duration-700 motion-reduce:transition-none lg:left-1/2 ${
                    on ? "border-green-300 bg-green-300 shadow-[0_0_22px_rgba(134,239,172,0.9)]" : "border-green-300/30 bg-green-950"
                  }`}
                />

                <div className={`mx-auto aspect-square w-full max-w-xs lg:max-w-sm ${flip ? "lg:order-2" : ""}`}>
                  <LineArt stage={n} on={on} label={`Line drawing of the ${stage.label} stage`} />
                </div>

                <div>
                  <span
                    aria-hidden="true"
                    className={`${rc(on)} block text-7xl font-bold leading-none text-transparent [-webkit-text-stroke:1px_rgba(134,239,172,0.5)] md:text-8xl`}
                    style={rd(on, 0)}
                  >
                    {`0${n + 1}`}
                  </span>
                  <p className={`${rc(on)} mt-4 text-sm font-semibold text-green-300`} style={rd(on, 100)}>{stage.label}</p>
                  <h3 className={`${rc(on)} mt-2 text-3xl font-bold md:text-4xl`} style={rd(on, 200)}>{stage.headline}</h3>
                  <p className={`${rc(on)} mt-4 text-lg leading-relaxed text-green-100/80`} style={rd(on, 300)}>{stage.text}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {stage.help.map((item, k) => (
                      <li
                        key={item}
                        className={`${rc(on)} rounded-full border border-green-300/30 bg-green-300/10 px-4 py-2 text-sm text-green-100`}
                        style={rd(on, 450 + k * 120)}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="relative mx-auto mt-10 max-w-2xl px-4 text-center">
        <h3 className="text-3xl font-bold md:text-4xl">Every forest begins with a single seed.</h3>
        <p className="mt-4 text-green-100/70">If you are planting one, we would love to help it grow.</p>
        {ctaHref && (
          <a href={ctaHref} className="mt-8 inline-flex rounded-lg bg-white px-6 py-3 font-semibold text-green-950 transition-colors hover:bg-green-100">
            {ctaLabel}
          </a>
        )}
      </div>
    </section>
  );
};

export default OaksJourney;