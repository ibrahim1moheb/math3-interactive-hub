import { useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  BookOpen,
  Box,
  CheckCircle2,
  ClipboardList,
  Clock,
  FileSpreadsheet,
  Home,
  Menu,
  Moon,
  NotebookPen,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { LESSONS, UNITS, getCurriculumStats } from '../data/curriculum';

interface LayoutProps {
  children: ReactNode;
  dark: boolean;
  onToggleDark: () => void;
  completedLessons: string[];
}

export function Layout({ children, dark, onToggleDark, completedLessons }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [filter, setFilter] = useState<'all' | 'complete' | 'missing' | 'core'>('all');
  const location = useLocation();
  const stats = getCurriculumStats();

  const filteredLessons = LESSONS.filter((l) => {
    if (filter === 'complete') return l.status === 'complete';
    if (filter === 'missing') return l.status === 'missing';
    if (filter === 'core') return l.priority === 'core';
    return true;
  });

  const navLinks = [
    { to: '/', label: 'لوحة المنهج', icon: Home },
    { to: '/laplace-lab', label: 'مختبر لابلاس 3D', icon: Box },
    { to: '/exam-bank', label: 'بنك الامتحانات (32 حل)', icon: ClipboardList },
    { to: '/formula-sheet', label: 'ورقة القوانين والقاموس', icon: FileSpreadsheet },
    { to: '/notebook-guide', label: 'الكشكول الذهبي (9 صفحات)', icon: NotebookPen },
    { to: '/surprise', label: 'ليلة الامتحان (مفاجأة)', icon: Sparkles },
  ];

  const SidebarContent = (
    <div className="flex h-full flex-col">
      {/* Brand */}
      <div className="flex items-center justify-between border-b border-slate-200/80 px-4 py-4 dark:border-slate-800/80">
        <Link
          to="/"
          onClick={() => setSidebarOpen(false)}
          className="flex items-center gap-2.5"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-violet-600 font-mono text-sm font-bold text-white shadow-glow">
            L
          </div>
          <div>
            <div className="text-sm font-bold text-slate-900 dark:text-white">
              منصة رياضيات 3
            </div>
            <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400" dir="ltr">
              MATH201 • KFS FCI
            </div>
          </div>
        </Link>

        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200/60 lg:hidden dark:hover:bg-ink-800"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Curriculum Progress */}
      <div className="border-b border-slate-200/80 px-4 py-3.5 dark:border-slate-800/80">
        <div className="mb-1.5 flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-700 dark:text-slate-300">حالة بناء الموقع</span>
          <span className="font-mono font-bold text-sky-600 dark:text-sky-400">
            {stats.complete}/{stats.total} ({stats.percent}%)
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-ink-800">
          <div
            className="h-full rounded-full bg-gradient-to-l from-sky-500 to-emerald-500 transition-all duration-500"
            style={{ width: `${stats.percent}%` }}
          />
        </div>
        <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
          <span className="text-emerald-600 dark:text-emerald-400">متاح: {stats.complete}</span>
          <span className="text-rose-600 dark:text-rose-400">ناقص (بالطلب): {stats.missing}</span>
        </div>
      </div>

      {/* Primary Navigation */}
      <div className="border-b border-slate-200/80 px-3 py-3 dark:border-slate-800/80">
        <div className="space-y-0.5">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                  active
                    ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
                    : 'text-slate-600 hover:bg-slate-200/60 dark:text-slate-300 dark:hover:bg-ink-800/80'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Lesson Filters */}
      <div className="px-3 pt-3 pb-1">
        <div className="mb-1.5 px-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
          الدروس (المتاح vs. الناقص)
        </div>
        <div className="flex flex-wrap gap-1">
          {([
            ['all', 'الكل'],
            ['complete', 'المتاح'],
            ['missing', 'الناقص'],
            ['core', 'أساسي'],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium transition ${
                filter === key
                  ? 'bg-sky-500 text-white'
                  : 'bg-slate-200/70 text-slate-600 hover:bg-slate-300/70 dark:bg-ink-800 dark:text-slate-300'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Scrollable Units & Lessons */}
      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-4">
        {UNITS.map((unit) => {
          const items = filteredLessons.filter((l) => l.unitId === unit.id);
          if (items.length === 0) return null;
          return (
            <div key={unit.id}>
              <div className="mb-1 flex items-center justify-between px-2 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                <span>{unit.titleAr}</span>
                <span className="font-mono text-[10px] opacity-70">{items.length}</span>
              </div>
              <div className="space-y-0.5">
                {items.map((lesson) => {
                  const active = location.pathname === lesson.route;
                  const isMissing = lesson.status === 'missing';
                  const isDoneByUser = completedLessons.includes(lesson.id);
                  return (
                    <Link
                      key={lesson.id}
                      to={lesson.route}
                      onClick={() => setSidebarOpen(false)}
                      className={`group flex items-start gap-2 rounded-xl px-2.5 py-2 text-xs transition ${
                        active
                          ? 'bg-sky-500/15 text-sky-700 ring-1 ring-inset ring-sky-500/30 dark:text-sky-300'
                          : isMissing
                            ? 'text-slate-500 hover:bg-rose-500/5 dark:text-slate-400 dark:hover:bg-rose-500/10'
                            : 'text-slate-700 hover:bg-slate-200/60 dark:text-slate-200 dark:hover:bg-ink-800/80'
                      }`}
                    >
                      <span className="mt-0.5 shrink-0">
                        {isMissing ? (
                          <Clock className="h-3.5 w-3.5 text-rose-400" />
                        ) : isDoneByUser ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                        ) : (
                          <BookOpen className="h-3.5 w-3.5 text-sky-500" />
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-semibold">{lesson.titleAr}</div>
                        <div className="mt-0.5 flex items-center gap-1.5 text-[10px] opacity-80">
                          <span>{lesson.lectureRef}</span>
                          <span>•</span>
                          <span className={lesson.priority === 'core' ? 'text-amber-600 dark:text-amber-300' : ''}>
                            {lesson.priority === 'core' ? 'أساسي' : 'فرعي'}
                          </span>
                          <span>•</span>
                          <span className={isMissing ? 'text-rose-500' : 'text-emerald-600 dark:text-emerald-400'}>
                            {isMissing ? 'ناقص' : 'متاح'}
                          </span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer note */}
      <div className="border-t border-slate-200/80 p-3 text-[11px] leading-5 text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
        الموقع يُبنى درساً بدرس بالطلب — اطلب أي درس <span className="text-rose-500 font-semibold">ناقص</span> لإضافته فوراً!
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen">
      {/* Desktop Sidebar */}
      <aside className="no-print sticky top-0 hidden h-screen w-72 shrink-0 border-l border-slate-200/80 bg-white/90 backdrop-blur-md lg:block dark:border-slate-800/80 dark:bg-ink-900/90">
        {SidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="no-print fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 h-full w-72 max-w-[85vw] border-l border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-ink-900">
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="no-print sticky top-0 z-30 flex items-center justify-between border-b border-slate-200/70 bg-white/80 px-4 py-3 backdrop-blur-md lg:px-8 dark:border-slate-800/70 dark:bg-ink-950/80">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-slate-200 p-2 text-slate-600 lg:hidden dark:border-slate-800 dark:text-slate-300"
              aria-label="فتح القائمة"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="text-xs font-medium text-slate-600 dark:text-slate-300">
              كلية الحاسبات والمعلومات — جامعة كفر الشيخ
              <span className="mx-2 hidden text-slate-400 sm:inline">•</span>
              <span className="hidden text-sky-600 dark:text-sky-400 sm:inline">
                المنهج مكتمل 100% — لابلاس + فورييه + Z
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleDark}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/70 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-sky-400 dark:border-slate-800 dark:bg-ink-900 dark:text-slate-200"
          >
            {dark ? <Sun className="h-3.5 w-3.5 text-amber-400" /> : <Moon className="h-3.5 w-3.5 text-indigo-500" />}
            <span className="hidden sm:inline">{dark ? 'وضع فاتح' : 'وضع داكن'}</span>
          </button>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
