import type { FormulaItem, GlossaryItem, MissingExamItem } from '../types/curriculum';

export const LAPLACE_TEN_RULES: FormulaItem[] = [
  { id: 'r1', fOfT: '1', fOfS: '\\dfrac{1}{s}', hintAr: 'أي ثابت c يعطي c/s', roc: 's > 0', core: true },
  { id: 'r2', fOfT: 'e^{at}', fOfS: '\\dfrac{1}{s - a}', hintAr: 's ناقص العدد في الأس (انتبه للإشارة!)', roc: 's > a', core: true },
  { id: 'r3', fOfT: 't^n \\; (n \\in \\mathbb{Z}^+)', fOfS: '\\dfrac{n!}{s^{n+1}}', hintAr: 'مضروب n في البسط، والأس تحت n+1', roc: 's > 0', core: true },
  { id: 'r4', fOfT: '\\sin(at)', fOfS: '\\dfrac{a}{s^2 + a^2}', hintAr: 'جيب: الرقم a في البسط وإشارة + بالمقام', roc: 's > 0', core: true },
  { id: 'r5', fOfT: '\\cos(at)', fOfS: '\\dfrac{s}{s^2 + a^2}', hintAr: 'جيب تمام: المتغير s في البسط وإشارة + بالمقام', roc: 's > 0', core: true },
  { id: 'r6', fOfT: '\\sinh(at)', fOfS: '\\dfrac{a}{s^2 - a^2}', hintAr: 'مثل sin لكن إشارة - في المقام', roc: 's > |a|' },
  { id: 'r7', fOfT: '\\cosh(at)', fOfS: '\\dfrac{s}{s^2 - a^2}', hintAr: 'مثل cos لكن إشارة - في المقام', roc: 's > |a|' },
  { id: 'r8', fOfT: 'e^{at} t^n', fOfS: '\\dfrac{n!}{(s - a)^{n+1}}', hintAr: 'قاعدة 3 مع استبدال s ← s - a', roc: 's > a' },
  { id: 'r9', fOfT: 'e^{at} \\cos(bt)', fOfS: '\\dfrac{s - a}{(s - a)^2 + b^2}', hintAr: 'قاعدة 5 مع استبدال s ← s - a', roc: 's > a' },
  { id: 'r10', fOfT: 'e^{at} \\sin(bt)', fOfS: '\\dfrac{b}{(s - a)^2 + b^2}', hintAr: 'قاعدة 4 مع استبدال s ← s - a', roc: 's > a' },
];

export const LAPLACE_PROPERTIES = [
  { nameAr: 'التعريف الأساسي', math: '\\mathcal{L}\\{f(t)\\} = F(s) = \\int_0^{\\infty} e^{-st} f(t)\\,dt' },
  { nameAr: 'الخطية (Linearity)', math: '\\mathcal{L}\\{c_1 f(t) + c_2 g(t)\\} = c_1 F(s) + c_2 G(s)' },
  { nameAr: 'نظرية الإزاحة الأولى', math: '\\mathcal{L}\\{e^{at} f(t)\\} = F(s - a)' },
  { nameAr: 'الإزاحة العكسية', math: '\\mathcal{L}^{-1}\\{F(s - a)\\} = e^{at} \\mathcal{L}^{-1}\\{F(s)\\}' },
  { nameAr: 'الضرب في t^n', math: '\\mathcal{L}\\{t^n f(t)\\} = (-1)^n \\dfrac{d^n}{ds^n} F(s)' },
  { nameAr: 'مضروب القوى العكسي', math: '\\mathcal{L}^{-1}\\left\\{\\dfrac{1}{s^{n+1}}\\right\\} = \\dfrac{t^n}{n!}' },
  { nameAr: 'اختصار t sin(at)', math: '\\mathcal{L}\\{t\\sin(at)\\} = \\dfrac{2as}{(s^2 + a^2)^2}' },
  { nameAr: 'اختصار t cos(at)', math: '\\mathcal{L}\\{t\\cos(at)\\} = \\dfrac{s^2 - a^2}{(s^2 + a^2)^2}' },
  { nameAr: 'اختصار t sinh(at)', math: '\\mathcal{L}\\{t\\sinh(at)\\} = \\dfrac{2as}{(s^2 - a^2)^2}' },
  { nameAr: 'اختصار t cosh(at)', math: '\\mathcal{L}\\{t\\cosh(at)\\} = \\dfrac{s^2 + a^2}{(s^2 - a^2)^2}' },
  { nameAr: 'إكمال المربع', math: 's^2 + bs + c = \\left(s + \\dfrac{b}{2}\\right)^2 + \\left(c - \\dfrac{b^2}{4}\\right)' },
];

export const GLOSSARY: GlossaryItem[] = [
  { en: 'Laplace transform', ar: 'تحويل لابلاس', unit: 'laplace' },
  { en: 'Inverse transform', ar: 'التحويل العكسي', unit: 'laplace' },
  { en: 'Linearity', ar: 'الخطية', unit: 'laplace' },
  { en: 'Shifting theorem', ar: 'نظرية الإزاحة', unit: 'laplace' },
  { en: 'Partial fractions', ar: 'الكسور الجزئية', unit: 'laplace' },
  { en: 'Completing the square', ar: 'إكمال المربع', unit: 'laplace' },
  { en: 'Repeated factor', ar: 'عامل مكرر', unit: 'laplace' },
  { en: 'Irreducible quadratic', ar: 'تربيعي لا يتحلل', unit: 'laplace' },
  { en: 'Region of Convergence (ROC)', ar: 'منطقة التقارب', unit: 'laplace' },
  { en: 'Pole', ar: 'قطب (جذر المقام)', unit: 'laplace' },
  { en: 'Improper integral', ar: 'تكامل معتل', unit: 'toolbox' },
  { en: 'Integration by parts', ar: 'التكامل بالتجزئة', unit: 'toolbox' },
  { en: 'Hyperbolic sine / cosine', ar: 'الجيب وجيب التمام الزائدي', unit: 'toolbox' },
  { en: 'Complex conjugate', ar: 'المرافق المركب', unit: 'toolbox' },
  { en: 'Factorial', ar: 'مضروب العدد', unit: 'toolbox' },
  { en: 'Numerator / Denominator', ar: 'البسط / المقام', unit: 'laplace' },
  { en: 'Fourier series', ar: 'متسلسلة فورييه', unit: 'fourier-series' },
  { en: 'Even / Odd function', ar: 'دالة زوجية / فردية', unit: 'fourier-series' },
  { en: 'Half-range series', ar: 'متسلسلة نصف المجال', unit: 'fourier-series' },
  { en: 'Fourier transform', ar: 'تحويل فورييه', unit: 'fourier-transform' },
  { en: 'Moment', ar: 'العزم', unit: 'fourier-transform' },
  { en: 'Sampling period', ar: 'فترة أخذ العينات', unit: 'z-transform' },
  { en: 'Z-transform', ar: 'تحويل زد', unit: 'z-transform' },
  { en: 'Unit step sequence', ar: 'متتابعة دالة الوحدة', unit: 'z-transform' },
  { en: 'Geometric series', ar: 'متسلسلة هندسية', unit: 'z-transform' },
];

export const EXAM_FREQUENCY_DATA = [
  { label: 'برهان نظرية المشتقة (فورييه)', count: 5, status: 'complete' as const },
  { label: 'لابلاس العكسي: 25 / s³(s²+4s+5)', count: 4, status: 'complete' as const },
  { label: 'لابلاس: e³ᵗ + cos(6t) - e³ᵗcos(6t)', count: 3, status: 'complete' as const },
  { label: 'متسلسلة جيب التمام لـ x', count: 3, status: 'complete' as const },
  { label: 'متسلسلة فورييه لدالة الخطوة', count: 3, status: 'complete' as const },
  { label: 'تحويل Z للمتتابعة الأسية', count: 3, status: 'missing' as const },
  { label: 'تحويل Z لـ aⁿ cos(nπ/2)', count: 3, status: 'missing' as const },
  { label: 'MCQ لابلاس: t cosh(3t)', count: 3, status: 'complete' as const },
  { label: 'لابلاس: tⁿ (مع البرهان)', count: 2, status: 'complete' as const },
  { label: 'MCQ لابلاس: t² sinh(2t)', count: 2, status: 'complete' as const },
];

export const FOURIER_FORMULAS = [
  { nameAr: 'متسلسلة فورييه على [-π, π]', math: 'f(x) \\approx a_0 + \\sum_{n=1}^{\\infty}(a_n\\cos nx + b_n\\sin nx)' },
  { nameAr: 'معاملات فورييه الثلاثة', math: 'a_0 = \\dfrac{1}{2\\pi}\\int_{-\\pi}^{\\pi} f\\,dx,\\quad a_n = \\dfrac{1}{\\pi}\\int_{-\\pi}^{\\pi} f\\cos nx\\,dx,\\quad b_n = \\dfrac{1}{\\pi}\\int_{-\\pi}^{\\pi} f\\sin nx\\,dx' },
  { nameAr: 'معاملات فورييه المركبة Cₙ', math: 'C_n = \\dfrac{1}{T}\\int_{-T/2}^{T/2} p(t) e^{-j2\\pi n f_s t}\\,dt' },
  { nameAr: 'نصف المجال: Cosine Series', math: 'a_0 = \\dfrac{1}{\\pi}\\int_0^{\\pi} f\\,dx,\\quad a_n = \\dfrac{2}{\\pi}\\int_0^{\\pi} f\\cos nx\\,dx,\\quad b_n = 0' },
  { nameAr: 'نصف المجال: Sine Series', math: 'b_n = \\dfrac{2}{\\pi}\\int_0^{\\pi} f\\sin nx\\,dx,\\quad a_0 = a_n = 0' },
  { nameAr: 'تحويل فورييه المركب وعكسه', math: '\\hat{f}(k) = \\int_{-\\infty}^{\\infty} f(x)e^{-2\\pi ikx}\\,dx,\\quad f(x) = \\int_{-\\infty}^{\\infty} \\hat{f}(k)e^{2\\pi ikx}\\,dk' },
  { nameAr: 'نظرية المشتقة (5/6 امتحانات!)', math: '\\mathcal{F}_x[f^{(n)}(x)](k) = (2\\pi i k)^n \\mathcal{F}_x[f(x)](k)' },
  { nameAr: 'نظرية العزوم Uₙ', math: 'U_n = \\int_{-\\infty}^{\\infty} x^n f(x)\\,dx = \\dfrac{F^{(n)}(0)}{(-2\\pi i)^n}' },
  { nameAr: 'تحويل cos(2πk₀x) و sin(2πk₀x)', math: '\\mathcal{F}[\\cos 2\\pi k_0 x] = \\tfrac{1}{2}[\\delta(k-k_0)+\\delta(k+k_0)],\\quad \\mathcal{F}[\\sin 2\\pi k_0 x] = \\tfrac{1}{2i}[\\delta(k-k_0)-\\delta(k+k_0)]' },
];

export const MISSING_UNIT_EXAMS: MissingExamItem[] = [
  { id: 'z-a', unitId: 'z-transform', code: 'Q4(a)', titleAr: 'تحويل Z لمتتابعة الوحدة u(n)', math: 'x(nT) = u(n)', repeatCount: 1, source: '2019–20' },
  { id: 'z-b', unitId: 'z-transform', code: 'Q4(b–c)', titleAr: 'تحويل Z للمتتابعة الأسية e⁻ᵃⁿᵀ و e⁻²ᵃⁿᵀ', math: 'X(nT) = e^{-anT} = K^n', repeatCount: 3, source: '2016–17, 2021–22, 2022–23' },
  { id: 'z-d', unitId: 'z-transform', code: 'Q4(d)', titleAr: 'تحويل Z باستخدام Symbolic Toolbox في MATLAB', math: 'X(nT) = a^n \\cos\\left(\\dfrac{n\\pi}{2}\\right)', repeatCount: 3, source: '2016–17, 2021–22, 2022–23' },
];
