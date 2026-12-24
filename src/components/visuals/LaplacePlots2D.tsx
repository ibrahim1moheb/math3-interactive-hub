import { useState } from 'react';
import { MathTex } from '../Math';

export function LaplaceExpAreaPlot() {
  const [s, setS] = useState(1.5);
  const w = 520;
  const h = 210;
  const padL = 42;
  const padB = 30;
  const padT = 18;
  const padR = 20;
  const tMax = 5;

  const toX = (t: number) => padL + (t / tMax) * (w - padL - padR);
  const toY = (y: number) => padT + (1 - y) * (h - padT - padB);

  const pts: string[] = [];
  for (let i = 0; i <= 100; i++) {
    const t = (tMax * i) / 100;
    const y = Math.exp(-s * t);
    pts.push(`${toX(t).toFixed(1)},${toY(y).toFixed(1)}`);
  }
  const linePath = `M ${pts.join(' L ')}`;
  const areaPath = `${linePath} L ${toX(tMax)},${toY(0)} L ${toX(0)},${toY(0)} Z`;

  return (
    <div className="glass-card p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">
          المساحة المظللة تحت <MathTex tex="e^{-st}" /> = <MathTex tex={`\\frac{1}{s} \\approx ${(1 / s).toFixed(2)}`} />
        </div>
        <label className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
          <span className="font-mono" dir="ltr">s = {s.toFixed(1)}</span>
          <input
            type="range"
            min={0.5}
            max={4}
            step={0.1}
            value={s}
            onChange={(e) => setS(parseFloat(e.target.value))}
            className="w-28 accent-sky-500"
          />
        </label>
      </div>

      <svg viewBox={`0 0 ${w} ${h}`} className="w-full overflow-visible" direction="ltr">
        {/* Axes */}
        <line x1={padL} y1={toY(0)} x2={w - padR} y2={toY(0)} stroke="currentColor" strokeOpacity={0.35} />
        <line x1={padL} y1={padT} x2={padL} y2={toY(0)} stroke="currentColor" strokeOpacity={0.35} />
        {/* Area */}
        <path d={areaPath} fill="rgba(56,189,248,0.22)" />
        {/* Curve */}
        <path d={linePath} fill="none" stroke="#38bdf8" strokeWidth={2.5} />
        {/* Ticks */}
        {[0, 1, 2, 3, 4, 5].map((t) => (
          <text key={t} x={toX(t)} y={h - 10} textAnchor="middle" className="fill-slate-500 text-[11px] font-mono">
            {t}
          </text>
        ))}
        <text x={padL - 10} y={toY(1) + 4} textAnchor="end" className="fill-slate-500 text-[11px] font-mono">1</text>
        <text x={padL - 10} y={toY(0.5) + 4} textAnchor="end" className="fill-slate-500 text-[11px] font-mono">0.5</text>
        <text x={padL - 10} y={toY(0) + 4} textAnchor="end" className="fill-slate-500 text-[11px] font-mono">0</text>
        <text x={w - 10} y={h - 10} textAnchor="end" className="fill-sky-500 text-[11px] font-mono font-bold">t</text>
      </svg>
    </div>
  );
}

export function InverseGoldenPlot() {
  const [variant, setVariant] = useState<'s3' | 's2'>('s3');
  const w = 520;
  const h = 220;
  const padL = 44;
  const padB = 30;
  const padT = 18;
  const padR = 20;
  const tMax = 4;

  const evalFn = (t: number) => {
    if (variant === 's3') {
      return 11 / 5 - 4 * t + 2.5 * t * t - 0.2 * Math.exp(-2 * t) * (11 * Math.cos(t) + 2 * Math.sin(t));
    }
    return -4 + 5 * t + Math.exp(-2 * t) * (4 * Math.cos(t) + 3 * Math.sin(t));
  };

  const samples: { t: number; y: number }[] = [];
  let yMax = 1;
  let yMin = 0;
  for (let i = 0; i <= 120; i++) {
    const t = (tMax * i) / 120;
    const y = evalFn(t);
    samples.push({ t, y });
    if (y > yMax) yMax = y;
    if (y < yMin) yMin = y;
  }

  const toX = (t: number) => padL + (t / tMax) * (w - padL - padR);
  const toY = (y: number) => padT + ((yMax - y) / (yMax - yMin || 1)) * (h - padT - padB);
  const path = `M ${samples.map((p) => `${toX(p.t).toFixed(1)},${toY(p.y).toFixed(1)}`).join(' L ')}`;

  return (
    <div className="glass-card p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setVariant('s3')}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
              variant === 's3'
                ? 'bg-emerald-500 text-white'
                : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-ink-900 dark:text-slate-300'
            }`}
          >
            Q1(b)(iv): مقام s³
          </button>
          <button
            type="button"
            onClick={() => setVariant('s2')}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
              variant === 's2'
                ? 'bg-sky-500 text-white'
                : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-ink-900 dark:text-slate-300'
            }`}
          >
            Q1(b)(iii): مقام s²
          </button>
        </div>
        <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300" dir="ltr">
          f(0) = {evalFn(0).toFixed(2)} ✓
        </span>
      </div>

      <svg viewBox={`0 0 ${w} ${h}`} className="w-full overflow-visible" direction="ltr">
        {/* Zero line */}
        <line x1={padL} y1={toY(0)} x2={w - padR} y2={toY(0)} stroke="currentColor" strokeOpacity={0.35} strokeDasharray="4 4" />
        <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="currentColor" strokeOpacity={0.35} />
        <path d={path} fill="none" stroke={variant === 's3' ? '#10b981' : '#38bdf8'} strokeWidth={2.6} />
        {/* Dot at t=0 */}
        <circle cx={toX(0)} cy={toY(0)} r={4.5} fill="#f59e0b" />
        <text x={toX(0) + 10} y={toY(0) - 8} className="fill-amber-500 text-[11px] font-mono font-bold">f(0)=0</text>
        {[0, 1, 2, 3, 4].map((t) => (
          <text key={t} x={toX(t)} y={h - 10} textAnchor="middle" className="fill-slate-500 text-[11px] font-mono">
            {t}
          </text>
        ))}
        <text x={padL - 8} y={toY(yMax) + 4} textAnchor="end" className="fill-slate-500 text-[11px] font-mono">
          {yMax.toFixed(0)}
        </text>
        <text x={padL - 8} y={toY(0) + 4} textAnchor="end" className="fill-slate-500 text-[11px] font-mono">
          0
        </text>
      </svg>

      <div className="mt-2 text-center">
        <MathTex
          tex={
            variant === 's3'
              ? 'f(t) = \\dfrac{11}{5} - 4t + \\dfrac{5}{2}t^2 - \\dfrac{1}{5}e^{-2t}(11\\cos t + 2\\sin t)'
              : 'f(t) = -4 + 5t + e^{-2t}(4\\cos t + 3\\sin t)'
          }
          display
          className="my-0"
        />
      </div>
    </div>
  );
}
