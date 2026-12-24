import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Flame, Search } from 'lucide-react';
import { LAPLACE_PROBLEMS, getLaplaceStats } from '../data/problems/laplaceProblems';
import { FOURIER_PROBLEMS, getFourierStats } from '../data/problems/fourierProblems';
import { Z_TRANSFORM_PROBLEMS, getZStats } from '../data/problems/zTransformProblems';
import { MISSING_UNIT_EXAMS } from '../data/formulas';
import { ProblemCard } from '../components/ProblemCard';
import { MathTex } from '../components/Math';
import { BidiText } from '../components/BidiText';
import type { ProblemCategory, UnitId } from '../types/curriculum';

const ALL_PROBLEMS = [...LAPLACE_PROBLEMS, ...FOURIER_PROBLEMS, ...Z_TRANSFORM_PROBLEMS];

interface ExamBankPageProps {
  masteredIds: string[];
  onToggleMastered: (id: string) => void;
}

export function ExamBankPage({ masteredIds, onToggleMastered }: ExamBankPageProps) {
  const [unitFilter, setUnitFilter] = useState<'all' | UnitId>('all');
  const [category, setCategory] = useState<'all' | ProblemCategory | 'unmastered' | 'frequent'>('all');
  const [query, setQuery] = useState('');
  const lapStats = getLaplaceStats();
  const fStats = getFourierStats();
  const zStats = getZStats();
  const totalExam = lapStats.examTotal + fStats.examTotal + zStats.examTotal;
  const totalAll = ALL_PROBLEMS.length;

  const filtered = ALL_PROBLEMS.filter((p) => {
    if (unitFilter !== 'all' && p.unitId !== unitFilter) return false;
    if (category === 'unmastered' && masteredIds.includes(p.id)) return false;
    if (category === 'frequent' && !(p.repeatCount && p.repeatCount >= 2)) return false;
    if (
      category !== 'all' &&
      category !== 'unmastered' &&
      category !== 'frequent' &&
      p.category !== category
    ) {
      return false;
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      return (
        p.code.toLowerCase().includes(q) ||
        p.questionMath.toLowerCase().includes(q) ||
        p.questionPromptAr.toLowerCase().includes(q) ||
        p.sourceLabel.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <div className="space-y-8">
      <header className="glass-card p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              بنك الأسئلة والامتحانات السابقة (<span dir="ltr" className="math-ltr inline-block whitespace-nowrap">2016–2026</span>)
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              جميع أسئلة <strong className="text-emerald-600 dark:text-emerald-400">لابلاس ({lapStats.examTotal}) + فورييه ({fStats.examTotal}) + تحويل Z ({zStats.examTotal}) = {totalExam} سؤال امتحان</strong> محلولة بالكامل ومُتحقَّق منها رياضياً + أمثلة وتدريبات (إجمالي {totalAll} مسألة).
            </p>
          </div>
          <span className="rounded-full bg-emerald-500/15 px-3 py-1 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-300">
            أتقنت {masteredIds.length} / {totalAll}
          </span>
        </div>

        {/* Unit Filter Tabs */}
        <div className="flex flex-wrap gap-1.5">
          {([
            ['all', `جميع الوحدات (${totalAll})`],
            ['laplace', `لابلاس (${lapStats.total})`],
            ['fourier-series', `متسلسلات فورييه (${FOURIER_PROBLEMS.filter((p) => p.unitId === 'fourier-series').length})`],
            ['fourier-transform', `تحويل فورييه (${FOURIER_PROBLEMS.filter((p) => p.unitId === 'fourier-transform').length})`],
            ['z-transform', `تحويل Z (${zStats.total})`],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setUnitFilter(key)}
              className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                unitFilter === key
                  ? 'bg-violet-500 text-white'
                  : 'border border-slate-200 bg-white/80 text-slate-700 hover:border-violet-400 dark:border-slate-800 dark:bg-ink-900 dark:text-slate-300'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Search + Filter */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث بكود السؤال (مثل Q3(a) أو 1(b)(iii)) أو sinh أو فورييه..."
              className="w-full rounded-xl border border-slate-300 bg-white py-2 pr-9 pl-3 text-xs text-slate-800 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-ink-950 dark:text-slate-100"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {([
            ['all', 'الكل'],
            ['exam-forward', 'امتحان: أمامي / براهين'],
            ['exam-inverse', `امتحان: عكسي 1(b) (${lapStats.examInverse})`],
            ['frequent', 'الأكثر تكراراً 🔥'],
            ['lecture-example', 'أمثلة المحاضرة'],
            ['extra-practice', 'تدريب إضافي'],
            ['unmastered', 'لم أتقنها بعد'],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setCategory(key)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                category === key
                  ? 'bg-sky-500 text-white'
                  : 'border border-slate-200 bg-white/80 text-slate-700 hover:border-sky-400 dark:border-slate-800 dark:bg-ink-900 dark:text-slate-300'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </header>

      {/* Solved Problems */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            الأسئلة المحلولة بالكامل ({filtered.length})
          </h2>
          <span className="badge-complete">✅ جميع الوحدات مكتملة 100%</span>
        </div>

        {filtered.length === 0 ? (
          <div className="glass-card p-8 text-center text-sm text-slate-500">
            لا توجد أسئلة مطابقة لبحثك الحالي.
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((p) => (
              <ProblemCard
                key={p.id}
                problem={p}
                mastered={masteredIds.includes(p.id)}
                onToggleMastered={onToggleMastered}
              />
            ))}
          </div>
        )}
      </section>

      {/* Missing Units Exam Preview (hidden once 100% complete) */}
      {MISSING_UNIT_EXAMS.length > 0 && (
        <section className="space-y-4 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-6 dark:border-slate-800">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
                <Clock className="h-5 w-5 text-rose-500" />
                أسئلة الوحدات الناقصة (ستُحل فور طلب كل درس)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                معروضة هنا حتى تعرف بالضبط ما الذي ينقص بنك الامتحانات وما ترتيبه بالأولوية.
              </p>
            </div>
            <span className="badge-missing">⏳ ناقص — بالطلب</span>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {MISSING_UNIT_EXAMS.map((item) => (
              <div
                key={item.id}
                className="glass-card border-dashed border-rose-500/35 p-4"
              >
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="rounded-lg bg-rose-500/15 px-2 py-0.5 font-mono text-[11px] font-bold text-rose-700 dark:text-rose-300" dir="ltr">
                      {item.code}
                    </span>
                    {item.repeatCount >= 3 && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                        <Flame className="h-2.5 w-2.5" />
                        تكرر {item.repeatCount}/6
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-slate-500"><BidiText text={item.source} /></span>
                </div>
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                  <BidiText text={item.titleAr} />
                </h3>
                {item.math && <MathTex tex={item.math} display className="my-2 text-sm" />}
                <Link
                  to="/lesson/z-transform-core"
                  className="text-xs font-semibold text-rose-500 hover:underline"
                >
                  عرض مخطط الدرس الناقص ←
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
