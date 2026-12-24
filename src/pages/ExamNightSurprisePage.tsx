import { useEffect, useRef, useState } from 'react';
import { Award, CheckCircle2, PartyPopper, RotateCw, Shuffle, Sparkles, Trophy } from 'lucide-react';
import { MathTex } from '../components/Math';

interface Flashcard {
  id: string;
  unit: string;
  front: string;
  backTex: string;
  tipAr: string;
}

const FLASHCARDS: Flashcard[] = [
  { id: 'f1', unit: 'لابلاس', front: 'ما تحويل لابلاس للدالة tⁿ؟', backTex: '\\dfrac{n!}{s^{n+1}}', tipAr: 'مضروب n فوق، وأس n+1 تحت!' },
  { id: 'f2', unit: 'لابلاس', front: 'ما الفرق بين sin(at) و sinh(at)؟', backTex: '\\sin: \\dfrac{a}{s^2+a^2} \\quad|\\quad \\sinh: \\dfrac{a}{s^2-a^2}', tipAr: 'المثلثية (+)، الزائدية (-)' },
  { id: 'f3', unit: 'لابلاس', front: 'ما نظرية الإزاحة الأولى؟', backTex: '\\mathcal{L}\\{e^{at}f(t)\\} = F(s-a)', tipAr: 'استبدل كل s بـ (s - a)' },
  { id: 'f4', unit: 'لابلاس', front: 'ما قاعدة الضرب في tⁿ؟', backTex: '\\mathcal{L}\\{t^n f(t)\\} = (-1)^n F^{(n)}(s)', tipAr: 't سالب مشتقة أولى، t² موجب مشتقة ثانية' },
  { id: 'f5', unit: 'لابلاس', front: 'ما ناتج L{t cosh(3t)} (3/6 MCQ)؟', backTex: '\\dfrac{s^2 + 9}{(s^2 - 9)^2}', tipAr: 'الاختصار: (s² + a²)/(s² - a²)²' },
  { id: 'f6', unit: 'لابلاس', front: 'ما ناتج L{t² sinh(2t)} (2/6 MCQ)؟', backTex: '\\dfrac{12s^2 + 16}{(s^2 - 4)^3}', tipAr: 'موجب في البسط لأنها زائدية' },
  { id: 'f7', unit: 'فورييه', front: 'ما معاملات فورييه الثلاثة؟', backTex: 'a_0=\\frac{1}{2\\pi}\\int f,\\; a_n=\\frac{1}{\\pi}\\int f\\cos nx,\\; b_n=\\frac{1}{\\pi}\\int f\\sin nx', tipAr: 'فردية ⇒ a₀=aₙ=0 • زوجية ⇒ bₙ=0' },
  { id: 'f8', unit: 'فورييه', front: 'ما Cosine Series للدالة x على [0, π] (3/6)؟', backTex: '\\dfrac{\\pi}{2} - \\dfrac{4}{\\pi}\\left(\\cos x + \\dfrac{\\cos 3x}{9} + \\dfrac{\\cos 5x}{25} + \\cdots\\right)', tipAr: 'انتبه: سالب والمقام n² وليس n!' },
  { id: 'f9', unit: 'فورييه', front: 'ما نظرية المشتقة لتحويل فورييه (5/6!)؟', backTex: '\\mathcal{F}_x[f^{(n)}(x)](k) = (2\\pi ik)^n \\mathcal{F}_x[f(x)](k)', tipAr: 'السؤال رقم #1 في الامتحانات!' },
  { id: 'f10', unit: 'فورييه', front: 'ما قانون العزوم Uₙ؟', backTex: 'U_n = \\dfrac{F^{(n)}(0)}{(-2\\pi i)^n}', tipAr: 'انتبه للإشارة السالبة في المقام!' },
  { id: 'f11', unit: 'تحويل Z', front: 'ما تحويل Z لدالة الوحدة u(n)؟', backTex: '\\dfrac{1}{1 - z^{-1}} = \\dfrac{z}{z - 1}, \\; |z| > 1', tipAr: 'متسلسلة هندسية بأساس z⁻¹' },
  { id: 'f12', unit: 'تحويل Z', front: 'ما تحويل Z للمتتابعة aⁿ cos(nπ/2)؟', backTex: '\\dfrac{1}{1 + a^2 z^{-2}} = \\dfrac{z^2}{z^2 + a^2}, \\; |z| > |a|', tipAr: 'في MATLAB: simplify(ztrans(Xn, n, z))' },
];

interface QuizQ {
  id: string;
  qAr: string;
  tex: string;
  choices: string[];
  correct: number;
  whyAr: string;
}

const QUIZ_POOL: QuizQ[] = [
  {
    id: 'q1',
    qAr: 'اختر الإجابة الصحيحة لتحويل لابلاس التالي:',
    tex: '\\mathcal{L}\\{t\\cosh(3t)\\}',
    choices: ['\\dfrac{s^2+9}{(s^2-9)^2}', '\\dfrac{s^2-9}{(s^2-9)^2}', '\\dfrac{6s}{(s^2-9)^2}', '\\dfrac{s^2+9}{(s^2+9)^2}'],
    correct: 0,
    whyAr: 'الاختصار السريع: L{t cosh(at)} = (s² + a²)/(s² - a²)² مع a = 3.',
  },
  {
    id: 'q2',
    qAr: 'ما ناتج نظرية المشتقة في تحويل فورييه (5/6 امتحانات)؟',
    tex: '\\mathcal{F}_x[f^{(n)}(x)](k) = \\;?',
    choices: ['(2\\pi ik)^n F(k)', '(-2\\pi ik)^n F(k)', '(ik)^n F(k)', '\\dfrac{F(k)}{(2\\pi ik)^n}'],
    correct: 0,
    whyAr: 'معامل المشتقة في تحويل فورييه بالموجب: (+2πik)ⁿ.',
  },
  {
    id: 'q3',
    qAr: 'ما الإجابة الصحيحة لتحويل لابلاس التالي؟',
    tex: '\\mathcal{L}\\{t^2\\sinh(2t)\\}',
    choices: ['\\dfrac{12s^2-16}{(s^2+4)^3}', '\\dfrac{12s^2+16}{(s^2-4)^3}', '\\dfrac{12s^2-16}{(s^2-4)^3}', '\\dfrac{6s^2+8}{(s^2-4)^2}'],
    correct: 1,
    whyAr: 'مشتقة ثانية لـ 2(s²-4)⁻¹ تعطي (12s² + 16)/(s² - 4)³.',
  },
  {
    id: 'q4',
    qAr: 'ما تحويل Z للمتتابعة aⁿ cos(nπ/2)؟',
    tex: '\\mathcal{Z}\\{a^n\\cos(n\\pi/2)\\}',
    choices: ['\\dfrac{z}{z^2+a^2}', '\\dfrac{z^2}{z^2-a^2}', '\\dfrac{z^2}{z^2+a^2}', '\\dfrac{az}{z^2+a^2}'],
    correct: 2,
    whyAr: 'الحدود الزوجية فقط تبقى وتعطي 1/(1 + a²z⁻²) = z²/(z² + a²).',
  },
  {
    id: 'q5',
    qAr: 'عند فحص Cosine Series للدالة f(x) = x على [0, π]، أي معامل يكون صفراً دائماً؟',
    tex: 'f(x) = x, \\; x \\in [0, \\pi]',
    choices: ['a_0', 'a_{2k}', 'a_{2k+1}', 'a_n = 0 \\text{ دائماً}'],
    correct: 1,
    whyAr: 'bₙ = 0، و aₙ = 2((-1)ⁿ - 1)/(πn²) فتكون صفراً لكل n زوجي!',
  },
  {
    id: 'q6',
    qAr: 'ما قيمة f(0) للسؤال الذهبي 25 / s³(s² + 4s + 5) للتحقق من حلك؟',
    tex: 'F(s) = \\dfrac{25}{s^3(s^2+4s+5)} \\implies f(0) = \\;?',
    choices: ['0', '5', '\\dfrac{11}{5}', '-4'],
    correct: 0,
    whyAr: 'لأن F(s) ~ 25/s⁵ عند s → ∞، يجب أن يبدأ الحل من f(0) = 0 تماماً!',
  },
];

const CHECKLIST = [
  'أستطيع كتابة جدول لابلاس الـ 10 من ذاكرتي (والتحويل العكسي)',
  'أتقن قاعدتي الإزاحة (s ← s-a) والضرب في tⁿ ((-1)ⁿ F⁽ⁿ⁾)',
  'أستطيع حل السؤال الذهبي 25 / s³(s²+4s+5) والتحقق من f(0) = 0',
  'أحفظ قوانين a₀, aₙ, bₙ ومتى تتلاشى للدوال الزوجية/الفردية',
  'أحفظ sin(nπ) = 0 و cos(nπ) = (-1)ⁿ',
  'أستطيع كتابة برهان المشتقة (5/6) وبرهان العزوم Uₙ غيباً',
  'أعرف تحويل Z للمتتابعة الأسية و aⁿ cos(nπ/2) وأمر ztrans في MATLAB',
];

function ConfettiCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = (canvas.width = canvas.offsetWidth || window.innerWidth);
    const h = (canvas.height = 240);
    const colors = ['#38bdf8', '#10b981', '#f59e0b', '#a78bfa', '#f43f5e', '#fef08a'];
    const particles = Array.from({ length: 75 }, () => ({
      x: Math.random() * w,
      y: Math.random() * -120,
      r: 3 + Math.random() * 5,
      vx: (Math.random() - 0.5) * 2.4,
      vy: 2 + Math.random() * 3.2,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.16,
      col: colors[Math.floor(Math.random() * colors.length)],
    }));

    let rafId = 0;
    let frame = 0;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.col;
        ctx.globalAlpha = Math.max(0, 1 - frame / 220);
        ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r);
        ctx.restore();
      });
      frame++;
      if (frame < 230) rafId = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(rafId);
  }, []);

  return <canvas ref={ref} className="pointer-events-none absolute inset-x-0 top-0 h-[240px] w-full" />;
}

export function ExamNightSurprisePage() {
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [checked, setChecked] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('math3-lastnight-checklist');
      return saved ? (JSON.parse(saved) as number[]) : [];
    } catch {
      return [];
    }
  });

  const toggleCheck = (idx: number) => {
    setChecked((prev) => {
      const next = prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx];
      try {
        localStorage.setItem('math3-lastnight-checklist', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const card = FLASHCARDS[cardIdx];
  const score = QUIZ_POOL.filter((q) => answers[q.id] === q.correct).length;
  const answeredAll = Object.keys(answers).length === QUIZ_POOL.length;

  return (
    <div className="space-y-8">
      {/* Celebratory Hero with Confetti */}
      <section className="glass-card relative overflow-hidden border-amber-500/40 p-6 sm:p-8 text-center">
        <ConfettiCanvas />
        <div className="relative space-y-3">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-amber-500/20 px-4 py-1.5 text-xs font-bold text-amber-700 dark:text-amber-300">
            <PartyPopper className="h-4 w-4" />
            مفاجأة إتمام المنهج 100%!
          </div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-4xl dark:text-white">
            وضع ليلة الامتحان — المراجعة الخاطفة
          </h1>
          <p className="mx-auto max-w-2xl text-sm leading-8 text-slate-600 dark:text-slate-300">
            ألف مبروك! اكتمل الموقع الآن بنسبة <strong>100% (11/11 درساً + 32 سؤال امتحان محلول!)</strong>. صمّمنا لك هذه الغرفة السرية لتراجع كل القوانين ببطاقات مقلوبة ثلاثية الأبعاد، وتختبر نفسك سريعاً قبل دخول القاعة.
          </p>
          <div className="flex flex-wrap justify-center gap-2 pt-2 text-xs font-semibold">
            <span className="badge-complete">✅ لابلاس (18/18)</span>
            <span className="badge-complete">✅ فورييه (10/10)</span>
            <span className="badge-complete">✅ تحويل Z (4/4)</span>
          </div>
        </div>
      </section>

      {/* 3D Flip Flashcards */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
            <Sparkles className="h-5 w-5 text-amber-500" />
            بطاقات الحفظ التفاعلية ({cardIdx + 1} / {FLASHCARDS.length})
          </h2>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setCardIdx((i) => (i - 1 + FLASHCARDS.length) % FLASHCARDS.length);
              }}
              className="rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-semibold dark:border-slate-700"
            >
              السابقة
            </button>
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setCardIdx(Math.floor(Math.random() * FLASHCARDS.length));
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-semibold dark:border-slate-700"
            >
              <Shuffle className="h-3.5 w-3.5" />
              عشوائي
            </button>
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setCardIdx((i) => (i + 1) % FLASHCARDS.length);
              }}
              className="rounded-xl bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-white"
            >
              التالية
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className="group relative h-56 w-full [perspective:1000px] text-center"
        >
          <div
            className={`relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d] ${
              flipped ? '[transform:rotateY(180deg)]' : ''
            }`}
          >
            {/* Front */}
            <div className="glass-card absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 [backface-visibility:hidden] ring-1 ring-sky-500/25">
              <span className="rounded-full bg-sky-500/15 px-3 py-0.5 text-xs font-semibold text-sky-600 dark:text-sky-300">
                {card.unit}
              </span>
              <p className="text-lg font-bold text-slate-900 sm:text-2xl dark:text-white">
                {card.front}
              </p>
              <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                <RotateCw className="h-3.5 w-3.5" />
                اضغط لقلب البطاقة وكشف القانون
              </span>
            </div>

            {/* Back */}
            <div className="glass-card absolute inset-0 flex flex-col items-center justify-center gap-3 border-emerald-500/40 bg-emerald-500/10 p-6 [backface-visibility:hidden] [transform:rotateY(180deg)]">
              <MathTex tex={card.backTex} display className="my-0 bg-white/80 dark:bg-ink-950/80" />
              <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                💡 {card.tipAr}
              </p>
            </div>
          </div>
        </button>
      </section>

      {/* Quick Mock Exam Quiz */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
            <Trophy className="h-5 w-5 text-amber-500" />
            اختبار سريع من أسئلة الامتحانات السابقة
          </h2>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-amber-500/15 px-3 py-1 font-mono text-xs font-bold text-amber-700 dark:text-amber-300">
              الدرجة: {score} / {QUIZ_POOL.length}
            </span>
            {Object.keys(answers).length > 0 && (
              <button
                type="button"
                onClick={() => setAnswers({})}
                className="text-xs font-semibold text-sky-500 hover:underline"
              >
                إعادة المحاولة
              </button>
            )}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {QUIZ_POOL.map((q, qIdx) => {
            const picked = answers[q.id];
            return (
              <div key={q.id} className="glass-card p-4 space-y-3">
                <div className="text-xs font-semibold text-slate-500">سؤال {qIdx + 1}</div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{q.qAr}</p>
                <MathTex tex={q.tex} display className="my-1" />
                <div className="grid grid-cols-2 gap-2">
                  {q.choices.map((ch, cIdx) => {
                    let cls = 'border-slate-200 bg-white/70 hover:border-sky-400 dark:border-slate-700 dark:bg-ink-850';
                    if (picked !== undefined) {
                      if (cIdx === q.correct) cls = 'border-emerald-500 bg-emerald-500/15';
                      else if (cIdx === picked) cls = 'border-rose-500 bg-rose-500/15';
                    }
                    return (
                      <button
                        key={cIdx}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: cIdx }))}
                        className={`rounded-xl border p-2 text-center transition ${cls}`}
                      >
                        <MathTex tex={ch} className="text-xs" />
                      </button>
                    );
                  })}
                </div>
                {picked !== undefined && (
                  <p className={`text-[11px] leading-5 ${picked === q.correct ? 'text-emerald-600 dark:text-emerald-300' : 'text-rose-600 dark:text-rose-300'}`}>
                    {picked === q.correct ? 'إجابة صحيحة! ' : 'راجع القاعدة: '}
                    {q.whyAr}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {answeredAll && (
          <div className="glass-card flex items-center justify-center gap-3 border-emerald-500/40 bg-emerald-500/10 p-5 text-center">
            <Award className="h-7 w-7 text-amber-500" />
            <div className="text-sm font-bold text-slate-900 dark:text-white">
              {score === QUIZ_POOL.length
                ? 'علامة كاملة 6/6! أنت جاهز تماماً للامتياز 🏆'
                : score >= 4
                  ? `أداء رائع (${score}/6)! راجع البطاقات أعلاه وستصل للعلامة الكاملة 💪`
                  : `بداية طيبة (${score}/6) — راجع الدروس ثم أعد المحاولة!`}
            </div>
          </div>
        )}
      </section>

      {/* Last-Night Checklist */}
      <section className="glass-card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            قائمة مراجعة ليلة الامتحان (تُحفظ تلقائياً)
          </h2>
          <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
            {checked.length} / {CHECKLIST.length}
          </span>
        </div>
        <div className="space-y-2">
          {CHECKLIST.map((item, idx) => {
            const done = checked.includes(idx);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => toggleCheck(idx)}
                className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-right text-sm transition ${
                  done
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200'
                    : 'border-slate-200 bg-white/70 text-slate-700 hover:border-sky-400 dark:border-slate-800 dark:bg-ink-850 dark:text-slate-200'
                }`}
              >
                <CheckCircle2 className={`h-4 w-4 shrink-0 ${done ? 'text-emerald-500' : 'text-slate-400'}`} />
                <span className={done ? 'line-through opacity-80' : ''}>{item}</span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
