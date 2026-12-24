import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ListChecks,
  Timer,
} from 'lucide-react';
import { LESSONS, getLessonById, getUnitById } from '../data/curriculum';
import { getLessonContent } from '../data/lessons';
import { LAPLACE_PROBLEMS } from '../data/problems/laplaceProblems';
import { FOURIER_PROBLEMS } from '../data/problems/fourierProblems';
import { Z_TRANSFORM_PROBLEMS } from '../data/problems/zTransformProblems';
import { getYoutubeByIds } from '../data/youtube';

const ALL_PROBLEMS = [...LAPLACE_PROBLEMS, ...FOURIER_PROBLEMS, ...Z_TRANSFORM_PROBLEMS];
import { LessonBlocks } from '../components/LessonBlocks';
import { YoutubeSection } from '../components/YoutubeSection';
import { BidiText } from '../components/BidiText';

interface LessonPageProps {
  completedLessons: string[];
  onToggleLessonComplete: (id: string) => void;
  completedSections: string[];
  onToggleSectionComplete: (key: string) => void;
  masteredIds: string[];
  onToggleMastered: (id: string) => void;
}

export function LessonPage({
  completedLessons,
  onToggleLessonComplete,
  completedSections,
  onToggleSectionComplete,
  masteredIds,
  onToggleMastered,
}: LessonPageProps) {
  const { lessonId = '' } = useParams();
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const lesson = getLessonById(lessonId);
  if (!lesson) {
    return (
      <div className="glass-card p-8 text-center space-y-3">
        <h2 className="text-xl font-bold">الدرس غير موجود</h2>
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-sky-500">
          العودة إلى لوحة المنهج
        </Link>
      </div>
    );
  }

  const unit = getUnitById(lesson.unitId);
  const content = getLessonContent(lesson.id);
  const isDone = completedLessons.includes(lesson.id);

  const currentIdx = LESSONS.findIndex((l) => l.id === lesson.id);
  const prevLesson = currentIdx > 0 ? LESSONS[currentIdx - 1] : null;
  const nextLesson = currentIdx < LESSONS.length - 1 ? LESSONS[currentIdx + 1] : null;

  const requestText = `أضف درس "${lesson.titleAr}" (${lesson.lectureRef}) مع الشرح التفصيلي وجميع أسئلة الامتحان وتصورات تفاعلية.`;

  const copyRequest = () => {
    navigator.clipboard?.writeText(requestText);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 1800);
  };

  // MISSING LESSON VIEW
  if (lesson.status === 'missing' || !content) {
    return (
      <div className="space-y-6">
        <div className="glass-card border-dashed border-rose-500/40 p-6 sm:p-8">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="badge-missing">
              <Clock className="h-3.5 w-3.5" />
              هذا الدرس غير متاح بعد (بالطلب)
            </span>
            <span className={lesson.priority === 'core' ? 'badge-core' : 'badge-secondary'}>
              {lesson.depthLabelAr}
            </span>
            <span className="text-xs text-slate-500">{unit?.titleAr} • {lesson.lectureRef}</span>
          </div>

          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            {lesson.titleAr}
          </h1>
          <p className="mt-1 font-mono text-xs text-slate-500" dir="ltr">
            {lesson.titleEn}
          </p>
          <p className="mt-4 text-sm leading-8 text-slate-600 dark:text-slate-300">
            {lesson.summaryAr}
          </p>

          <div className="mt-5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs leading-6 text-amber-800 dark:text-amber-200">
            <strong>أهميته في الامتحان:</strong> {lesson.examFrequency}
          </div>

          <div className="mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-100">
              <ListChecks className="h-4 w-4 text-sky-500" />
              المحاور المخطط إضافتها فور طلبك للدرس:
            </h2>
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
              {lesson.plannedOutlineAr.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                  <span><BidiText text={item} /></span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-100/70 p-4 dark:border-slate-800 dark:bg-ink-950/70">
            <div className="mb-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
              لطلب بناء هذا الدرس فوراً، انسخ هذه الرسالة وأرسلها لي في المحادثة:
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <code className="text-xs text-slate-800 dark:text-slate-200">{requestText}</code>
              <button
                type="button"
                onClick={copyRequest}
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-sky-400"
              >
                {copiedPrompt ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copiedPrompt ? 'تم النسخ!' : 'نسخ طلب الدرس'}
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-3">
          <Link to="/" className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold dark:border-slate-700">
            <ArrowRight className="h-4 w-4" />
            العودة للوحة المنهج
          </Link>
          <Link to="/lesson/laplace-basics" className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-white">
            اذهب لدروس لابلاس المتاحة
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  const youtubeList = getYoutubeByIds(content.youtubeIds);
  const doneSectionsCount = content.sections.filter((sec) =>
    completedSections.includes(`${lesson.id}:${sec.id}`),
  ).length;
  const totalSectionsCount = content.sections.length;
  const sectionPct =
    totalSectionsCount > 0 ? Math.round((doneSectionsCount / totalSectionsCount) * 100) : 0;

  // COMPLETE LESSON VIEW
  return (
    <div className="space-y-8">
      {/* Lesson Header */}
      <header className="glass-card p-6 sm:p-7">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="badge-complete">✅ متاح ومكتمل</span>
            <span className={lesson.priority === 'core' ? 'badge-core' : 'badge-secondary'}>
              {lesson.depthLabelAr}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-200/80 px-2.5 py-0.5 text-xs text-slate-600 dark:bg-ink-800 dark:text-slate-300">
              <Timer className="h-3 w-3" />
              ~{lesson.estimatedMinutes} دقيقة
            </span>
          </div>

          <button
            type="button"
            onClick={() => onToggleLessonComplete(lesson.id)}
            className={`no-print inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
              isDone
                ? 'bg-emerald-500 text-white'
                : 'border border-slate-300 text-slate-700 hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:text-slate-200'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            {isDone ? 'تم إتمام الدرس ✓' : 'تحديد الدرس كمكتمل'}
          </button>
        </div>

        <div className="text-xs font-semibold text-sky-600 dark:text-sky-400">
          {unit?.titleAr} • {lesson.lectureRef}
        </div>
        <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
          {lesson.titleAr}
        </h1>
        <p className="mt-1 font-mono text-xs text-slate-500" dir="ltr">
          {lesson.titleEn}
        </p>

        <div className="mt-4 rounded-xl border border-sky-500/25 bg-sky-500/5 p-4 text-sm leading-8 text-slate-700 dark:text-slate-200">
          <strong className="text-sky-700 dark:text-sky-300">الفكرة الكبرى: </strong>
          <BidiText text={content.bigIdeaAr} />
        </div>

        {/* Section Quick Jump & Completion Status */}
        <div className="mt-4 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-slate-600 dark:text-slate-300">
              حالة إكمال العناوين داخل الدرس:
            </span>
            <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
              {doneSectionsCount} / {totalSectionsCount} ({sectionPct}%)
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-ink-800">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${sectionPct}%` }}
            />
          </div>
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {content.sections.map((sec) => {
              const secDone = completedSections.includes(`${lesson.id}:${sec.id}`);
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(sec.id)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition ${
                    secDone
                      ? 'border-emerald-500/45 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : 'border-slate-200 bg-white/80 text-slate-700 hover:border-sky-400 hover:text-sky-600 dark:border-slate-800 dark:bg-ink-950 dark:text-slate-300'
                  }`}
                >
                  <CheckCircle2
                    className={`h-3.5 w-3.5 ${
                      secDone ? 'text-emerald-500' : 'text-slate-400 dark:text-slate-500'
                    }`}
                  />
                  <span>{sec.titleAr}</span>
                </a>
              );
            })}
          </div>
        </div>
      </header>

      {/* Sections */}
      {content.sections.map((sec) => {
        const secKey = `${lesson.id}:${sec.id}`;
        const secDone = completedSections.includes(secKey);
        return (
          <section key={sec.id} id={sec.id} className="scroll-mt-20 space-y-4">
            <div
              className={`flex flex-wrap items-center justify-between gap-2 border-b pb-2 transition ${
                secDone
                  ? 'border-emerald-500/45'
                  : 'border-slate-200/80 dark:border-slate-800'
              }`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">{sec.titleAr}</h2>
                {sec.badge && (
                  <span className="rounded-full bg-sky-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-sky-700 dark:text-sky-300">
                    {sec.badge}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => onToggleSectionComplete(secKey)}
                aria-pressed={secDone}
                className={`no-print inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition ${
                  secDone
                    ? 'bg-emerald-500/20 text-emerald-700 ring-1 ring-inset ring-emerald-500/40 dark:text-emerald-300'
                    : 'border border-slate-300/80 text-slate-600 hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:text-slate-300 dark:hover:text-emerald-300'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {secDone ? 'مكتمل ✓' : 'غير مكتمل'}
              </button>
            </div>

            <LessonBlocks
              blocks={sec.blocks}
              allProblems={ALL_PROBLEMS}
              masteredIds={masteredIds}
              onToggleMastered={onToggleMastered}
            />
          </section>
        );
      })}

      {/* YouTube Recommendations */}
      <YoutubeSection resources={youtubeList} />

      {/* Prev / Next Navigation */}
      <nav className="no-print grid gap-3 sm:grid-cols-2">
        {prevLesson ? (
          <Link
            to={prevLesson.route}
            className="glass-card flex items-center gap-3 p-4 transition hover:border-sky-400/60"
          >
            <ArrowRight className="h-5 w-5 shrink-0 text-sky-500" />
            <div className="min-w-0">
              <div className="text-[11px] text-slate-500">الدرس السابق</div>
              <div className="truncate text-sm font-bold text-slate-800 dark:text-slate-100">
                {prevLesson.titleAr}
              </div>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextLesson && (
          <Link
            to={nextLesson.route}
            className="glass-card flex items-center justify-between gap-3 p-4 transition hover:border-sky-400/60"
          >
            <div className="min-w-0">
              <div className="text-[11px] text-slate-500">
                الدرس التالي {nextLesson.status === 'missing' ? '(ناقص — بالطلب)' : ''}
              </div>
              <div className="truncate text-sm font-bold text-slate-800 dark:text-slate-100">
                {nextLesson.titleAr}
              </div>
            </div>
            <ArrowLeft className="h-5 w-5 shrink-0 text-sky-500" />
          </Link>
        )}
      </nav>
    </div>
  );
}
