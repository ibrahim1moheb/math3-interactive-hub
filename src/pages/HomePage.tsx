import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  Box,
  CheckCircle2,
  ClipboardList,
  Clock,
  Flame,
  Layers,
  NotebookPen,
  Sparkles,
} from 'lucide-react';
import { LESSONS, UNITS, getCurriculumStats } from '../data/curriculum';
import { EXAM_FREQUENCY_DATA } from '../data/formulas';
import { getLaplaceStats } from '../data/problems/laplaceProblems';
import { getFourierStats } from '../data/problems/fourierProblems';
import { getZStats } from '../data/problems/zTransformProblems';

interface HomePageProps {
  completedLessons: string[];
  masteredIds: string[];
}

export function HomePage({ completedLessons, masteredIds }: HomePageProps) {
  const [unitFilter, setUnitFilter] = useState<'all' | 'complete' | 'missing' | 'core' | 'secondary'>('all');
  const stats = getCurriculumStats();
  const laplaceStats = getLaplaceStats();
  const fourierStats = getFourierStats();
  const zStats = getZStats();
  const totalExamSolved = laplaceStats.examTotal + fourierStats.examTotal + zStats.examTotal;
  const totalProblemsSolved = laplaceStats.total + fourierStats.total + zStats.total;

  const visibleLessons = LESSONS.filter((l) => {
    if (unitFilter === 'complete') return l.status === 'complete';
    if (unitFilter === 'missing') return l.status === 'missing';
    if (unitFilter === 'core') return l.priority === 'core';
    if (unitFilter === 'secondary') return l.priority === 'secondary';
    return true;
  });

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="glass-card relative overflow-hidden p-6 sm:p-8">
        <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-sky-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-violet-500/15 blur-3xl" />

        <div className="relative space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-700 dark:text-sky-300">
            <Sparkles className="h-3.5 w-3.5" />
            🎉 مكتمل 100% — لابلاس + فورييه + تحويل Z جاهزون بالكامل!
          </div>

          <h1 className="text-2xl font-bold leading-snug text-slate-900 sm:text-4xl dark:text-white">
            الرياضيات 3 (<span className="font-mono text-sky-500" dir="ltr">MATH201</span>) — من الصفر حتى الإتقان
          </h1>

          <p className="max-w-3xl text-sm leading-8 text-slate-600 sm:text-base dark:text-slate-300">
            شرح تفاعلي مبني على محاضرات كلية الحاسبات والمعلومات (جامعة كفر الشيخ) وتجميعة جميع الامتحانات السابقة (<span dir="ltr" className="math-ltr inline-block whitespace-nowrap">2016–2026</span>). الدروس <strong className="text-amber-600 dark:text-amber-300">الأساسية</strong> تُشرح بعمق كامل، والدروس <strong className="text-slate-700 dark:text-slate-200">الفرعية</strong> باختصار وتركيز، مع حلول مفصّلة خطوة بخطوة وتجارب ثلاثية الأبعاد وروابط يوتيوب منتقاة.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/lesson/laplace-basics"
              className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition hover:bg-sky-400"
            >
              <BookOpen className="h-4 w-4" />
              ابدأ الدرس 1: تحويل لابلاس
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <Link
              to="/laplace-lab"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-violet-400 hover:text-violet-600 dark:border-slate-700 dark:bg-ink-900 dark:text-slate-200 dark:hover:text-violet-300"
            >
              <Box className="h-4 w-4" />
              افتح مختبر 3D
            </Link>
            <Link
              to="/exam-bank"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-emerald-400 hover:text-emerald-600 dark:border-slate-700 dark:bg-ink-900 dark:text-slate-200 dark:hover:text-emerald-300"
            >
              <ClipboardList className="h-4 w-4" />
              بنك الأسئلة ({totalExamSolved} سؤال امتحان)
            </Link>
            <Link
              to="/notebook-guide"
              className="inline-flex items-center gap-2 rounded-xl border border-amber-400/60 bg-amber-500/10 px-4 py-2.5 text-sm font-bold text-amber-800 transition hover:bg-amber-500/20 dark:text-amber-300"
            >
              <NotebookPen className="h-4 w-4" />
              الكشكول الذهبي (9 صفحات + مخططات)
            </Link>
            <Link
              to="/surprise"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-amber-500 to-rose-500 px-4 py-2.5 text-sm font-bold text-white shadow-lg transition hover:brightness-110"
            >
              <Sparkles className="h-4 w-4" />
              افتح المفاجأة: ليلة الامتحان
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Grid: What exists vs What is missing */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="glass-card p-5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>الدروس المتاحة الآن</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-mono text-3xl font-bold text-emerald-600 dark:text-emerald-400">
              {stats.complete}
            </span>
            <span className="text-xs text-slate-500">من أصل {stats.total} دروس</span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-ink-800">
            <div className="h-full rounded-full bg-emerald-500" style={{ width: `${stats.percent}%` }} />
          </div>
        </div>

        <div className="glass-card p-5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>الدروس الناقصة (بالطلب)</span>
            <Clock className="h-4 w-4 text-rose-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-mono text-3xl font-bold text-rose-600 dark:text-rose-400">
              {stats.missing}
            </span>
            <span className="text-xs text-slate-500">لا يوجد دروس ناقصة!</span>
          </div>
          <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
            اطلب عنوان أي درس ناقص لإضافته مباشرة.
          </p>
        </div>

        <div className="glass-card p-5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>المسائل المحلولة</span>
            <Layers className="h-4 w-4 text-sky-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-mono text-3xl font-bold text-sky-600 dark:text-sky-400">
              {totalProblemsSolved}
            </span>
            <span className="text-xs text-slate-500">({totalExamSolved} سؤال امتحان)</span>
          </div>
          <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
            {laplaceStats.examTotal} لابلاس + {fourierStats.examTotal} فورييه + {zStats.examTotal} زد + تدريبات.
          </p>
        </div>

        <div className="glass-card p-5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>تقدّمك الشخصي</span>
            <Flame className="h-4 w-4 text-amber-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-mono text-3xl font-bold text-amber-600 dark:text-amber-400">
              {masteredIds.length}
            </span>
            <span className="text-xs text-slate-500">سؤال مُتقَن • {completedLessons.length} درس مكتمل</span>
          </div>
          <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
            يُحفظ تلقائياً في متصفحك.
          </p>
        </div>
      </section>

      {/* Curriculum Roadmap: Clearly distinguishing Existing vs Missing */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              خريطة المنهج: ما يوجد وما ينقص الموقع
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              كل درس موسوم بوضوح بحالته (متاح ✅ / ناقص ⏳) وبعمق شرحه (أساسي عميق / فرعي مختصر).
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {([
              ['all', 'الكل'],
              ['complete', 'المتاح فقط ✅'],
              ['missing', 'الناقص فقط ⏳'],
              ['core', 'الأساسي العميق'],
              ['secondary', 'الفرعي المختصر'],
            ] as const).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setUnitFilter(key)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  unitFilter === key
                    ? 'bg-sky-500 text-white'
                    : 'border border-slate-200 bg-white/80 text-slate-700 hover:border-sky-400 dark:border-slate-800 dark:bg-ink-900 dark:text-slate-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {UNITS.map((unit) => {
            const items = visibleLessons.filter((l) => l.unitId === unit.id);
            if (items.length === 0) return null;
            const unitCompleteCount = LESSONS.filter((l) => l.unitId === unit.id && l.status === 'complete').length;
            const unitTotalCount = LESSONS.filter((l) => l.unitId === unit.id).length;

            return (
              <div key={unit.id} className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-2 dark:border-slate-800">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {unit.titleAr}
                      <span className="mr-2 font-mono text-xs font-normal text-slate-500" dir="ltr">
                        ({unit.titleEn})
                      </span>
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {unit.descriptionAr}
                    </p>
                  </div>
                  <span
                    className={
                      unitCompleteCount === unitTotalCount
                        ? 'badge-complete'
                        : unitCompleteCount === 0
                          ? 'badge-missing'
                          : 'badge-partial'
                    }
                  >
                    {unitCompleteCount}/{unitTotalCount} متاح
                  </span>
                </div>

                <div className="grid gap-3 md:grid-cols-2">
                  {items.map((lesson) => {
                    const isMissing = lesson.status === 'missing';
                    const isDone = completedLessons.includes(lesson.id);
                    return (
                      <Link
                        key={lesson.id}
                        to={lesson.route}
                        className={`glass-card group flex flex-col justify-between p-4 transition hover:-translate-y-0.5 ${
                          isMissing
                            ? 'border-dashed border-rose-500/35 hover:border-rose-400'
                            : 'hover:border-sky-400/60 hover:shadow-glow'
                        }`}
                      >
                        <div>
                          <div className="mb-2 flex flex-wrap items-center gap-1.5">
                            <span className={isMissing ? 'badge-missing' : 'badge-complete'}>
                              {isMissing ? '⏳ ناقص (بالطلب)' : '✅ متاح'}
                            </span>
                            <span className={lesson.priority === 'core' ? 'badge-core' : 'badge-secondary'}>
                              {lesson.priority === 'core' ? 'أساسي — عميق' : 'فرعي — مختصر'}
                            </span>
                            {lesson.has3DLab && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-violet-500/15 px-2 py-0.5 text-[11px] font-medium text-violet-700 dark:text-violet-300">
                                <Box className="h-3 w-3" />
                                3D
                              </span>
                            )}
                            {isDone && (
                              <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                                أكملته ✓
                              </span>
                            )}
                          </div>

                          <div className="flex items-start justify-between gap-2">
                            <h4 className="text-sm font-bold text-slate-900 group-hover:text-sky-600 dark:text-white dark:group-hover:text-sky-300">
                              {lesson.titleAr}
                            </h4>
                            <span className="shrink-0 font-mono text-[10px] text-slate-500">
                              {lesson.lectureRef}
                            </span>
                          </div>

                          <p className="mt-1.5 text-xs leading-6 text-slate-600 dark:text-slate-400">
                            {lesson.summaryAr}
                          </p>
                        </div>

                        <div className="mt-3 flex items-center justify-between border-t border-slate-200/60 pt-2.5 text-[11px] dark:border-slate-800/70">
                          <span className="text-slate-500 dark:text-slate-400">
                            {lesson.examFrequency}
                          </span>
                          <span className={`inline-flex items-center gap-1 font-semibold ${isMissing ? 'text-rose-500' : 'text-sky-600 dark:text-sky-400'}`}>
                            {isMissing ? 'عرض المخطط' : 'ادخل للدرس'}
                            <ArrowLeft className="h-3 w-3 transition group-hover:-translate-x-0.5" />
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Exam Frequency Chart */}
      <section className="glass-card p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              أكثر أسئلة الامتحانات تكراراً (من 6 امتحانات سابقة <span dir="ltr" className="math-ltr inline-block whitespace-nowrap">2016–2023</span>)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              التدرج الأزرق/الأخضر = محلول ومتاح في الموقع الآن • التدرج الكهرماني/الوردي = في الدروس الناقصة القادمة
            </p>
          </div>
        </div>

        <div className="space-y-2.5">
          {EXAM_FREQUENCY_DATA.map((item, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-700 dark:text-slate-200">
                  {item.label}
                </span>
                <span className="font-mono text-[11px] font-bold text-slate-500">
                  {item.count} / 6 امتحانات
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-ink-800">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    item.status === 'complete'
                      ? 'bg-gradient-to-l from-emerald-500 to-sky-500'
                      : 'bg-gradient-to-l from-rose-500/80 to-amber-500/80'
                  }`}
                  style={{ width: `${(item.count / 5) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
