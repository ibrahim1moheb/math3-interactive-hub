import type { TabularId, VisualDiagramId } from '../data/notebookGuide';
import { MathTex } from './Math';
import { BidiText } from './BidiText';

interface TabularData {
  titleAr: string;
  integralTex: string;
  rows: { sign: '+' | '-'; u: string; dv: string; prodNote?: string }[];
  resultTex: string;
}

const TABULAR_DATA: Record<TabularId, TabularData> = {
  'x-sin': {
    titleAr: 'مخطط الجدول المائل (DI): تكامل x sin(nx)',
    integralTex: '\\int x\\sin(nx)\\,dx',
    rows: [
      { sign: '+', u: 'x', dv: '\\sin(nx)' },
      { sign: '-', u: '1', dv: '-\\dfrac{\\cos(nx)}{n}' },
      { sign: '+', u: '0', dv: '-\\dfrac{\\sin(nx)}{n^2}' },
    ],
    resultTex: '-\\dfrac{x\\cos(nx)}{n} + \\dfrac{\\sin(nx)}{n^2}',
  },
  'x-cos': {
    titleAr: 'مخطط الجدول المائل (DI): تكامل x cos(nx)',
    integralTex: '\\int x\\cos(nx)\\,dx',
    rows: [
      { sign: '+', u: 'x', dv: '\\cos(nx)' },
      { sign: '-', u: '1', dv: '\\dfrac{\\sin(nx)}{n}' },
      { sign: '+', u: '0', dv: '-\\dfrac{\\cos(nx)}{n^2}' },
    ],
    resultTex: '\\dfrac{x\\sin(nx)}{n} + \\dfrac{\\cos(nx)}{n^2}',
  },
  'x2-cos': {
    titleAr: 'مخطط الجدول المائل (DI): تكامل x² cos(nx)',
    integralTex: '\\int x^2\\cos(nx)\\,dx',
    rows: [
      { sign: '+', u: 'x^2', dv: '\\cos(nx)' },
      { sign: '-', u: '2x', dv: '\\dfrac{\\sin(nx)}{n}' },
      { sign: '+', u: '2', dv: '-\\dfrac{\\cos(nx)}{n^2}' },
      { sign: '-', u: '0', dv: '-\\dfrac{\\sin(nx)}{n^3}' },
    ],
    resultTex: '\\dfrac{x^2\\sin(nx)}{n} + \\dfrac{2x\\cos(nx)}{n^2} - \\dfrac{2\\sin(nx)}{n^3}',
  },
  'ft-deriv': {
    titleAr: 'مخطط التجزئة لبرهان نظرية المشتقة (خطوة واحدة + تكامل)',
    integralTex: '\\int_{-\\infty}^{\\infty} f\'(x) e^{-2\\pi ikx}\\,dx',
    rows: [
      { sign: '+', u: 'e^{-2\\pi ikx}', dv: 'f\'(x)' },
      { sign: '-', u: '(-2\\pi ik)e^{-2\\pi ikx}', dv: 'f(x)' },
    ],
    resultTex: '\\left[f(x)e^{-2\\pi ikx}\\right]_{-\\infty}^{\\infty} - \\int_{-\\infty}^{\\infty}(-2\\pi ik)e^{-2\\pi ikx}f(x)\\,dx',
  },
};

export function TabularDiagram({ id }: { id: TabularId }) {
  const data = TABULAR_DATA[id];
  return (
    <div className="rounded-2xl border border-violet-500/30 bg-violet-500/[0.04] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold text-violet-700 dark:text-violet-300">
          📐 {data.titleAr}
        </span>
        <MathTex tex={data.integralTex} className="text-xs" />
      </div>

      <p className="text-[11px] text-slate-500 dark:text-slate-400">
        طريقة الحفظ من الكشكول: العمود الأول <strong>نشتقه (U)</strong> حتى الصفر، العمود الثاني <strong>نكامله (∫dV)</strong>، ثم نضرب <strong>مائلاً</strong> بـ (+ ثم - ثم +)!
      </p>

      <div className="overflow-x-auto" dir="ltr">
        <table className="w-full max-w-md mx-auto text-center text-sm" style={{ direction: 'ltr' }}>
          <thead>
            <tr className="text-xs text-slate-500 dark:text-slate-400">
              <th className="px-3 py-1.5" dir="rtl">الإشارة</th>
              <th className="px-3 py-1.5" dir="ltr">U (↓ اشتقاق)</th>
              <th className="px-2 py-1.5" dir="rtl">السهم</th>
              <th className="px-3 py-1.5" dir="ltr">∫dV (↓ تكامل)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/60">
            {data.rows.map((r, i) => (
              <tr key={i} className={i === data.rows.length - 1 ? 'opacity-80' : ''}>
                <td className="px-3 py-2 font-mono font-bold">
                  <span
                    className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs ${
                      r.sign === '+'
                        ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                        : 'bg-rose-500/20 text-rose-700 dark:text-rose-300'
                    }`}
                  >
                    {r.sign}
                  </span>
                </td>
                <td className="px-3 py-2">
                  <MathTex tex={r.u} />
                </td>
                <td className="px-2 py-2 font-mono text-violet-500">
                  {i < data.rows.length - 1 ? '↘' : '← ∫'}
                </td>
                <td className="px-3 py-2">
                  <MathTex tex={r.dv} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="rounded-xl bg-white/75 px-3 py-2 text-center dark:bg-ink-950/75">
        <div className="mb-1 text-[10px] font-semibold text-slate-500">الناتج المباشر من الأسهم المائلة:</div>
        <MathTex tex={data.resultTex} display className="my-0 border-0 bg-transparent p-0" />
      </div>
    </div>
  );
}

export function VisualDiagram({ id }: { id: VisualDiagramId }) {
  switch (id) {
    case 'laplace-rules-map':
      return (
        <div className="glass-card p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              🗺️ خريطة حفظ قواعد لابلاس العشر (بنفس ترتيب الكشكول 1–10)
            </h3>
            <span className="rounded-full bg-sky-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-sky-700 dark:text-sky-300">
              الضرب في eᵃᵗ ⟹ كل s تصبح (s - a)
            </span>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { n: 1, name: 'ثابت c', tex: '\\frac{c}{s}', color: 'border-slate-300 dark:border-slate-700' },
              { n: 2, name: 'eᵃᵗ', tex: '\\frac{1}{s-a}', color: 'border-sky-500/40 bg-sky-500/5' },
              { n: 3, name: 'tⁿ', tex: '\\frac{n!}{s^{n+1}}', color: 'border-sky-500/40 bg-sky-500/5' },
              { n: 4, name: 'cos(at) [+]', tex: '\\frac{s}{s^2+a^2}', color: 'border-violet-500/40 bg-violet-500/5' },
              { n: 5, name: 'sin(at) [+]', tex: '\\frac{a}{s^2+a^2}', color: 'border-violet-500/40 bg-violet-500/5' },
              { n: 6, name: 'cosh(at) [-]', tex: '\\frac{s}{s^2-a^2}', color: 'border-amber-500/40 bg-amber-500/5' },
              { n: 7, name: 'sinh(at) [-]', tex: '\\frac{a}{s^2-a^2}', color: 'border-amber-500/40 bg-amber-500/5' },
              { n: 8, name: 'eᵃᵗ cos(bt)', tex: '\\frac{s-a}{(s-a)^2+b^2}', color: 'border-emerald-500/40 bg-emerald-500/5' },
              { n: 9, name: 'eᵃᵗ sin(bt) [+!]', tex: '\\frac{b}{(s-a)^2+b^2}', color: 'border-rose-500/50 bg-rose-500/10' },
              { n: 10, name: 'eᵃᵗ tⁿ', tex: '\\frac{n!}{(s-a)^{n+1}}', color: 'border-emerald-500/40 bg-emerald-500/5' },
            ].map((item) => (
              <div key={item.n} className={`rounded-xl border p-3 text-center ${item.color}`}>
                <div className="mb-1 flex items-center justify-between text-[10px] font-bold text-slate-500">
                  <span>#{item.n}</span>
                  <span dir="ltr">{item.name}</span>
                </div>
                <MathTex tex={item.tex} className="text-sm" />
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-slate-600 dark:text-slate-300">
            <strong>الخلاصة في جملة:</strong> الـ <span className="font-mono" dir="ltr">cos/cosh</span> فوقهم <strong>s</strong> • الـ <span className="font-mono" dir="ltr">sin/sinh</span> فوقهم <strong>a</strong> • المثلثية تحت <strong>(+)</strong> • الزائدية تحت <strong>(-)</strong>!
          </p>
        </div>
      );

    case 'completing-square-3step':
      return (
        <div className="glass-card p-5 space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            🧩 مخطط الـ 3 خطوات لإكمال المربع (أسلوب الكشكول السريع)
          </h3>
          <div className="grid gap-3 md:grid-cols-3">
            {[
              { step: '1', title: 'اقسم معامل s على 2 وربّعه', body: 'في s² + 8s + 21: نصف الـ 8 = 4، ثم 4² = 16.', color: 'border-sky-500/40 bg-sky-500/5' },
              { step: '2', title: 'افصل الرقم الثابت في المقام', body: 'اكتب 21 على صورة 16 + 5 فيصبح (s² + 8s + 16) + 5.', color: 'border-amber-500/40 bg-amber-500/5' },
              { step: '3', title: 'جذر الأول + إشارة التاني + جذر التالت', body: 'القوس المربّع هو (s + 4)² + 5؛ وبعدها شكّل البسط بـ (s+4)!', color: 'border-emerald-500/40 bg-emerald-500/5' },
            ].map((b) => (
              <div key={b.step} className={`rounded-xl border p-4 ${b.color}`}>
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white dark:bg-white dark:text-ink-950">
                  {b.step}
                </span>
                <div className="mt-2 text-sm font-bold text-slate-900 dark:text-white"><BidiText text={b.title} /></div>
                <p className="mt-1 text-xs leading-6 text-slate-600 dark:text-slate-300"><BidiText text={b.body} /></p>
              </div>
            ))}
          </div>
        </div>
      );

    case 'equating-coeffs-map':
      return (
        <div className="glass-card p-5 space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            🎨 مخطط تجميع المعاملات بالألوان (نفس فكرة الدوائر والمربعات في صفحة 3!)
          </h3>
          <div className="grid gap-2 sm:grid-cols-5 text-center">
            {[
              { pow: 's⁰ (مطلق)', eq: '5C = 25', res: 'C = 5', cls: 'border-emerald-500/50 bg-emerald-500/10' },
              { pow: 's¹', eq: '5B + 4C = 0', res: 'B = -4 ⚠️', cls: 'border-rose-500/60 bg-rose-500/10' },
              { pow: 's²', eq: '5A + 4B + C = 0', res: 'A = 11/5', cls: 'border-sky-500/50 bg-sky-500/10' },
              { pow: 's⁴', eq: 'A + D = 0', res: 'D = -11/5', cls: 'border-amber-500/50 bg-amber-500/10' },
              { pow: 's³', eq: '4A + B + E = 0', res: 'E = -24/5', cls: 'border-violet-500/50 bg-violet-500/10' },
            ].map((c, idx) => (
              <div key={idx} className={`rounded-xl border p-3 ${c.cls}`}>
                <div className="font-mono text-[11px] font-bold text-slate-500" dir="ltr">{c.pow}</div>
                <div className="my-1.5 font-mono text-xs font-semibold text-slate-800 dark:text-slate-100" dir="ltr">{c.eq}</div>
                <div className="font-mono text-xs font-bold text-slate-900 dark:text-white" dir="ltr">{c.res}</div>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-slate-600 dark:text-slate-300">
            رتب الحل بهذا التسلسل (s⁰ ← s¹ ← s² ← s⁴ ← s³) وكل معادلة هتحل لك مجهول واحد فوراً بدون معادلات متداخلة!
          </p>
        </div>
      );

    case 'fourier-decision-tree':
      return (
        <div className="glass-card p-5 space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            🌳 شجرة قرار فورييه — اعرف كل الأصفار في 3 ثوانٍ!
          </h3>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            {[
              { title: 'فترة [-π, π] • دالة فردية', sub: 'مثل f(x)=x', res: 'a₀ = aₙ = 0 • احسب bₙ فقط (×2 على [0,π])', cls: 'border-violet-500/40 bg-violet-500/5' },
              { title: 'فترة [-π, π] • دالة زوجية', sub: 'مثل f(x)=x² أو |x|', res: 'bₙ = 0 • احسب a₀, aₙ فقط (×2)', cls: 'border-sky-500/40 bg-sky-500/5' },
              { title: 'فترة [0, π] • Cosine Series', sub: 'تمديد زوجي', res: 'bₙ = 0 • a₀=(1/π)∫, aₙ=(2/π)∫f cos', cls: 'border-emerald-500/40 bg-emerald-500/5' },
              { title: 'فترة [0, π] • Sine Series', sub: 'تمديد فردي', res: 'a₀=aₙ=0 • bₙ=(2/π)∫f sin', cls: 'border-amber-500/40 bg-amber-500/5' },
            ].map((node, i) => (
              <div key={i} className={`rounded-xl border p-3.5 ${node.cls}`}>
                <div className="text-xs font-bold text-slate-900 dark:text-white"><BidiText text={node.title} /></div>
                <div className="text-[11px] text-slate-500"><BidiText text={node.sub} /></div>
                <div className="mt-2 text-xs font-semibold leading-6 text-slate-700 dark:text-slate-200"><BidiText text={node.res} /></div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'z-bridge':
      return (
        <div className="glass-card p-5 space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            🌉 جسر التحويل من لابلاس إلى Z (احفظه بالشكل!)
          </h3>
          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <div className="rounded-xl border border-sky-500/35 bg-sky-500/10 p-3 font-bold text-sky-700 dark:text-sky-300">
              لابلاس (متصل)
            </div>
            <div className="flex items-center justify-center font-mono text-lg text-emerald-500">⟵⟶</div>
            <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3 font-bold text-emerald-700 dark:text-emerald-300">
              تحويل Z (متقطع)
            </div>
            <div className="rounded-lg bg-slate-100 p-2 font-mono dark:bg-ink-850">
              <MathTex tex={'\\int_0^{\\infty} dt'} className="text-xs" />
            </div>
            <div className="flex items-center justify-center text-slate-400">يصبح</div>
            <div className="rounded-lg bg-slate-100 p-2 font-mono dark:bg-ink-850">
              <MathTex tex={'\\sum_{n=0}^{\\infty}'} className="text-xs" />
            </div>
            <div className="rounded-lg bg-slate-100 p-2 font-mono dark:bg-ink-850">t (زمن متصل)</div>
            <div className="flex items-center justify-center text-slate-400">يصبح</div>
            <div className="rounded-lg bg-slate-100 p-2 font-mono dark:bg-ink-850">nT (عينات)</div>
            <div className="rounded-lg bg-slate-100 p-2 font-mono dark:bg-ink-850">e⁻ˢᵗ</div>
            <div className="flex items-center justify-center text-slate-400">مع z=eˢᵀ</div>
            <div className="rounded-lg bg-slate-100 p-2 font-mono dark:bg-ink-850">z⁻ⁿ</div>
          </div>
        </div>
      );

    case 'z-odd-even-map':
      return (
        <div className="glass-card p-5 space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            ⚡ خريطة شطب الحدود الفردية لـ aⁿ cos(nπ/2)
          </h3>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-7 text-center font-mono text-xs" dir="ltr">
            {[
              { n: 0, val: '+1', keep: true, sign: 'even' },
              { n: 1, val: '0', keep: false, sign: 'zero' },
              { n: 2, val: '-a²z⁻²', keep: true, sign: 'odd' },
              { n: 3, val: '0', keep: false, sign: 'zero' },
              { n: 4, val: '+a⁴z⁻⁴', keep: true, sign: 'even' },
              { n: 5, val: '0', keep: false, sign: 'zero' },
              { n: 6, val: '-a⁶z⁻⁶', keep: true, sign: 'odd' },
            ].map((t) => (
              <div
                key={t.n}
                className={`rounded-xl border p-2.5 ${
                  !t.keep
                    ? 'border-slate-300/60 bg-slate-200/50 line-through opacity-50 dark:border-slate-800 dark:bg-ink-900'
                    : t.sign === 'even'
                      ? 'border-emerald-500/45 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : 'border-rose-500/45 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                }`}
              >
                <div className="text-[10px] text-slate-500">n = {t.n}</div>
                <div className="mt-1 font-bold">{t.val}</div>
              </div>
            ))}
          </div>
          <p className="text-center text-xs leading-7 text-slate-600 dark:text-slate-300">
            الأخضر + الأحمر = متسلسلة هندسية حدها الأول <strong>1</strong> وأساسها{' '}
            <span dir="ltr" className="math-ltr inline-block whitespace-nowrap font-bold">-a²z⁻²</span>{' '}
            ⟹ الناتج الصحيح:{' '}
            <span dir="ltr" className="math-ltr inline-block whitespace-nowrap rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono font-bold text-emerald-700 dark:text-emerald-300">
              1 / (1 + a²z⁻²) = z² / (z² + a²)
            </span>{' '}
            ✓
          </p>
        </div>
      );
  }
}
