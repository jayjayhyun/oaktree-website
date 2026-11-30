/* Five line-drawn plants that draw themselves. stage: 0 = seed ... 4 = forest. on = start drawing */

const LEAF = "M0 0C-3-3-7-4-8-8C-12-8-12-13-8-14C-12-16-10-21-6-20C-8-24-3-27 0-30C3-27 8-24 6-20C10-21 12-16 8-14C12-13 12-8 8-8C7-4 3-3 0 0Z";

const Draw = ({ d, on, delay = 0, w = 2.5, c = "stroke-green-300" }: { d: string; on: boolean; delay?: number; w?: number; c?: string }) => (
  <path
    d={d}
    pathLength={1}
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={w}
    className={c}
    style={{ strokeDasharray: 1, strokeDashoffset: on ? 0 : 1, transition: `stroke-dashoffset 1.2s ease-out ${delay}s` }}
  />
);

const Leaf = ({ x, y, rot = 0, s = 1.4, on, delay }: { x: number; y: number; rot?: number; s?: number; on: boolean; delay: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <Draw d={LEAF} on={on} delay={delay} w={2 / s} />
  </g>
);

type Part = { on: boolean; d0?: number; k?: number };

const SproutArt = ({ on, d0 = 0, k = 1 }: Part) => (
  <>
    <Draw d="M148 262C148 252 172 252 172 262" on={on} delay={d0} w={2 / k} c="stroke-amber-200" />
    <Draw d="M160 260C160 240 158 220 160 196" on={on} delay={d0 + 0.2} w={2.5 / k} />
    <Leaf x={160} y={198} rot={-58} s={1.5} on={on} delay={d0 + 0.8} />
    <Leaf x={160} y={198} rot={58} s={1.5} on={on} delay={d0 + 1} />
    <Leaf x={160} y={192} s={1} on={on} delay={d0 + 1.2} />
    <Draw d="M160 262C161 274 159 286 160 298M160 272C150 278 146 284 142 292" on={on} delay={d0 + 0.4} w={2 / k} c="stroke-amber-200/50" />
  </>
);

const TreeArt = ({ on, d0 = 0, k = 1 }: Part) => (
  <>
    <Draw d="M148 260C152 230 154 200 152 164M172 260C168 230 166 200 168 164" on={on} delay={d0} w={3 / k} c="stroke-amber-200" />
    <Draw d="M160 192C150 186 142 180 136 172M160 180C170 174 178 168 184 162" on={on} delay={d0 + 0.3} w={2.5 / k} c="stroke-amber-200" />
    <Draw d="M70 150A34 34 0 0 1 62 100A44 44 0 0 1 112 58A46 46 0 0 1 190 58A44 44 0 0 1 238 100A34 34 0 0 1 230 150Q150 170 70 150Z" on={on} delay={d0 + 0.5} w={3 / k} />
    <Draw d="M110 100C120 90 134 90 142 100M170 76C180 66 194 68 200 78M96 128C104 120 116 120 122 128M186 118C194 110 206 112 212 120" on={on} delay={d0 + 1.2} w={2 / k} c="stroke-green-300/60" />
    <Draw d="M160 262C160 282 154 298 152 312M160 268C174 280 190 286 204 300M160 268C146 280 130 286 116 300" on={on} delay={d0 + 0.4} w={2 / k} c="stroke-amber-200/50" />
  </>
);

const Ground = ({ on }: { on: boolean }) => (
  <>
    <Draw d="M24 260H296" on={on} w={2} c="stroke-green-300/70" />
    <Draw d="M52 282h14M120 296h10M214 286h16M262 300h8" on={on} delay={0.3} w={2} c="stroke-green-300/25" />
  </>
);

const TOP = [150, 182, 122, 24, 24]; // where the sparks start for each stage

const LineArt = ({ stage, on, label }: { stage: number; on: boolean; label: string }) => (
  <svg viewBox="0 0 320 320" role="img" aria-label={label} className="h-full w-full [filter:drop-shadow(0_0_6px_rgba(134,239,172,0.4))]">
    <Ground on={on} />

    {stage === 0 && (
      <>
        <Draw d="M160 211C144 211 138 233 143 247C147 258 173 258 177 247C182 233 176 211 160 211Z" on={on} delay={0.3} c="stroke-amber-200" />
        <Draw d="M141 220C141 192 179 192 179 220Z" on={on} delay={0.8} c="stroke-amber-200" />
        <Draw d="M148 208L152 219M158 203L160 219M169 205L167 219" on={on} delay={1.2} w={1.6} c="stroke-amber-200/60" />
        <Draw d="M160 196V184" on={on} delay={1.3} c="stroke-amber-200" />
        <Draw d="M118 188l-9-6M202 188l9-6M160 164v-12" on={on} delay={1.6} w={2} c="stroke-green-300/60" />
      </>
    )}
    {stage === 1 && <SproutArt on={on} />}
    {stage === 2 && (
      <>
        <Draw d="M160 260C158 220 162 180 160 130" on={on} delay={0.2} w={3.5} c="stroke-amber-200" />
        <Draw d="M160 214C148 208 140 200 134 190M160 198C172 192 180 184 186 174M160 172C150 164 146 156 144 146" on={on} delay={0.7} c="stroke-amber-200" />
        <Leaf x={134} y={190} rot={-62} on={on} delay={1.2} />
        <Leaf x={186} y={174} rot={62} on={on} delay={1.35} />
        <Leaf x={144} y={146} rot={-28} on={on} delay={1.5} />
        <Leaf x={160} y={130} s={1.8} on={on} delay={1.7} />
        <Leaf x={172} y={152} rot={40} s={1.2} on={on} delay={1.6} />
        <Draw d="M160 262C161 278 158 294 160 308M160 268C146 276 134 280 124 292M160 268C174 276 186 280 196 292" on={on} delay={0.5} w={2} c="stroke-amber-200/50" />
      </>
    )}
    {stage === 3 && <TreeArt on={on} />}
    {stage === 4 && (
      <>
        <g transform="translate(52 260) scale(0.42) translate(-160 -260)"><TreeArt on={on} d0={0.8} k={0.42} /></g>
        <g transform="translate(268 260) scale(0.42) translate(-160 -260)"><TreeArt on={on} d0={1} k={0.42} /></g>
        <g transform="translate(116 260) scale(0.4) translate(-160 -260)"><SproutArt on={on} d0={1.8} k={0.4} /></g>
        <g transform="translate(204 260) scale(0.4) translate(-160 -260)"><SproutArt on={on} d0={2} k={0.4} /></g>
        <g transform="translate(160 260) scale(0.72) translate(-160 -260)"><TreeArt on={on} k={0.72} /></g>
      </>
    )}

    {on && stage >= 1 &&
      [0, 1, 2].map((n) => (
        <circle
          key={n}
          cx={142 + n * 18}
          cy={TOP[stage]}
          r="2.4"
          className="lr-rise fill-amber-200"
          style={{ animationDelay: `${2.4 + n * 0.9}s` }}
        />
      ))}
  </svg>
);

export default LineArt;
