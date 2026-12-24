import { useState } from 'react';
import { Radio } from 'lucide-react';

export function SamplingPlot2D() {
  const [T, setT] = useState(0.5);
  const w = 540;
  const h = 210;
  const padL = 40;
  const padR = 20;
  const padT = 18;
  const padB = 30;
  const tMax = 6;

  const fn = (t: number) => Math.sin(1.7 * t) + 0.45 * Math.cos(3.1 * t);
  const toX = (t: number) => padL + (t / tMax) * (w - padL - padR);
  const toY = (y: number) => padT + ((1.7 - y) / 3.4) * (h - padT - padB);

  const contPts: string[] = [];
  for (let i = 0; i <= 180; i++) {
    const t = (tMax * i) / 180;
    contPts.push(`${toX(t).toFixed(1)},${toY(fn(t)).toFixed(1)}`);
  }

  const samples: { t: number; y: number }[] = [];
  for (let n = 0; n * T <= tMax + 1e-6; n++) {
    const t = n * T;
    samples.push({ t, y: fn(t) });
  }

  const fs = 1 / T;

  return (
    <div className="glass-card p-4 sm:p-5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-100">
          <Radio className="h-4 w-4 text-emerald-500" />
          <span>أخذ العينات <span className="font-mono" dir="ltr">x(nT)</span> — تردد العينات: <span className="font-mono text-emerald-600 dark:text-emerald-400" dir="ltr">fₛ = {fs.toFixed(1)} Hz</span></span>
        </div>
        <label className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
          <span className="font-mono" dir="ltr">T = {T.toFixed(2)}s</span>
          <input
            type="range"
            min={0.2}
            max={1.2}
            step={0.05}
            value={T}
            onChange={(e) => setT(parseFloat(e.target.value))}
            className="w-28 accent-emerald-500"
          />
        </label>
      </div>

      <svg viewBox={`0 0 ${w} ${h}`} className="w-full overflow-visible" direction="ltr">
        <line x1={padL} y1={toY(0)} x2={w - padR} y2={toY(0)} stroke="currentColor" strokeOpacity={0.35} />
        <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="currentColor" strokeOpacity={0.35} />
        <path d={`M ${contPts.join(' L ')}`} fill="none" stroke="#38bdf8" strokeWidth={1.8} strokeOpacity={0.55} />
        {samples.map((s, idx) => (
          <g key={idx}>
            <line x1={toX(s.t)} y1={toY(0)} x2={toX(s.t)} y2={toY(s.y)} stroke="#f59e0b" strokeWidth={1.8} />
            <circle cx={toX(s.t)} cy={toY(s.y)} r={4} fill="#f59e0b" />
          </g>
        ))}
        {[0, 1, 2, 3, 4, 5, 6].map((t) => (
          <text key={t} x={toX(t)} y={h - 10} textAnchor="middle" className="fill-slate-500 text-[11px] font-mono">
            {t}
          </text>
        ))}
      </svg>

      <p className="text-xs leading-6 text-slate-600 dark:text-slate-300">
        {fs >= 1.2
          ? 'عينات كثيفة (fₛ عالية): تلتقط شكل الإشارة بدقة بدون تشويه!'
          : 'عينات متباعدة (T كبيرة): تفقد الإشارة تفاصيلها وقد يحدث تداخل طيفي (Aliasing)!'}
      </p>
    </div>
  );
}
