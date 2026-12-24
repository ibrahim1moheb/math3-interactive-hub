import { AlertTriangle, BookOpen, Compass, Lightbulb, Sparkles, Star } from 'lucide-react';
import type { LessonBlock, SolvedProblem } from '../types/curriculum';
import { MathTex } from './Math';
import { ProblemCard } from './ProblemCard';
import { LaplaceExpAreaPlot, InverseGoldenPlot } from './visuals/LaplacePlots2D';
import { LaplaceSurface3D } from './visuals/LaplaceSurface3D';
import { DampingHelix3D } from './visuals/DampingHelix3D';
import { FourierHarmonics2D } from './visuals/FourierHarmonics2D';
import { FourierWaves3D } from './visuals/FourierWaves3D';
import { SamplingPlot2D } from './visuals/SamplingPlot2D';
import { ZPlane3D } from './visuals/ZPlane3D';
import { BidiText } from './BidiText';

interface LessonBlocksProps {
  blocks: LessonBlock[];
  allProblems: SolvedProblem[];
  masteredIds: string[];
  onToggleMastered: (id: string) => void;
}

const CARD_STYLES = {
  sky: 'border-sky-500/35 bg-sky-500/10 text-sky-700 dark:text-sky-300',
  violet: 'border-violet-500/35 bg-violet-500/10 text-violet-700 dark:text-violet-300',
  amber: 'border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300',
  emerald: 'border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
};

export function LessonBlocks({
  blocks,
  allProblems,
  masteredIds,
  onToggleMastered,
}: LessonBlocksProps) {
  return (
    <div className="space-y-4">
      {blocks.map((block, idx) => {
        switch (block.kind) {
          case 'paragraph':
            return (
              <p key={idx} className="leading-8 text-slate-700 dark:text-slate-300">
                <BidiText text={block.content ?? ''} />
              </p>
            );

          case 'definition':
            return (
              <div key={idx} className="rounded-2xl border border-sky-500/30 bg-sky-500/5 p-5">
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-sky-700 dark:text-sky-300">
                  <BookOpen className="h-4 w-4" />
                  <span>تعريف — {block.title}</span>
                </div>
                {block.math && <MathTex tex={block.math} display copyable />}
                {block.content && (
                  <p className="mt-2 text-sm leading-7 text-slate-700 dark:text-slate-300">
                    <BidiText text={block.content} />
                  </p>
                )}
              </div>
            );

          case 'memorize':
            return (
              <div key={idx} className="rounded-2xl border border-amber-500/35 bg-amber-500/5 p-5">
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-amber-700 dark:text-amber-300">
                  <Star className="h-4 w-4 fill-current" />
                  <span>احفظها جيداً — {block.title}</span>
                </div>
                {block.math && <MathTex tex={block.math} display copyable />}
                {block.content && (
                  <p className="mt-2 text-sm leading-7 text-slate-700 dark:text-slate-300">
                    <BidiText text={block.content} />
                  </p>
                )}
              </div>
            );

          case 'formula':
            return (
              <div key={idx} className="glass-card p-5">
                {block.title && (
                  <h4 className="mb-2 text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {block.title}
                  </h4>
                )}
                {block.math && <MathTex tex={block.math} display copyable />}
                {block.content && (
                  <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400">
                    {block.content}
                  </p>
                )}
              </div>
            );

          case 'arabicnote':
            return (
              <div key={idx} className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-5">
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                  <Sparkles className="h-4 w-4" />
                  <span>{block.title ?? 'خلاصة مبسّطة بالعربي'}</span>
                </div>
                <p className="whitespace-pre-line text-sm leading-8 text-slate-700 dark:text-slate-200">
                  <BidiText text={block.content ?? ''} />
                </p>
              </div>
            );

          case 'watchout':
            return (
              <div key={idx} className="rounded-2xl border border-rose-500/35 bg-rose-500/5 p-5">
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-rose-700 dark:text-rose-300">
                  <AlertTriangle className="h-4 w-4" />
                  <span>انتبه! — {block.title}</span>
                </div>
                <p className="whitespace-pre-line text-sm leading-8 text-slate-700 dark:text-slate-200">
                  <BidiText text={block.content ?? ''} />
                </p>
              </div>
            );

          case 'examtip':
            return (
              <div key={idx} className="rounded-2xl border border-violet-500/35 bg-violet-500/5 p-5">
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-violet-700 dark:text-violet-300">
                  <Lightbulb className="h-4 w-4" />
                  <span>نصيحة امتحان — {block.title}</span>
                </div>
                <p className="whitespace-pre-line text-sm leading-8 text-slate-700 dark:text-slate-200">
                  <BidiText text={block.content ?? ''} />
                </p>
              </div>
            );

          case 'example':
            return (
              <div key={idx} className="glass-card overflow-hidden">
                <div className="flex items-center gap-2 border-b border-slate-200/70 bg-slate-100/70 px-5 py-3 text-sm font-semibold text-slate-800 dark:border-slate-800 dark:bg-ink-850 dark:text-slate-100">
                  <Compass className="h-4 w-4 text-sky-500" />
                  <span>{block.title}</span>
                </div>
                <div className="space-y-3 p-5">
                  {block.math && <MathTex tex={block.math} display copyable />}
                  {block.steps?.map((st, sIdx) => (
                    <div key={sIdx} className="border-r-2 border-sky-500/40 pr-4">
                      <div className="text-sm font-medium text-slate-800 dark:text-slate-200">
                        <span className="ml-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-sky-500/15 text-xs font-bold text-sky-600 dark:text-sky-300">
                          {sIdx + 1}
                        </span>
                        {st.label}
                      </div>
                      {st.note && (
                        <p className="mt-1 text-xs leading-6 text-slate-600 dark:text-slate-400">
                          {st.note}
                        </p>
                      )}
                      {st.math && <MathTex tex={st.math} display copyable />}
                    </div>
                  ))}
                </div>
              </div>
            );

          case 'comparison4':
            return (
              <div key={idx} className="space-y-3">
                {block.title && (
                  <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {block.title}
                  </h4>
                )}
                <div className="grid gap-3 sm:grid-cols-2">
                  {block.cards?.map((card, cIdx) => (
                    <div key={cIdx} className={`rounded-2xl border p-4 ${CARD_STYLES[card.color]}`}>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-base font-bold" dir="ltr">{card.name}</span>
                        <span className="text-xs font-medium opacity-90">{card.subtitle}</span>
                      </div>
                      <MathTex tex={card.math} display className="bg-white/60 dark:bg-ink-950/60" />
                      <div className="text-center">
                        <MathTex tex={card.example} className="text-sm" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );

          case 'table':
            return (
              <div key={idx} className="glass-card overflow-hidden">
                {block.title && (
                  <div className="border-b border-slate-200/70 px-5 py-3 text-sm font-semibold dark:border-slate-800">
                    {block.title}
                  </div>
                )}
                <div className="overflow-x-auto">
                  <table className="w-full text-right text-sm">
                    <thead className="bg-slate-100/80 text-xs text-slate-600 dark:bg-ink-850 dark:text-slate-400">
                      <tr>
                        {block.headers?.map((h, hIdx) => (
                          <th key={hIdx} className="px-4 py-2.5 font-semibold whitespace-nowrap">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/70">
                      {block.rows?.map((row, rIdx) => (
                        <tr key={rIdx} className="transition hover:bg-slate-50 dark:hover:bg-ink-850/50">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className="px-4 py-2.5 text-slate-700 dark:text-slate-200 whitespace-nowrap"
                              dir={/[a-zA-Z0-9^()=<>+\-/]/.test(cell) && !/[\u0600-\u06FF]/.test(cell) ? 'ltr' : 'rtl'}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );

          case 'flowchart':
            return (
              <div key={idx} className="glass-card p-5">
                {block.title && (
                  <h4 className="mb-4 text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {block.title}
                  </h4>
                )}
                <div className="grid gap-3 md:grid-cols-3">
                  {block.items?.map((item, iIdx) => (
                    <div
                      key={iIdx}
                      className="relative rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700/80 dark:bg-ink-850/70"
                    >
                      <span className="inline-block rounded-full bg-sky-500/15 px-2.5 py-0.5 text-xs font-semibold text-sky-600 dark:text-sky-300">
                        {item.term}
                      </span>
                      <p className="mt-2 text-sm font-medium leading-6 text-slate-800 dark:text-slate-100">
                        {item.value}
                      </p>
                      {item.hint && (
                        <p className="mt-1.5 text-xs leading-6 text-emerald-700 dark:text-emerald-300">
                          {item.hint}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );

          case 'keywords':
            return (
              <div key={idx} className="flex flex-wrap items-center gap-2 pt-2">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  كلمات مفتاحية:
                </span>
                {block.keywords?.map((kw, kIdx) => (
                  <span
                    key={kIdx}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/80 px-3 py-1 text-xs dark:border-slate-800 dark:bg-ink-900"
                  >
                    <span className="font-mono text-sky-600 dark:text-sky-400" dir="ltr">
                      {kw.en}
                    </span>
                    <span className="text-slate-400">•</span>
                    <span className="text-slate-700 dark:text-slate-300">{kw.ar}</span>
                  </span>
                ))}
              </div>
            );

          case 'plot-exp':
            return (
              <div key={idx} className="space-y-2">
                {block.title && (
                  <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {block.title}
                  </h4>
                )}
                <LaplaceExpAreaPlot />
              </div>
            );

          case 'embed-inverse-plot':
            return (
              <div key={idx} className="space-y-2">
                {block.title && (
                  <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {block.title}
                  </h4>
                )}
                <InverseGoldenPlot />
              </div>
            );

          case 'embed-surface3d':
            return (
              <div key={idx} className="space-y-2">
                {block.title && (
                  <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {block.title}
                  </h4>
                )}
                <LaplaceSurface3D defaultPreset="golden" compact />
              </div>
            );

          case 'embed-helix3d':
            return (
              <div key={idx} className="space-y-2">
                {block.title && (
                  <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {block.title}
                  </h4>
                )}
                <DampingHelix3D compact />
              </div>
            );

          case 'embed-fourier-harmonics':
            return (
              <div key={idx} className="space-y-2">
                {block.title && (
                  <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {block.title}
                  </h4>
                )}
                <FourierHarmonics2D />
              </div>
            );

          case 'embed-fourier-3d':
            return (
              <div key={idx} className="space-y-2">
                {block.title && (
                  <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {block.title}
                  </h4>
                )}
                <FourierWaves3D />
              </div>
            );

          case 'embed-sampling-plot':
            return (
              <div key={idx} className="space-y-2">
                {block.title && (
                  <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {block.title}
                  </h4>
                )}
                <SamplingPlot2D />
              </div>
            );

          case 'embed-zplane-3d':
            return (
              <div key={idx} className="space-y-2">
                {block.title && (
                  <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {block.title}
                  </h4>
                )}
                <ZPlane3D />
              </div>
            );

          case 'problems-ref': {
            const ids = block.problemFilter?.ids;
            const filtered = ids
              ? ids
                  .map((id) => allProblems.find((p) => p.id === id))
                  .filter((p): p is SolvedProblem => Boolean(p))
              : allProblems;
            return (
              <div key={idx} className="space-y-3">
                {block.title && (
                  <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {block.title}
                  </h4>
                )}
                <div className="space-y-3">
                  {filtered.map((prob) => (
                    <ProblemCard
                      key={prob.id}
                      problem={prob}
                      mastered={masteredIds.includes(prob.id)}
                      onToggleMastered={onToggleMastered}
                    />
                  ))}
                </div>
              </div>
            );
          }

          default:
            return null;
        }
      })}
    </div>
  );
}
