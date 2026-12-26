import { useEffect, useState } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { LessonPage } from './pages/LessonPage';
import { LaplaceLabPage } from './pages/LaplaceLabPage';
import { ExamBankPage } from './pages/ExamBankPage';
import { FormulaSheetPage } from './pages/FormulaSheetPage';
import { ExamNightSurprisePage } from './pages/ExamNightSurprisePage';
import { NotebookGuidePage } from './pages/NotebookGuidePage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function loadList(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function App() {
  const [dark, setDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('math3-theme');
      return saved ? saved === 'dark' : true;
    } catch {
      return true;
    }
  });

  const [completedLessons, setCompletedLessons] = useState<string[]>(() =>
    loadList('math3-completed-lessons'),
  );
  const [completedSections, setCompletedSections] = useState<string[]>(() =>
    loadList('math3-completed-sections'),
  );
  const [masteredIds, setMasteredIds] = useState<string[]>(() =>
    loadList('math3-mastered-problems'),
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem('math3-theme', dark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [dark]);

  const toggleLessonComplete = (id: string) => {
    setCompletedLessons((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem('math3-completed-lessons', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const toggleSectionComplete = (key: string) => {
    setCompletedSections((prev) => {
      const next = prev.includes(key) ? prev.filter((x) => x !== key) : [...prev, key];
      try {
        localStorage.setItem('math3-completed-sections', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const toggleMastered = (id: string) => {
    setMasteredIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem('math3-mastered-problems', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  return (
    <HashRouter>
      <ScrollToTop />
      <Layout
        dark={dark}
        onToggleDark={() => setDark((d) => !d)}
        completedLessons={completedLessons}
      >
        <Routes>
          <Route
            path="/"
            element={<HomePage completedLessons={completedLessons} masteredIds={masteredIds} />}
          />
          <Route
            path="/lesson/:lessonId"
            element={
              <LessonPage
                completedLessons={completedLessons}
                onToggleLessonComplete={toggleLessonComplete}
                completedSections={completedSections}
                onToggleSectionComplete={toggleSectionComplete}
                masteredIds={masteredIds}
                onToggleMastered={toggleMastered}
              />
            }
          />
          <Route path="/laplace-lab" element={<LaplaceLabPage />} />
          <Route
            path="/exam-bank"
            element={<ExamBankPage masteredIds={masteredIds} onToggleMastered={toggleMastered} />}
          />
          <Route path="/formula-sheet" element={<FormulaSheetPage />} />
          <Route path="/surprise" element={<ExamNightSurprisePage />} />
          <Route path="/notebook-guide" element={<NotebookGuidePage />} />
          <Route
            path="*"
            element={<HomePage completedLessons={completedLessons} masteredIds={masteredIds} />}
          />
        </Routes>
      </Layout>
    </HashRouter>
  );
}

export default App;
