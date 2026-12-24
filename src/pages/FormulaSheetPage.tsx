import { useState } from 'react';
import { Printer, Search } from 'lucide-react';
import { FOURIER_FORMULAS, GLOSSARY, LAPLACE_PROPERTIES, LAPLACE_TEN_RULES, Z_TRANSFORM_FORMULAS } from '../data/formulas';
import { MathTex } from '../components/Math';

export function FormulaSheetPage() {
  const [term, setTerm] = useState('');

  const filteredGlossary = GLOSSARY.filter((g) => {
    if (!term.trim()) return true;
    const q = term.trim().toLowerCase();
    return g.en.toLowerCase().includes(q) || g.ar.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-8">
      <header className="glass-card flex flex-wrap items-center justify-between gap-4 p-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
            ورقة القوانين السريعة والقاموس
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            جاهزة للطباعة أو المراجعة السريعة قبل الامتحان. قسم لابلاس مكتمل بالكامل؛ وأقسام فورييه وتحويل Z ستُضاف مع دروسها.
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="no-print inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:bg-ink-900 dark:text-slate-200"
        >
          <Printer className="h-4 w-4" />
          طباعة / حفظ PDF
        </button>
      </header>

      {/* 10 Rules Table */}
      <section className="glass-card overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-200/70 px-5 py-3 dark:border-slate-800">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            جدول قواعد تحويل لابلاس العشر
          </h2>
          <span className="badge-complete">✅ مكتمل</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right text-sm">
            <thead className="bg-slate-100/80 text-xs text-slate-600 dark:bg-ink-850 dark:text-slate-400">
              <tr>
                <th className="px-4 py-2.5">#</th>
                <th className="px-4 py-2.5">الدالة <MathTex tex="f(t)" /></th>
                <th className="px-4 py-2.5">التحويل <MathTex tex="F(s)" /></th>
                <th className="px-4 py-2.5">ROC</th>
                <th className="px-4 py-2.5">طريقة الحفظ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/70">
              {LAPLACE_TEN_RULES.map((rule, idx) => (
                <tr key={rule.id} className={rule.core ? 'bg-amber-500/[0.03]' : ''}>
                  <td className="px-4 py-3 font-mono text-xs text-slate-500">{idx + 1}</td>
                  <td className="px-4 py-3"><MathTex tex={rule.fOfT} /></td>
                  <td className="px-4 py-3"><MathTex tex={rule.fOfS} /></td>
                  <td className="px-4 py-3 font-mono text-xs text-emerald-600 dark:text-emerald-400" dir="ltr">
                    {rule.roc}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600 dark:text-slate-300">{rule.hintAr}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Properties */}
      <section className="space-y-3">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          الخصائص والاختصارات الأساسية للابلاس
        </h2>
        <div className="grid gap-3 md:grid-cols-2">
          {LAPLACE_PROPERTIES.map((prop, idx) => (
            <div key={idx} className="glass-card p-4">
              <div className="mb-1 text-xs font-semibold text-sky-600 dark:text-sky-400">
                {prop.nameAr}
              </div>
              <MathTex tex={prop.math} display copyable className="my-1" />
            </div>
          ))}
        </div>
      </section>

      {/* Fourier Formulas */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            قوانين متسلسلات وتحويل فورييه
          </h2>
          <span className="badge-complete">✅ مكتمل</span>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {FOURIER_FORMULAS.map((prop, idx) => (
            <div key={idx} className="glass-card p-4">
              <div className="mb-1 text-xs font-semibold text-violet-600 dark:text-violet-400">
                {prop.nameAr}
              </div>
              <MathTex tex={prop.math} display copyable className="my-1" />
            </div>
          ))}
        </div>
      </section>

      {/* Z-Transform Formulas */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            قوانين تحويل Z وأخذ العينات
          </h2>
          <span className="badge-complete">✅ مكتمل</span>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {Z_TRANSFORM_FORMULAS.map((prop, idx) => (
            <div key={idx} className="glass-card p-4">
              <div className="mb-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {prop.nameAr}
              </div>
              <MathTex tex={prop.math} display copyable className="my-1" />
            </div>
          ))}
        </div>
      </section>

      {/* Glossary */}
      <section className="glass-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            القاموس العلمي (English ↔ عربي)
          </h2>
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              placeholder="ابحث عن مصطلح..."
              className="w-full rounded-xl border border-slate-300 bg-white py-1.5 pr-8 pl-3 text-xs outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-ink-950 dark:text-slate-100"
            />
          </div>
        </div>

        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {filteredGlossary.map((g, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between rounded-xl border border-slate-200/70 bg-slate-50/70 px-3 py-2 text-xs dark:border-slate-800 dark:bg-ink-850/60"
            >
              <span className="font-mono font-medium text-sky-700 dark:text-sky-300" dir="ltr">
                {g.en}
              </span>
              <span className="text-slate-700 dark:text-slate-200">{g.ar}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
