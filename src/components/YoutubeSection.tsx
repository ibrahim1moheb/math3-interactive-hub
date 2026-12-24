import { ExternalLink, PlayCircle, Search } from 'lucide-react';
import type { YoutubeResource } from '../types/curriculum';

interface YoutubeSectionProps {
  resources: YoutubeResource[];
  title?: string;
}

export function YoutubeSection({
  resources,
  title = 'أفضل شروحات يوتيوب لهذا الدرس',
}: YoutubeSectionProps) {
  if (resources.length === 0) return null;

  return (
    <section className="glass-card p-5">
      <div className="mb-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <PlayCircle className="h-5 w-5 text-rose-500" />
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">{title}</h3>
        </div>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          عربي + English
        </span>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {resources.map((yt) => (
          <a
            key={yt.id}
            href={yt.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white/70 p-4 transition hover:border-rose-400/60 hover:shadow-md dark:border-slate-800 dark:bg-ink-850/70 dark:hover:border-rose-500/40"
          >
            <div>
              <div className="mb-2 flex flex-wrap items-center gap-1.5">
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    yt.language === 'ar'
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      : 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
                  }`}
                >
                  {yt.language === 'ar' ? 'بالعربي' : 'English'}
                </span>
                <span className="rounded-full bg-slate-200/80 px-2 py-0.5 text-[11px] text-slate-600 dark:bg-ink-800 dark:text-slate-300">
                  {yt.styleLabelAr}
                </span>
                {!yt.verifiedDirect && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-[11px] text-amber-700 dark:text-amber-300">
                    <Search className="h-2.5 w-2.5" />
                    بحث مباشر
                  </span>
                )}
              </div>

              <h4 className="text-sm font-bold text-slate-900 group-hover:text-rose-600 dark:text-slate-100 dark:group-hover:text-rose-400" dir={yt.language === 'ar' ? 'rtl' : 'ltr'}>
                {yt.title}
              </h4>
              <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                القناة: {yt.channel}
              </p>
              <p className="mt-2 text-xs leading-6 text-slate-600 dark:text-slate-300">
                {yt.descriptionAr}
              </p>
            </div>

            <div className="mt-3 flex items-center gap-1 text-xs font-semibold text-rose-600 dark:text-rose-400">
              <span>{yt.verifiedDirect ? 'فتح الفيديو على يوتيوب' : 'فتح السلسلة على يوتيوب'}</span>
              <ExternalLink className="h-3.5 w-3.5 transition group-hover:-translate-x-0.5" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
