import { useState } from 'react';
import {
  AlertTriangle,
  Brain,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  NotebookPen,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import {
  NOTEBOOK_ERRATA,
  NOTEBOOK_PAGES,
  type NotebookEntry,
  type NotebookUnit,
} from '../data/notebookGuide';
import { MathTex } from '../components/Math';
import { BidiText } from '../components/BidiText';
import { TabularDiagram, VisualDiagram } from '../components/NotebookDiagrams';

const ACCENT_STYLES = {
  sky: {
    ring: 'ring-sky-500/30',
    badge: 'bg-sky-500/15 text-sky-700 dark:text-sky-300',
    border: 'border-sky-500/35',
    btnActive: 'bg-sky-500 text-white',
  },
  violet: {
    ring: 'ring-violet-500/30',
    badge: 'bg-violet-500/15 text-violet-700 dark:text-violet-300',
    border: 'border-violet-500/35',
    btnActive: 'bg-violet-500 text-white',
  },
  emerald: {
    ring: 'ring-emerald-500/30',
    badge: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
    border: 'border-emerald-500/35',
    btnActive: 'bg-emerald-500 text-white',
  },
};

function EntryCard({
  entry,
  accent,
  defaultOpen,
}: {
  entry: NotebookEntry;
  accent: 'sky' | 'violet' | 'emerald';
  defaultOpen: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const st = ACCENT_STYLES[accent];

  // Sync with global toggle changes cleanly via key on parent
  return (
    <article className="glass-card overflow-hidden">
      <div className="p-4 sm:p-5 space-y-3">
        {/* Top badges */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className={`rounded-lg px-2.5 py-0.5 font-mono text-xs font-bold ${st.badge}`}>
              {entry.code}
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                entry.difficultyAr === 'مهم جداً بالامتحان'
                  ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                  : entry.difficultyAr === 'برهان أساسي'
                    ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                    : 'bg-slate-200/80 text-slate-700 dark:bg-ink-800 dark:text-slate-300'
              }`}
            >
              {entry.difficultyAr}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="no-print inline-flex items-center gap-1.5 rounded-xl border border-slate-300/80 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:text-slate-200"
          >
            {open ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {open ? 'إخفاء الخطوات' : 'إظهار الحل التفصيلي'}
            {open ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
        </div>

        <h3 className="text-base font-bold text-slate-900 dark:text-white">
          <BidiText text={entry.titleAr} />
        </h3>

        <MathTex tex={entry.questionMath} display copyable />

        {/* Memory Anchor */}
        <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-2.5 text-xs leading-7 text-amber-950 dark:text-amber-100">
          <Brain className="mt-1 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
          <div>
            <strong>طريقة الحفظ السريع: </strong>
            <BidiText text={entry.memoryRuleAr} />
          </div>
        </div>

        {/* Inline Errata Correction */}
        {entry.errataWarningAr && (
          <div className="flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 text-xs leading-7 text-rose-900 dark:text-rose-200">
            <AlertTriangle className="mt-1 h-4 w-4 shrink-0 text-rose-500" />
            <div>
              <strong>تنبيه تصحيح للكشكول: </strong>
              <BidiText text={entry.errataWarningAr} />
            </div>
          </div>
        )}
      </div>

      {/* Detailed Solution Steps */}
      {open && (
        <div className="space-y-4 border-t border-slate-200/70 bg-slate-50/75 p-4 sm:p-5 dark:border-slate-800 dark:bg-ink-950/60">
          {entry.tabularId && <TabularDiagram id={entry.tabularId} />}

          <div className="space-y-3">
            {entry.steps.map((step, sIdx) => (
              <div key={sIdx} className="border-r-2 border-sky-500/45 pr-3.5">
                <div className="text-xs font-bold text-slate-800 sm:text-sm dark:text-slate-100">
                  <span className="ml-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-sky-500/20 text-[11px] font-bold text-sky-600 dark:text-sky-300">
                    {sIdx + 1}
                  </span>
                  <BidiText text={step.titleAr} />
                </div>
                {step.explainAr && (
                  <p className="mt-1 text-xs leading-6 text-slate-600 dark:text-slate-400">
                    <BidiText text={step.explainAr} />
                  </p>
                )}
                {step.math && <MathTex tex={step.math} display copyable />}
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4">
            <div className="mb-1 flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
              <ShieldCheck className="h-4 w-4" />
              <span>الناتج النهائي المُتحقَّق منه</span>
            </div>
            <MathTex
              tex={entry.finalAnswerMath}
              display
              copyable
              className="border-emerald-500/25 bg-white/75 dark:bg-ink-900/75"
            />
            {entry.quickCheckAr && (
              <p className="mt-2 text-xs leading-6 text-emerald-800 dark:text-emerald-200">
                <BidiText text={entry.quickCheckAr} />
              </p>
            )}
          </div>
        </div>
      )}
    </article>
  );
}

export function NotebookGuidePage() {
  const [unitFilter, setUnitFilter] = useState<'all' | NotebookUnit>('all');
  const [activePage, setActivePage] = useState<number | 'all'>('all');
  const [showAllSteps, setShowAllSteps] = useState(true);
  const [showErrata, setShowErrata] = useState(true);
  const [donePages, setDonePages] = useState<number[]>(() => {
    try {
      const raw = localStorage.getItem('math3-notebook-done');
      return raw ? (JSON.parse(raw) as number[]) : [];
    } catch {
      return [];
    }
  });

  const togglePageDone = (pageNum: number) => {
    setDonePages((prev) => {
      const next = prev.includes(pageNum) ? prev.filter((x) => x !== pageNum) : [...prev, pageNum];
      try {
        localStorage.setItem('math3-notebook-done', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const visiblePages = NOTEBOOK_PAGES.filter((p) => {
    if (unitFilter !== 'all' && p.unit !== unitFilter) return false;
    if (activePage !== 'all' && p.pageNum !== activePage) return false;
    return true;
  });

  const donePct = Math.round((donePages.length / NOTEBOOK_PAGES.length) * 100);
  const totalQuestions = NOTEBOOK_PAGES.reduce((acc, p) => acc + p.entries.length, 0);

  return (
    <div className="space-y-8">
      {/* Hero */}
      <header className="glass-card relative overflow-hidden p-6 sm:p-7 space-y-4">
        <div className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-amber-500/15 blur-3xl" />
        <div className="relative flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-700 dark:text-amber-300">
              <NotebookPen className="h-3.5 w-3.5" />
              صفحة خاصة • مطابقة لملخص الكشكول اليدوي (9 صفحات • {totalQuestions} قاعدة ومسألة)
            </div>
            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              الكشكول الذهبي — شرح من الصفر ومخططات الحفظ
            </h1>
            <p className="text-sm leading-8 text-slate-600 dark:text-slate-300">
              جميع أسئلة الصفحات الـ 9 التي أرفقتها، مرتبة بنفس ترتيب الكشكول، مشروحة خطوة بخطوة مع <strong>مخططات الجدول المائل (DI)</strong> و<strong>أشجار القرار</strong> وعبارات الحفظ السريع، مع <strong>رادار تصحيح كل خطأ إشارة أو كتابة</strong> موجود في الورق!
            </p>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="no-print inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-amber-500 hover:text-amber-600 dark:border-slate-700 dark:bg-ink-900 dark:text-slate-200"
          >
            <Printer className="h-4 w-4" />
            طباعة / PDF
          </button>
        </div>

        {/* Page Completion Progress */}
        <div className="relative space-y-2 pt-1">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              تقدّمك في صفحات الكشكول الـ 9
            </span>
            <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
              {donePages.length} / {NOTEBOOK_PAGES.length} ({donePct}%)
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-ink-800">
            <div
              className="h-full rounded-full bg-gradient-to-l from-emerald-500 to-amber-500 transition-all duration-300"
              style={{ width: `${donePct}%` }}
            />
          </div>
        </div>

        {/* Quick Controls */}
        <div className="no-print relative flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap gap-1.5">
            {([
              ['all', 'كل الوحدات'],
              ['laplace', 'لابلاس (ص1–3)'],
              ['fourier', 'فورييه (ص4–7)'],
              ['z-transform', 'تحويل Z (ص8–9)'],
            ] as const).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setUnitFilter(key);
                  setActivePage('all');
                }}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                  unitFilter === key
                    ? 'bg-sky-500 text-white'
                    : 'border border-slate-200 bg-white/80 text-slate-700 hover:border-sky-400 dark:border-slate-800 dark:bg-ink-900 dark:text-slate-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setShowAllSteps((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white/80 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-sky-500 dark:border-slate-700 dark:bg-ink-900 dark:text-slate-200"
            >
              {showAllSteps ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {showAllSteps ? 'إخفاء كل الحلول (اختبر نفسك)' : 'إظهار كل الحلول'}
            </button>
            <button
              type="button"
              onClick={() => setShowErrata((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-700 dark:text-rose-300"
            >
              <AlertTriangle className="h-3.5 w-3.5" />
              رادار الأخطاء ({NOTEBOOK_ERRATA.length})
            </button>
          </div>
        </div>

        {/* Page Jump Pills */}
        <div className="no-print relative flex flex-wrap gap-1.5 border-t border-slate-200/70 pt-3 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setActivePage('all')}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
              activePage === 'all'
                ? 'bg-slate-900 text-white dark:bg-white dark:text-ink-950'
                : 'border border-slate-200 bg-white/70 text-slate-600 dark:border-slate-800 dark:bg-ink-900 dark:text-slate-300'
            }`}
          >
            عرض الكل
          </button>
          {NOTEBOOK_PAGES.map((p) => {
            const isDone = donePages.includes(p.pageNum);
            const isActive = activePage === p.pageNum;
            return (
              <button
                key={p.pageNum}
                type="button"
                onClick={() => {
                  setUnitFilter('all');
                  setActivePage(p.pageNum);
                }}
                className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold transition ${
                  isActive
                    ? ACCENT_STYLES[p.accent].btnActive + ' border-transparent'
                    : isDone
                      ? 'border-emerald-500/45 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : 'border-slate-200 bg-white/70 text-slate-700 hover:border-sky-400 dark:border-slate-800 dark:bg-ink-900 dark:text-slate-300'
                }`}
              >
                {isDone && <CheckCircle2 className="h-3 w-3" />}
                <span>ص{p.pageNum}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Errata Radar */}
      {showErrata && (
        <section className="glass-card border-rose-500/35 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="flex items-center gap-2 text-base font-bold text-rose-700 dark:text-rose-300">
                <AlertTriangle className="h-5 w-5" />
                رادار تصحيح أخطاء الكشكول اليدوي ({NOTEBOOK_ERRATA.length} ملاحظات مُتحقَّق منها في Python!)
              </h2>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                راجع هذه البطاقات قبل الامتحان حتى لا تنقل أي خطأ إشارة أو أُس من الورق المكتوب باليد.
              </p>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {NOTEBOOK_ERRATA.map((err) => (
              <div
                key={err.id}
                className={`rounded-xl border p-3.5 space-y-2 ${
                  err.severity === 'critical'
                    ? 'border-rose-500/45 bg-rose-500/5'
                    : 'border-amber-500/35 bg-amber-500/5'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold text-slate-700 dark:text-slate-200">
                    {err.refLabel}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      err.severity === 'critical'
                        ? 'bg-rose-500/20 text-rose-700 dark:text-rose-300'
                        : 'bg-amber-500/20 text-amber-700 dark:text-amber-300'
                    }`}
                  >
                    {err.severity === 'critical' ? 'خطأ إشارة حرج' : 'تنبيه كتابة'}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-1.5 text-xs">
                  <div className="rounded-lg bg-rose-500/10 px-2.5 py-1.5">
                    <span className="font-semibold text-rose-600 dark:text-rose-300">المكتوب: </span>
                    <MathTex tex={err.wrongTex} />
                  </div>
                  <div className="rounded-lg bg-emerald-500/10 px-2.5 py-1.5">
                    <span className="font-semibold text-emerald-700 dark:text-emerald-300">الصحيح: </span>
                    <MathTex tex={err.correctTex} />
                  </div>
                </div>

                <p className="text-[11px] leading-5 text-slate-600 dark:text-slate-300">
                  <BidiText text={err.whyAr} />
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Pages 1–9 */}
      <div className="space-y-10">
        {visiblePages.map((page) => {
          const st = ACCENT_STYLES[page.accent];
          const isDone = donePages.includes(page.pageNum);
          return (
            <section
              key={page.pageNum}
              id={`nb-page-${page.pageNum}`}
              className="scroll-mt-20 space-y-4"
            >
              {/* Page Banner */}
              <div
                className={`glass-card flex flex-wrap items-center justify-between gap-3 border-r-4 p-5 ${
                  isDone ? 'border-r-emerald-500' : page.accent === 'sky' ? 'border-r-sky-500' : page.accent === 'violet' ? 'border-r-violet-500' : 'border-r-emerald-500'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${st.badge}`}>
                      {page.unitLabelAr}
                    </span>
                    <span className="font-mono text-[11px] text-slate-500" dir="ltr">
                      {page.subtitleEn}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    <BidiText text={page.titleAr} />
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => togglePageDone(page.pageNum)}
                  aria-pressed={isDone}
                  className={`no-print inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    isDone
                      ? 'bg-emerald-500 text-white'
                      : 'border border-slate-300 text-slate-700 hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:text-slate-200'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {isDone ? 'مكتمل ✓' : 'غير مكتمل'}
                </button>
              </div>

              {/* One-line memory anchor for the whole page */}
              <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 px-5 py-3.5 text-sm leading-7 text-amber-950 dark:text-amber-100">
                <strong className="text-amber-700 dark:text-amber-300">الزبدة في سطر: </strong>
                <BidiText text={page.memorizeBannerAr} />
              </div>

              {/* Page-level visual diagram */}
              {page.pageDiagramId && <VisualDiagram id={page.pageDiagramId} />}

              {/* Questions on this page */}
              <div className="space-y-4">
                {page.entries.map((entry) => (
                  <EntryCard
                    key={`${entry.id}-${showAllSteps ? 'open' : 'closed'}`}
                    entry={entry}
                    accent={page.accent}
                    defaultOpen={showAllSteps}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
