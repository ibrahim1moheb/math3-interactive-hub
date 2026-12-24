import { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Flame,
  HelpCircle,
  Sparkles,
} from 'lucide-react';
import type { SolvedProblem } from '../types/curriculum';
import { BidiText } from './BidiText';
import { MathTex } from './Math';

interface ProblemCardProps {
  problem: SolvedProblem;
  mastered: boolean;
  onToggleMastered: (id: string) => void;
  defaultOpen?: boolean;
}

function getCategoryLabel(problem: SolvedProblem): string {
  if (problem.category === 'lecture-example') return 'مثال محاضرة';
  if (problem.category === 'extra-practice') return 'تدريب إضافي';
  if (problem.category === 'exam-inverse') return 'سؤال امتحان — عكسي';
  if (problem.unitId === 'fourier-series') return 'سؤال امتحان — متسلسلة فورييه';
  if (problem.unitId === 'fourier-transform') return 'سؤال امتحان — تحويل فورييه';
  if (problem.unitId === 'z-transform') return 'سؤال امتحان — تحويل Z';
  return 'سؤال امتحان — تحويل لابلاس';
}

export function ProblemCard({
  problem,
  mastered,
  onToggleMastered,
  defaultOpen = false,
}: ProblemCardProps) {
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(defaultOpen);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);

  return (
    <article
      className={`glass-card overflow-hidden transition ${
        mastered
          ? 'ring-1 ring-emerald-500/35'
          : problem.repeatCount && problem.repeatCount >= 3
            ? 'ring-1 ring-amber-500/25'
            : ''
      }`}
    >
      <div className="p-4 sm:p-5">
        {/* Header Badges */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-lg bg-sky-500/15 px-2.5 py-0.5 font-mono text-xs font-bold text-sky-700 dark:text-sky-300" dir="ltr">
              {problem.code}
            </span>
            <span className="rounded-full bg-slate-200/80 px-2.5 py-0.5 text-[11px] font-medium text-slate-700 dark:bg-ink-800 dark:text-slate-300">
              {getCategoryLabel(problem)}
            </span>
            {problem.repeatCount && problem.repeatCount >= 2 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                <Flame className="h-3 w-3" />
                تكرر {problem.repeatCount}/6
              </span>
            )}
            {problem.isMcq && (
              <span className="rounded-full bg-violet-500/15 px-2 py-0.5 text-[11px] font-medium text-violet-700 dark:text-violet-300">
                MCQ
              </span>
            )}
            {problem.isNewBeyondGuide && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                <Sparkles className="h-3 w-3" />
                مضاف من تجميعة 2026
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onToggleMastered(problem.id)}
            className={`no-print inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition ${
              mastered
                ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                : 'bg-slate-200/70 text-slate-600 hover:bg-emerald-500/15 hover:text-emerald-700 dark:bg-ink-800 dark:text-slate-400 dark:hover:text-emerald-300'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {mastered ? 'أتقنته ✓' : 'تحديد كمُتقَن'}
          </button>
        </div>

        {/* Prompt & Math */}
        <p className="text-sm leading-7 text-slate-700 dark:text-slate-300">
          <BidiText text={problem.questionPromptAr} />
        </p>
        <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
          المصدر: <BidiText text={problem.sourceLabel} />
        </p>

        <MathTex tex={problem.questionMath} display copyable />

        {/* Interactive MCQ choices */}
        {problem.isMcq && problem.mcqChoices && (
          <div className="mb-3 grid gap-2 sm:grid-cols-2">
            {problem.mcqChoices.map((choice, cIdx) => {
              const isSelected = selectedChoice === cIdx;
              const isCorrect = problem.mcqAnswerIndex === cIdx;
              let cls =
                'border-slate-200 bg-slate-50 hover:border-sky-400 dark:border-slate-700/80 dark:bg-ink-850';
              if (selectedChoice !== null) {
                if (isCorrect) {
                  cls = 'border-emerald-500 bg-emerald-500/10 ring-1 ring-emerald-500/40';
                } else if (isSelected && !isCorrect) {
                  cls = 'border-rose-500 bg-rose-500/10 ring-1 ring-rose-500/40';
                }
              }
              return (
                <button
                  key={cIdx}
                  type="button"
                  onClick={() => setSelectedChoice(cIdx)}
                  className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-sm transition ${cls}`}
                >
                  <span className="font-mono text-xs font-bold text-slate-500">
                    ({String.fromCharCode(97 + cIdx)})
                  </span>
                  <MathTex tex={choice} />
                </button>
              );
            })}
          </div>
        )}

        {/* Action buttons */}
        <div className="no-print flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => setShowSolution((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-sky-400"
          >
            {showSolution ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {showSolution ? 'إخفاء الحل' : 'إظهار الحل خطوة بخطوة'}
            {showSolution ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => setShowHint((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300/80 px-3 py-2 text-xs font-medium text-slate-700 transition hover:border-amber-400 hover:text-amber-600 dark:border-slate-700 dark:text-slate-300 dark:hover:text-amber-300"
          >
            <HelpCircle className="h-3.5 w-3.5" />
            {showHint ? 'إخفاء التلميح' : 'تلميح سريع'}
          </button>
        </div>

        {/* Hint */}
        {showHint && (
          <div className="mt-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs leading-7 text-amber-900 dark:text-amber-200">
            <strong>تلميح: </strong>
            <BidiText text={problem.hintAr} />
          </div>
        )}
      </div>

      {/* Solution Panel */}
      {showSolution && (
        <div className="border-t border-slate-200/70 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-ink-950/60">
          <div className="space-y-3">
            {problem.steps.map((step, sIdx) => (
              <div key={sIdx} className="border-r-2 border-sky-500/45 pr-3.5">
                <div className="text-xs font-semibold text-slate-800 dark:text-slate-100 sm:text-sm">
                  <span className="ml-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-sky-500/20 text-[11px] font-bold text-sky-600 dark:text-sky-300">
                    {sIdx + 1}
                  </span>
                  {step.title}
                </div>
                {step.explanation && (
                  <p className="mt-1 text-xs leading-6 text-slate-600 dark:text-slate-400">
                    {step.explanation}
                  </p>
                )}
                {step.math && <MathTex tex={step.math} display copyable />}
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4">
            <div className="mb-1 text-xs font-bold text-emerald-700 dark:text-emerald-300">
              الناتج النهائي
            </div>
            <MathTex tex={problem.finalAnswerMath} display copyable className="border-emerald-500/25 bg-white/70 dark:bg-ink-900/70" />
            {problem.verifyNoteAr && (
              <p className="mt-2 text-xs leading-6 text-emerald-800 dark:text-emerald-200">
                <BidiText text={problem.verifyNoteAr} />
              </p>
            )}
          </div>
        </div>
      )}
    </article>
  );
}
