import { useState } from 'react';
import { Activity } from 'lucide-react';
import { MathTex } from '../Math';

type PresetId = 'x' | 'step' | 'cosX' | 'cosX2' | 'sinCos';

interface Preset {
  id: PresetId;
  labelAr: string;
  tex: string;
  domain: [number, number];
  yMin: number;
  yMax: number;
  target: (x: number) => number;
  approx: (x: number, N: number) => number;
  noteAr: string;
}

const PI = Math.PI;

const PRESETS: Preset[] = [
  {
    id: 'x',
    labelAr: 'f(x)=x [-π, π]',
    tex: '2\\sum_{n=1}^{N}\\dfrac{(-1)^{n+1}}{n}\\sin(nx)',
    domain: [-PI, PI],
    yMin: -4,
    yMax: 4,
    target: (x) => x,
    approx: (x, N) => {
      let s = 0;
      for (let n = 1; n <= N; n++) s += (2 * Math.pow(-1, n + 1) / n) * Math.sin(n * x);
      return s;
    },
    noteAr: 'لاحظ كيف تتجمع موجات الجيب لتشكيل خط مستقيم، وكيف تبقى عند x = ±π عند الصفر (منتصف القفزة)!',
  },
  {
    id: 'step',
    labelAr: 'دالة الخطوة (3/6)',
    tex: '\\dfrac{\\pi}{2} + 2\\sum_{\\text{odd } n}^{N}\\dfrac{\\sin(nx)}{n}',
    domain: [-PI, PI],
    yMin: -0.8,
    yMax: 4.1,
    target: (x) => (x < 0 ? 0 : PI),
    approx: (x, N) => {
      let s = PI / 2;
      for (let n = 1; n <= N; n += 2) s += (2 / n) * Math.sin(n * x);
      return s;
    },
    noteAr: 'ظاهرة غيبس (Gibbs): لاحظ البروز الصغير بجانب القفزة عند x = 0، ومرور المتسلسلة تماماً بمنتصف القفزة π/2!',
  },
  {
    id: 'cosX',
    labelAr: 'Cosine لـ x [0, π] (3/6)',
    tex: '\\dfrac{\\pi}{2} - \\dfrac{4}{\\pi}\\sum_{\\text{odd } n}^{N}\\dfrac{\\cos(nx)}{n^2}',
    domain: [-PI, PI],
    yMin: -0.4,
    yMax: 3.7,
    target: (x) => Math.abs(x),
    approx: (x, N) => {
      let s = PI / 2;
      for (let n = 1; n <= N; n += 2) s -= (4 / (PI * n * n)) * Math.cos(n * x);
      return s;
    },
    noteAr: 'التمديد الزوجي لـ x هو |x|، ولأن الدالة متصلة بدون قفزات فإن 3 حدود فقط تعطي تطابقاً مذهلاً!',
  },
  {
    id: 'cosX2',
    labelAr: 'Cosine لـ x² [0, π]',
    tex: '\\dfrac{\\pi^2}{3} + 4\\sum_{n=1}^{N}\\dfrac{(-1)^n}{n^2}\\cos(nx)',
    domain: [-PI, PI],
    yMin: -0.8,
    yMax: 11,
    target: (x) => x * x,
    approx: (x, N) => {
      let s = (PI * PI) / 3;
      for (let n = 1; n <= N; n++) s += (4 * Math.pow(-1, n) / (n * n)) * Math.cos(n * x);
      return s;
    },
    noteAr: 'لأن المقام n² يضمحل بسرعة، يقترب المنحنى من القطع المكافئ x² خلال حدود قليلة جداً.',
  },
  {
    id: 'sinCos',
    labelAr: 'Sine لـ cos(x) [0, π]',
    tex: '\\dfrac{8}{\\pi}\\sum_{k=1}^{N}\\dfrac{k}{4k^2-1}\\sin(2kx)',
    domain: [0, PI],
    yMin: -1.4,
    yMax: 1.4,
    target: (x) => Math.cos(x),
    approx: (x, N) => {
      let s = 0;
      const maxK = Math.max(1, Math.ceil(N / 2));
      for (let k = 1; k <= maxK; k++) s += (8 / PI) * (k / (4 * k * k - 1)) * Math.sin(2 * k * x);
      return s;
    },
    noteAr: 'على الفترة [0, π] تتطابق الحدود الزوجية فقط من sin(2kx) تدريجياً مع cos(x)!',
  },
];

export function FourierHarmonics2D() {
  const [presetId, setPresetId] = useState<PresetId>('step');
  const [N, setN] = useState(7);

  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];
  const w = 560;
  const h = 240;
  const padL = 42;
  const padR = 20;
  const padT = 18;
  const padB = 30;
  const [xMin, xMax] = preset.domain;

  const toX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * (w - padL - padR);
  const toY = (y: number) => padT + ((preset.yMax - y) / (preset.yMax - preset.yMin)) * (h - padT - padB);

  const targetPts: string[] = [];
  const approxPts: string[] = [];
  const samples = 220;
  for (let i = 0; i <= samples; i++) {
    const x = xMin + ((xMax - xMin) * i) / samples;
    targetPts.push(`${toX(x).toFixed(1)},${toY(preset.target(x)).toFixed(1)}`);
    approxPts.push(`${toX(x).toFixed(1)},${toY(preset.approx(x, N)).toFixed(1)}`);
  }

  return (
    <div className="glass-card overflow-hidden">
      <div className="border-b border-slate-200/70 bg-slate-100/60 p-4 dark:border-slate-800 dark:bg-ink-850/70">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-100">
            <Activity className="h-4 w-4 text-violet-500" />
            <span>مُركِّب توافقيات فورييه التفاعلي</span>
          </div>
          <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
            <span>عدد الحدود:</span>
            <span className="rounded-md bg-violet-500/15 px-2 py-0.5 font-mono text-violet-700 dark:text-violet-300" dir="ltr">
              N = {N}
            </span>
            <input
              type="range"
              min={1}
              max={25}
              step={1}
              value={N}
              onChange={(e) => setN(parseInt(e.target.value, 10))}
              className="w-28 accent-violet-500"
            />
          </label>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPresetId(p.id)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                presetId === p.id
                  ? 'bg-violet-500 text-white shadow-sm'
                  : 'border border-slate-300/80 bg-white/70 text-slate-700 hover:border-violet-400 dark:border-slate-700 dark:bg-ink-900 dark:text-slate-300'
              }`}
              dir="ltr"
            >
              {p.labelAr}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 sm:p-5 space-y-3">
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full overflow-visible" direction="ltr">
          <line x1={padL} y1={toY(0)} x2={w - padR} y2={toY(0)} stroke="currentColor" strokeOpacity={0.3} />
          <line x1={toX(0)} y1={padT} x2={toX(0)} y2={h - padB} stroke="currentColor" strokeOpacity={0.25} strokeDasharray="3 3" />
          {/* Target function */}
          <path
            d={`M ${targetPts.join(' L ')}`}
            fill="none"
            stroke="#94a3b8"
            strokeWidth={2}
            strokeDasharray="6 4"
          />
          {/* Partial sum */}
          <path
            d={`M ${approxPts.join(' L ')}`}
            fill="none"
            stroke="#a78bfa"
            strokeWidth={2.6}
          />
          <text x={toX(xMin)} y={h - 10} textAnchor="middle" className="fill-slate-500 text-[11px] font-mono">
            {xMin < 0 ? '-π' : '0'}
          </text>
          <text x={toX((xMin + xMax) / 2)} y={h - 10} textAnchor="middle" className="fill-slate-500 text-[11px] font-mono">
            {xMin < 0 ? '0' : 'π/2'}
          </text>
          <text x={toX(xMax)} y={h - 10} textAnchor="middle" className="fill-slate-500 text-[11px] font-mono">
            π
          </text>
        </svg>

        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <span className="h-0.5 w-4 bg-slate-400 border-t border-dashed border-slate-400" />
              الدالة الأصلية
            </span>
            <span className="flex items-center gap-1">
              <span className="h-0.5 w-4 bg-violet-400" />
              تقريب فورييه ({N} حد)
            </span>
          </div>
          <MathTex tex={preset.tex} />
        </div>

        <p className="text-xs leading-7 text-slate-600 dark:text-slate-300">
          {preset.noteAr}
        </p>
      </div>
    </div>
  );
}
