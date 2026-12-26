export type NotebookUnit = 'laplace' | 'fourier' | 'z-transform';

export type TabularId = 'x-sin' | 'x-cos' | 'x2-cos' | 'ft-deriv';
export type VisualDiagramId =
  | 'laplace-rules-map'
  | 'completing-square-3step'
  | 'equating-coeffs-map'
  | 'fourier-decision-tree'
  | 'z-bridge'
  | 'z-odd-even-map';

export interface NotebookErrataItem {
  id: string;
  pageNum: number;
  refLabel: string;
  severity: 'critical' | 'minor';
  wrongTex: string;
  correctTex: string;
  whyAr: string;
}

export interface NotebookStep {
  titleAr: string;
  explainAr?: string;
  math?: string;
  badge?: string;
}

export interface NotebookEntry {
  id: string;
  code: string;
  titleAr: string;
  questionMath: string;
  memoryRuleAr: string;
  difficultyAr: 'سهل ومباشر' | 'متوسط' | 'مهم جداً بالامتحان' | 'برهان أساسي';
  steps: NotebookStep[];
  tabularId?: TabularId;
  visualDiagramId?: VisualDiagramId;
  errataWarningAr?: string;
  finalAnswerMath: string;
  quickCheckAr?: string;
}

export interface NotebookPageData {
  pageNum: number;
  unit: NotebookUnit;
  unitLabelAr: string;
  titleAr: string;
  subtitleEn: string;
  accent: 'sky' | 'violet' | 'emerald';
  memorizeBannerAr: string;
  pageDiagramId?: VisualDiagramId;
  entries: NotebookEntry[];
}

export const NOTEBOOK_ERRATA: NotebookErrataItem[] = [
  {
    id: 'err-p1-r9',
    pageNum: 1,
    refLabel: 'ص1 — القاعدة 9',
    severity: 'critical',
    wrongTex: '\\dfrac{b}{(s - a)^2 - b^2}',
    correctTex: '\\dfrac{b}{(s - a)^2 + b^2}',
    whyAr: 'دالة sin دائرية وليست زائدية (sinh)، لذا الإشارة في المقام دائماً (+) وليست (-)!',
  },
  {
    id: 'err-p1-ex3',
    pageNum: 1,
    refLabel: 'ص1 — Direct Q Ex 3',
    severity: 'critical',
    wrongTex: '-\\dfrac{s + 3}{(s + 3)^2 + 36}',
    correctTex: '-\\dfrac{s - 3}{(s - 3)^2 + 36}',
    whyAr: 'الأس في السؤال هو e⁺³ᵗ (موجب: a = +3)، فنستبدل كل s بالمقدار (s - 3) وليس (s + 3)!',
  },
  {
    id: 'err-p1-t2cosh',
    pageNum: 1,
    refLabel: 'ص1 — Mul by tⁿ Ex 2',
    severity: 'minor',
    wrongTex: 'F\'(s) = \\dfrac{-s^2 + 1}{(s^2 - 1)^2}',
    correctTex: 'F\'(s) = \\dfrac{-s^2 - 1}{(s^2 - 1)^2}',
    whyAr: 'خطأ كتابي في السطر الأوسط (+1 بدل -1)، لكن الناتج النهائي في الكشكول صحيح 100%: 2s(s²+3)/(s²-1)³.',
  },
  {
    id: 'err-p2-t-var',
    pageNum: 2,
    refLabel: 'ص2 — Ex 1 & Ex 2',
    severity: 'minor',
    wrongTex: '\\cos\\sqrt{11} - \\sin\\sqrt{11}',
    correctTex: '\\cos(\\sqrt{11}\\,t) - \\sin(\\sqrt{11}\\,t)',
    whyAr: 'لا تنسَ كتابة المتغير t داخل cos و sin في الجواب النهائي! وفي خطوة 2 من Ex 2 المقصود إعادة تشكيل "المقام" وليس البسط.',
  },
  {
    id: 'err-p3-b-sign',
    pageNum: 3,
    refLabel: 'ص3 — Ex 3 (السؤال الذهبي)',
    severity: 'critical',
    wrongTex: 'B = 4 \\implies +4t',
    correctTex: 'B = -4 \\implies -4t',
    whyAr: 'من معادلة s¹ لدينا 5B + 4(5) = 0 أي 5B = -20 إذن B = -4 (وليس +4)! وتحقّق: مع B = -4 تصبح A = 11/5 و E = -24/5 تماماً.',
  },
  {
    id: 'err-p4-p6-sigma',
    pageNum: 4,
    refLabel: 'ص4 Ex 3 وص6 Ex 3',
    severity: 'minor',
    wrongTex: 'f(x) = \\dfrac{2}{n}(-1)^{n+1}\\sin(nx)',
    correctTex: 'f(x) = \\sum_{n=1}^{\\infty}\\dfrac{2}{n}(-1)^{n+1}\\sin(nx)',
    whyAr: 'لا تنسَ رمز المجموع Σ! في ص4 يبدأ من n = 1 (وليس n = 0 في رأس القاعدة)، وفي ص6 (cos x) نفصل b₁ = 0 ويبدأ المجموع من n = 2.',
  },
  {
    id: 'err-p6-ex3-sign',
    pageNum: 6,
    refLabel: 'ص6 — Ex 3 (السطر 4)',
    severity: 'minor',
    wrongTex: '-\\dfrac{\\cos(n+1)\\pi}{n+1} - \\dfrac{\\cos 0}{n+1}',
    correctTex: '-\\dfrac{\\cos(n+1)\\pi}{n+1} + \\dfrac{\\cos 0}{n+1}',
    whyAr: 'لأننا نطرح الحد السفلي (- (-cos 0/(n+1)) = +1/(n+1)). لاحظ أن السطر الخامس في الكشكول صححها تلقائياً ووصل للجواب الصحيح!',
  },
  {
    id: 'err-p7-name',
    pageNum: 7,
    refLabel: 'ص7 — Part 3',
    severity: 'minor',
    wrongTex: '\\text{Fourier Series: } f\'(k)',
    correctTex: '\\text{Fourier Transform: } F(k) \\text{ أو } \\hat{f}(k)',
    whyAr: 'الجزء الثالث هو "تحويل فورييه" (Fourier Transform) وليس "متسلسلة فورييه"، وخطوة f\'\'(x) هي ضرب في (2πik) مرتين وليست جمعاً.',
  },
  {
    id: 'err-p9-z-sign',
    pageNum: 9,
    refLabel: 'ص9 — Ex 3 (السطر الأخير)',
    severity: 'critical',
    wrongTex: 'X(z) = \\dfrac{1}{1 - a^2 z^{-2}}',
    correctTex: 'X(z) = \\dfrac{1}{1 + a^2 z^{-2}} = \\dfrac{z^2}{z^2 + a^2}',
    whyAr: 'بعد تحليل فرق المربعين 1 - a⁴z⁻⁴ = (1 - a²z⁻²)(1 + a²z⁻²) واختصار (1 - a²z⁻²)، يتبقى في المقام إشارة (+) وليست (-)!',
  },
];

export const NOTEBOOK_PAGES: NotebookPageData[] = [
  // ==================== PAGE 1 ====================
  {
    pageNum: 1,
    unit: 'laplace',
    unitLabelAr: 'لابلاس — الجزء 1',
    titleAr: 'صفحة 1: قواعد تحويل لابلاس العشر، الأسئلة المباشرة، والضرب في tⁿ',
    subtitleEn: 'Laplace Transform • Rules 1–10 • Direct Q • Multiplication by tⁿ',
    accent: 'sky',
    memorizeBannerAr: 'مفتاح الصفحة: القواعد 1–7 هي الأساس، والضرب في eᵃᵗ يعني "شيل كل s وحط (s - a)"، والضرب في tⁿ يعني "اشتق n مرة واضرب في (-1)ⁿ".',
    pageDiagramId: 'laplace-rules-map',
    entries: [
      {
        id: 'nb-p1-ex1',
        code: 'ص1 • Direct Ex 1',
        titleAr: 'تحويل مجموع دوال مباشرة (أسية + مثلثية)',
        questionMath: 'f(t) = e^{3t} + \\cos(2t) + \\sin(3t)',
        memoryRuleAr: 'افصل كل حد لوحده: الأسية → 1/(s-الرقم) • cos → s فوق • sin → الرقم فوق!',
        difficultyAr: 'سهل ومباشر',
        steps: [
          { titleAr: 'الخطوة 1: وزّع التحويل بالخطية على كل حد', math: '\\mathcal{L}\\{e^{3t}\\} + \\mathcal{L}\\{\\cos 2t\\} + \\mathcal{L}\\{\\sin 3t\\}' },
          { titleAr: 'الخطوة 2: طبّق قواعد 2 و 4 و 5 مباشرةً', explainAr: 'في e³ᵗ قيمة a=3، في cos(2t) قيمة a=2 وa²=4، في sin(3t) قيمة a=3 وa²=9.', math: '\\dfrac{1}{s - 3} + \\dfrac{s}{s^2 + 4} + \\dfrac{3}{s^2 + 9}' },
        ],
        finalAnswerMath: 'F(s) = \\dfrac{1}{s - 3} + \\dfrac{s}{s^2 + 4} + \\dfrac{3}{s^2 + 9}',
        quickCheckAr: 'انتبه: هذا المثال فيه sin(3t) بدون 3 قبلها (عكس سؤال الامتحان 1(a)(iv) اللي فيه 3sin(3t) = 9/(s²+9)).',
      },
      {
        id: 'nb-p1-ex2',
        code: 'ص1 • Direct Ex 2',
        titleAr: 'الجمع بين الزائدية والمثلثية وتوحيد المقامات',
        questionMath: 'f(t) = 3\\sinh(3t) + 3\\sin(3t)',
        memoryRuleAr: 'نفس البسط (3×3=9)، لكن sinh مقامها سالب (-) و sin مقامها موجب (+)؛ ولما توحد المقامات الـ 9 بتطير مع الـ -9!',
        difficultyAr: 'سهل ومباشر',
        steps: [
          { titleAr: 'الخطوة 1: طلّع الثابت 3 برّه التحويل', math: '3\\cdot\\dfrac{3}{s^2 - 9} + 3\\cdot\\dfrac{3}{s^2 + 9} = \\dfrac{9}{s^2 - 9} + \\dfrac{9}{s^2 + 9}' },
          { titleAr: 'الخطوة 2: وحّد المقامات (ضرب المقص + فرق مربعين تحت)', math: '\\dfrac{9(s^2 + 9) + 9(s^2 - 9)}{(s^2 - 9)(s^2 + 9)} = \\dfrac{9s^2 + 81 + 9s^2 - 81}{s^4 - 81} = \\dfrac{18s^2}{s^4 - 81}' },
        ],
        finalAnswerMath: 'F(s) = \\dfrac{9}{s^2 - 9} + \\dfrac{9}{s^2 + 9} = \\dfrac{18s^2}{s^4 - 81}',
      },
      {
        id: 'nb-p1-ex3',
        code: 'ص1 • Direct Ex 3',
        titleAr: 'دمج الخطية مع نظرية الإزاحة الأولى (تكرر 3/6!)',
        questionMath: 'f(t) = e^{3t} + \\cos(6t) - e^{3t}\\cos(6t)',
        memoryRuleAr: 'إياك تضرب تحويل e³ᵗ في تحويل cos(6t)! هات تحويل cos(6t) الأول وبدّل كل s بـ (s - 3) لأن الأس موجب (+3).',
        difficultyAr: 'مهم جداً بالامتحان',
        errataWarningAr: 'تصحيح خطأ في الكشكول: كُتب الحد الأخير -(s+3)/((s+3)²+36)، والصحيح لأن الأس (+3t) هو -(s-3)/((s-3)²+36)!',
        steps: [
          { titleAr: 'الخطوة 1: حوّل كل حد منفصل', math: '\\mathcal{L}\\{e^{3t}\\} = \\dfrac{1}{s - 3}, \\qquad \\mathcal{L}\\{\\cos 6t\\} = \\dfrac{s}{s^2 + 36}' },
          { titleAr: 'الخطوة 2: الحد الثالث بنظرية الإزاحة (a = +3 → s ← s - 3)', math: '\\mathcal{L}\\{e^{3t}\\cos 6t\\} = \\left.\\dfrac{s}{s^2 + 36}\\right|_{s \\to s-3} = \\dfrac{s - 3}{(s - 3)^2 + 36}' },
          { titleAr: 'الخطوة 3: اجمع الثلاثة بنفس إشارات السؤال', math: '\\dfrac{1}{s - 3} + \\dfrac{s}{s^2 + 36} - \\dfrac{s - 3}{(s - 3)^2 + 36}' },
        ],
        finalAnswerMath: 'F(s) = \\dfrac{1}{s - 3} + \\dfrac{s}{s^2 + 36} - \\dfrac{s - 3}{(s - 3)^2 + 36}',
        quickCheckAr: 'قاعدة الإشارة: e⁺³ᵗ ← (s - 3) في المقام والبسط. e⁻³ᵗ ← (s + 3). دايماً عكس إشارة الأس!',
      },
      {
        id: 'nb-p1-mul1',
        code: 'ص1 • tⁿ Ex 1',
        titleAr: 'الضرب في t: تحويل t cosh(2t)',
        questionMath: 'f(t) = t\\cosh(2t)',
        memoryRuleAr: 't أُس 1 ← (-1)¹ × المشتقة الأولى لـ cosh(2t) (القانون الجاهز: (s² + a²)/(s² - a²)²).',
        difficultyAr: 'مهم جداً بالامتحان',
        steps: [
          { titleAr: 'الخطوة 1: شيل t وهات تحويل cosh(2t)', math: 'F(s) = \\dfrac{s}{s^2 - 4}' },
          { titleAr: 'الخطوة 2: اشتق بقاعدة القسمة: (مشتقة فوق×تحت - مشتقة تحت×فوق) / تحت²', math: 'F\'(s) = \\dfrac{1\\cdot(s^2 - 4) - (2s)\\cdot s}{(s^2 - 4)^2} = \\dfrac{s^2 - 4 - 2s^2}{(s^2 - 4)^2} = \\dfrac{-s^2 - 4}{(s^2 - 4)^2}' },
          { titleAr: 'الخطوة 3: اضرب في (-1)¹ = -1 (يعكس إشارة البسط)', math: '\\mathcal{L}\\{t\\cosh 2t\\} = -\\dfrac{-s^2 - 4}{(s^2 - 4)^2} = \\dfrac{s^2 + 4}{(s^2 - 4)^2}' },
        ],
        finalAnswerMath: 'F(s) = \\dfrac{s^2 + 4}{(s^2 - 4)^2}',
        quickCheckAr: 'اختصار ذهبي للحفظ السريع: L{t cosh(at)} = (s² + a²)/(s² - a²)² ✓',
      },
      {
        id: 'nb-p1-mul2',
        code: 'ص1 • tⁿ Ex 2',
        titleAr: 'الضرب في t²: تحويل t² cosh(t) (مع طريقة الاختصار!)',
        questionMath: 'f(t) = t^2\\cosh(t)',
        memoryRuleAr: 't² ← (-1)² = +1 يعني اشتق مرتين! أو اسرق الوقت بحيلة cosh(t) = ½(eᵗ + e⁻ᵗ)!',
        difficultyAr: 'مهم جداً بالامتحان',
        errataWarningAr: 'تصحيح خطأ كتابي في السطر الأوسط بالكشكول: كُتبت المشتقة الأولى (-s²+1)/(s²-1)²، والصحيح (-s²-1)/(s²-1)² (لكن الناتج النهائي في الكشكول صحيح!).',
        steps: [
          { titleAr: 'الطريقة 1 (طريقة الكشكول): المشتقة الأولى لـ s/(s²-1)', math: 'F\'(s) = \\dfrac{(s^2 - 1) - 2s^2}{(s^2 - 1)^2} = \\dfrac{-(s^2 + 1)}{(s^2 - 1)^2}' },
          { titleAr: 'المشتقة الثانية + أخذ (s²-1) عامل مشترك (حركة الكشكول الحمراء!)', explainAr: 'الاختصار بقوس (s²-1) من البسط والمقام يحوّل (s²-1)⁴ إلى (s²-1)³ فوراً!', math: 'F\'\'(s) = -\\dfrac{2s(s^2 - 1)^2 - 4s(s^2 - 1)(s^2 + 1)}{(s^2 - 1)^4} = -\\dfrac{2s(s^2 - 1) - 4s(s^2 + 1)}{(s^2 - 1)^3}' },
          { titleAr: 'فكّ الأقواس وجمّع الحدود المتشابهة', math: '= -\\dfrac{2s^3 - 2s - 4s^3 - 4s}{(s^2 - 1)^3} = -\\dfrac{-2s^3 - 6s}{(s^2 - 1)^3} = \\dfrac{2s(s^2 + 3)}{(s^2 - 1)^3}' },
          { titleAr: 'الطريقة 2 (الأسرع 10 مرات للمراجعة!): cosh(t) = ½(eᵗ + e⁻ᵗ)', math: '\\mathcal{L}\\left\\{\\tfrac{1}{2}t^2(e^t + e^{-t})\\right\\} = \\dfrac{1}{(s-1)^3} + \\dfrac{1}{(s+1)^3} = \\dfrac{(s+1)^3 + (s-1)^3}{(s^2-1)^3} = \\dfrac{2s(s^2+3)}{(s^2-1)^3}' },
        ],
        finalAnswerMath: 'F(s) = \\dfrac{2s(s^2 + 3)}{(s^2 - 1)^3}',
      },
    ],
  },

  // ==================== PAGE 2 ====================
  {
    pageNum: 2,
    unit: 'laplace',
    unitLabelAr: 'لابلاس — الجزء 2',
    titleAr: 'صفحة 2: لابلاس العكسي (الكسور الجزئية وإكمال المربع)',
    subtitleEn: 'Inverse Laplace • Partial Fractions • Completing the Square',
    accent: 'sky',
    memorizeBannerAr: 'قانون الكشكول: لو المقام متحلل لقوسين ← كسور جزئية! لو المقام تربيعي مش بيتحلل ← إكمال مربع (اقسم معامل s على 2، ربّعه، جذر الأول + إشارة التاني + جذر التالت)!',
    pageDiagramId: 'completing-square-3step',
    entries: [
      {
        id: 'nb-p2-ex1',
        code: 'ص2 • Inverse Ex 1',
        titleAr: 'الكسور الجزئية: قوس خطي × تربيعي لا يتحلل',
        questionMath: 'F(s) = \\dfrac{2 - 5s}{(s - 6)(s^2 + 11)}',
        memoryRuleAr: 'الخطي ياخد فوقه ثابت واحد (A) • التربيعي ياخد فوقه معادلة خطية (Bs + C)! واختار أسهل 3 قيم لـ s: 6 ثم 0 ثم 1.',
        difficultyAr: 'مهم جداً بالامتحان',
        errataWarningAr: 'تذكير من الكشكول: في السطر الأخير لا تنسَ كتابة المتغير t داخل cos(√11 t) و sin(√11 t)!',
        steps: [
          { titleAr: 'الخطوة 1: اكتب القالب واضرب الطرفين في (s-6)(s²+11)', math: '2 - 5s = A(s^2 + 11) + (Bs + C)(s - 6)' },
          { titleAr: 'الخطوة 2: عوض s = 6 (تطير القوس Bs+C!)', math: '2 - 30 = A(36 + 11) \\implies -28 = 47A \\implies A = -\\dfrac{28}{47}' },
          { titleAr: 'الخطوة 3: عوض s = 0 (تطير الـ B!)', math: '2 = 11\\left(-\\dfrac{28}{47}\\right) - 6C \\implies 6C = -\\dfrac{308 + 94}{47} = -\\dfrac{402}{47} \\implies C = -\\dfrac{67}{47}' },
          { titleAr: 'الخطوة 4: عوض s = 1 (أو قارن معامل s²: A + B = 0 أسرع!)', math: '-3 = 12A - 5(B + C) \\implies B = \\dfrac{28}{47}' },
          { titleAr: 'الخطوة 5: اقسم الكسر التربيعي وخُد العكسي (اضرب واقسم على √11 لـ sin)', math: '-\\dfrac{28}{47}\\cdot\\dfrac{1}{s-6} + \\dfrac{28}{47}\\cdot\\dfrac{s}{s^2+11} - \\dfrac{67}{47\\sqrt{11}}\\cdot\\dfrac{\\sqrt{11}}{s^2+11}' },
        ],
        finalAnswerMath: 'f(t) = -\\dfrac{28}{47}e^{6t} + \\dfrac{28}{47}\\cos(\\sqrt{11}\\,t) - \\dfrac{67}{47\\sqrt{11}}\\sin(\\sqrt{11}\\,t)',
        quickCheckAr: 'فحص في ثانيتين عند t = 0: -28/47 + 28/47 - 0 = 0 ✓ (مطابق لـ lim s·F(s) = 0).',
      },
      {
        id: 'nb-p2-ex2',
        code: 'ص2 • Inverse Ex 2',
        titleAr: 'إكمال المربع + الإزاحة العكسية (الطريقة المصرية من 3 خطوات!)',
        questionMath: 'F(s) = \\dfrac{1 - 3s}{s^2 + 8s + 21}',
        memoryRuleAr: 'اقسم 8÷2 = 4 ← ربّعه = 16 ← افصل الـ 21 لـ 16+5 ← (s+4)²+5 ← زوّد واطرح 12 في البسط عشان تصنع -3(s+4)!',
        difficultyAr: 'مهم جداً بالامتحان',
        steps: [
          { titleAr: 'الخطوة 1: إكمال المربع في المقام', explainAr: 'نصف الـ 8 هو 4، مربعه 16، يبقى 21 - 16 = 5.', math: 's^2 + 8s + 21 = (s^2 + 8s + 16) + 5 = (s + 4)^2 + 5' },
          { titleAr: 'الخطوة 2: حيلة الكشكول في البسط (+12 و -12)', math: '1 - 3s + 12 - 12 = (-3s - 12) + 13 = -3(s + 4) + 13' },
          { titleAr: 'الخطوة 3: طبّق الإزاحة العكسية (كل s+4 تتحول s وتضرب في e⁻⁴ᵗ!)', math: 'e^{-4t}\\mathcal{L}^{-1}\\left\\{\\dfrac{-3s + 13}{s^2 + 5}\\right\\} = e^{-4t}\\left(-3\\mathcal{L}^{-1}\\left\\{\\dfrac{s}{s^2+5}\\right\\} + \\dfrac{13}{\\sqrt{5}}\\mathcal{L}^{-1}\\left\\{\\dfrac{\\sqrt{5}}{s^2+5}\\right\\}\\right)' },
        ],
        finalAnswerMath: 'f(t) = -3e^{-4t}\\cos(\\sqrt{5}\\,t) + \\dfrac{13}{\\sqrt{5}}e^{-4t}\\sin(\\sqrt{5}\\,t)',
        quickCheckAr: 'فحص عند t = 0: f(0) = -3 + 0 = -3، ويطابق معامل أعلى قوة في البسط (-3s)/s² = -3/s ✓',
      },
    ],
  },

  // ==================== PAGE 3 ====================
  {
    pageNum: 3,
    unit: 'laplace',
    unitLabelAr: 'لابلاس — الجزء 3',
    titleAr: 'صفحة 3: السؤال الذهبي (تكرر 4 من 6 امتحانات!)',
    subtitleEn: 'Golden Exam Question • Repeated Factor s³ + Equating Coefficients',
    accent: 'sky',
    memorizeBannerAr: 'قانون حفظ السؤال الذهبي: s³ تاخد 3 كسور (A/s + B/s² + C/s³)، والتربيعي (Ds+E). ابدأ من الحد المطلق s⁰ ثم s¹ ثم s² ثم s⁴ ثم s³!',
    pageDiagramId: 'equating-coeffs-map',
    entries: [
      {
        id: 'nb-p3-ex3',
        code: 'ص3 • Golden Ex 3',
        titleAr: 'التحويل العكسي لـ 25 / s³(s² + 4s + 5) بطريقة مقارنة المعاملات',
        questionMath: 'F(s) = \\dfrac{25}{s^3(s^2 + 4s + 5)}',
        memoryRuleAr: 'احفظ سلسلة القيم: C = 5 ← B = -4 ← A = 11/5 ← D = -11/5 ← E = -24/5. وافتكر: B سالبة (-4)!',
        difficultyAr: 'مهم جداً بالامتحان',
        errataWarningAr: 'تصحيح خطأ حرج في الكشكول: في معادلة s¹ كتب الكشكول B = 4 (نسي علامة السالب!) وكتب +4t في الجواب. الصحيح: 5B + 20 = 0 ⟹ B = -4 والحد في الجواب -4t!',
        steps: [
          { titleAr: 'الخطوة 1: القالب وضرب الطرفين في المقام الكامل', math: '25 = As^2(s^2 + 4s + 5) + Bs(s^2 + 4s + 5) + C(s^2 + 4s + 5) + (Ds + E)s^3' },
          { titleAr: 'الخطوة 2: فكّ وجمّع قوى s (انظر المخطط الملون أعلاه!)', math: '25 = s^4(A+D) + s^3(4A+B+E) + s^2(5A+4B+C) + s(5B+4C) + 5C' },
          { titleAr: 'الخطوة 3: حل المعادلات الخمس بالترتيب من اليمين لليسار', math: '\\begin{aligned} s^0: &\\; 5C = 25 \\implies \\mathbf{C = 5} \\\\ s^1: &\\; 5B + 4(5) = 0 \\implies \\mathbf{B = -4} \\\\ s^2: &\\; 5A + 4(-4) + 5 = 0 \\implies \\mathbf{A = \\tfrac{11}{5}} \\\\ s^4: &\\; \\tfrac{11}{5} + D = 0 \\implies \\mathbf{D = -\\tfrac{11}{5}} \\\\ s^3: &\\; 4(\\tfrac{11}{5}) + (-4) + E = 0 \\implies \\mathbf{E = -\\tfrac{24}{5}} \\end{aligned}' },
          { titleAr: 'الخطوة 4: حيلة إخراج -1/5 في الكسر التربيعي (كما في الكشكول!)', math: '\\dfrac{-\\frac{11}{5}s - \\frac{24}{5}}{(s+2)^2+1} = -\\dfrac{1}{5}\\cdot\\dfrac{11(s+2-2) + 24}{(s+2)^2+1} = -\\dfrac{1}{5}\\left[\\dfrac{11(s+2)}{(s+2)^2+1} + \\dfrac{2}{(s+2)^2+1}\\right]' },
          { titleAr: 'الخطوة 5: خذ لابلاس العكسي لكل كسر (انتبه 5/s³ ← 5t²/2!)', math: 'f(t) = \\dfrac{11}{5} - 4t + \\dfrac{5}{2}t^2 - \\dfrac{11}{5}e^{-2t}\\cos t - \\dfrac{2}{5}e^{-2t}\\sin t' },
        ],
        finalAnswerMath: 'f(t) = \\dfrac{11}{5} - 4t + \\dfrac{5}{2}t^2 - \\dfrac{1}{5}e^{-2t}(11\\cos t + 2\\sin t)',
        quickCheckAr: 'فحص سحري عند t = 0: 11/5 - 0 + 0 - 11/5(1) - 0 = 0 ✓ (مطابق لسلوك 25/s⁵)!',
      },
    ],
  },

  // ==================== PAGE 4 ====================
  {
    pageNum: 4,
    unit: 'fourier',
    unitLabelAr: 'فورييه — الجزء 1',
    titleAr: 'صفحة 4: متسلسلة فورييه العادية (القوانين، Cₙ، و f(x) = x)',
    subtitleEn: 'Fourier Series (Part 1) • Normal Coefficients • Complex Cₙ • f(x)=x',
    accent: 'violet',
    memorizeBannerAr: 'قبل ما تكامل أي سؤال فورييه اسأل سؤالين: (1) الفترة [-π, π] ولا [0, π]؟ (2) الدالة فردية ولا زوجية؟ الجدول المائل (DI) يحل لك التكامل بالتجزئة في 10 ثوانٍ!',
    pageDiagramId: 'fourier-decision-tree',
    entries: [
      {
        id: 'nb-p4-ex1',
        code: 'ص4 • Ex 1',
        titleAr: 'قوانين معاملات متسلسلة فورييه العادية',
        questionMath: 'f(x) = a_0 + \\sum_{n=1}^{\\infty}\\left(a_n\\cos(nx) + b_n\\sin(nx)\\right)',
        memoryRuleAr: 'a₀ الوحيدة المقسومة على 2π (المتوسط)! أما aₙ و bₙ فالاثنان على π.',
        difficultyAr: 'سهل ومباشر',
        errataWarningAr: 'ملاحظة دقيقة: المجموع يبدأ من n = 1 (وليس n = 0 كما ورد في رأس الصفحة) لأن a₀ مكتوبة أصلاً خارج المجموع.',
        steps: [
          { titleAr: 'قانون الثابت a₀ (المتوسط على [-π, π])', math: 'a_0 = \\dfrac{1}{2\\pi}\\int_{-\\pi}^{\\pi} f(x)\\,dx' },
          { titleAr: 'قانون معامل cos وهو aₙ', math: 'a_n = \\dfrac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(x)\\cos(nx)\\,dx' },
          { titleAr: 'قانون معامل sin وهو bₙ', math: 'b_n = \\dfrac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(x)\\sin(nx)\\,dx' },
        ],
        finalAnswerMath: 'a_0 = \\tfrac{1}{2\\pi}\\int f,\\quad a_n = \\tfrac{1}{\\pi}\\int f\\cos nx,\\quad b_n = \\tfrac{1}{\\pi}\\int f\\sin nx',
      },
      {
        id: 'nb-p4-ex2',
        code: 'ص4 • Ex 2',
        titleAr: 'إثبات معاملات فورييه المركبة Cₙ (سؤال Q2b)',
        questionMath: 'p(t) = \\sum_{n=-\\infty}^{\\infty} C_n e^{jn2\\pi f_s t} \\implies C_n = \\dfrac{1}{T}\\int_{-T/2}^{T/2} p(t) e^{-jn2\\pi f_s t}\\,dt',
        memoryRuleAr: 'اضرب في الأس السالب العكسي e⁻ʲᵐ²πᶠˢᵗ وكامل على [-T/2, T/2] ← الأس يطير ويبقى تكامل 1 = T ← اقسم على T!',
        difficultyAr: 'برهان أساسي',
        steps: [
          { titleAr: 'الخطوة 1: اضرب الطرفين في e⁻ʲᵐ²πᶠˢᵗ وكامل على دورة واحدة', math: '\\int_{-T/2}^{T/2} p(t) e^{-jm2\\pi f_s t}\\,dt = \\sum_{n=-\\infty}^{\\infty} C_n \\int_{-T/2}^{T/2} e^{j(n-m)2\\pi t/T}\\,dt' },
          { titleAr: 'الخطوة 2: عند n ≠ m يساوي التكامل صفراً (تعامد)، وعند n = m يصبح الأس صفر (e⁰ = 1)!', math: '= C_m \\int_{-T/2}^{T/2} 1\\,dt = C_m \\left[t\\right]_{-T/2}^{T/2} = C_m\\left(\\dfrac{T}{2} - \\left(-\\dfrac{T}{2}\\right)\\right) = C_m T' },
          { titleAr: 'الخطوة 3: اقسم على T (وأعد تسمية m إلى n)', math: 'C_n = \\dfrac{1}{T}\\int_{-T/2}^{T/2} p(t) e^{-jn2\\pi f_s t}\\,dt' },
        ],
        finalAnswerMath: 'C_n = \\dfrac{1}{T}\\int_{-T/2}^{T/2} p(t) e^{-jn2\\pi f_s t}\\,dt',
      },
      {
        id: 'nb-p4-ex3',
        code: 'ص4 • Ex 3',
        titleAr: 'متسلسلة فورييه للدالة f(x) = x على [-π, π] (بالجدول المائل!)',
        questionMath: 'f(x) = x, \\qquad -\\pi \\le x \\le \\pi',
        memoryRuleAr: 'x فردية ← a₀ = aₙ = 0 فوراً! واحفظ الجدول المائل لـ x sin(nx): سهم موجب (-x cos/n)، سهم سالب (+sin/n²).',
        difficultyAr: 'مهم جداً بالامتحان',
        tabularId: 'x-sin',
        errataWarningAr: 'لا تنسَ كتابة رمز المجموع Σ (من n = 1 إلى ∞) في الجواب النهائي (الكشكول نسيه في آخر سطر!).',
        steps: [
          { titleAr: 'الخطوة 1: فحص التماثل (x دالة فردية على فترة متماثلة)', math: 'a_0 = 0, \\qquad a_n = 0' },
          { titleAr: 'الخطوة 2: طبّق الجدول المائل المرسوم بالأسفل على ∫ x sin(nx) dx', math: 'b_n = \\dfrac{1}{\\pi}\\left[-\\dfrac{x\\cos(nx)}{n} + \\dfrac{\\sin(nx)}{n^2}\\right]_{-\\pi}^{\\pi}' },
          { titleAr: 'الخطوة 3: sin(±nπ) = 0 و cos(-nπ) = cos(nπ) = (-1)ⁿ', math: 'b_n = \\dfrac{1}{\\pi n}\\left[-\\pi\\cos(n\\pi) - \\pi\\cos(-n\\pi)\\right] = -\\dfrac{2}{n}\\cos(n\\pi) = -\\dfrac{2}{n}(-1)^n = \\dfrac{2}{n}(-1)^{n+1}' },
        ],
        finalAnswerMath: 'f(x) \\approx \\sum_{n=1}^{\\infty}\\dfrac{2}{n}(-1)^{n+1}\\sin(nx) = 2\\left(\\sin x - \\dfrac{\\sin 2x}{2} + \\dfrac{\\sin 3x}{3} - \\cdots\\right)',
      },
    ],
  },

  // ==================== PAGE 5 ====================
  {
    pageNum: 5,
    unit: 'fourier',
    unitLabelAr: 'فورييه — الجزء 2',
    titleAr: 'صفحة 5: دالة الخطوة (3/6) + Cosine Series للدالة x (3/6)',
    subtitleEn: 'Step Function (0, π) • Half-Range Cosine Series of x on [0, π]',
    accent: 'violet',
    memorizeBannerAr: 'قانون الكشكول لنصف المجال: لما تشوف [0, π] اضرب برّه ×2 (ماعدا a₀ تتقسم على π بدل 2π)! و Cosine معناها bₙ = 0، و Sine معناها a₀ = aₙ = 0.',
    entries: [
      {
        id: 'nb-p5-ex4',
        code: 'ص5 • Ex 4',
        titleAr: 'متسلسلة فورييه لدالة الخطوة (تكررت 3/6 امتحانات!)',
        questionMath: 'f(x) = \\begin{cases} 0, & -\\pi \\le x < 0 \\\\ \\pi, & 0 \\le x \\le \\pi \\end{cases}',
        memoryRuleAr: 'الجزء السالب [-π, 0) قيمته 0 ← اشطبه في كل المعاملات! والـ π هتختصر مع الـ π في المقام!',
        difficultyAr: 'مهم جداً بالامتحان',
        steps: [
          { titleAr: 'a₀: يبقى النصف الموجب فقط', math: 'a_0 = \\dfrac{1}{2\\pi}\\int_0^{\\pi} \\pi\\,dx = \\dfrac{1}{2\\pi}\\left[\\pi x\\right]_0^{\\pi} = \\dfrac{\\pi^2}{2\\pi} = \\dfrac{\\pi}{2}' },
          { titleAr: 'aₙ: تكامل cos من 0 إلى π = sin(nπ)/n = 0', math: 'a_n = \\dfrac{1}{\\pi}\\int_0^{\\pi} \\pi\\cos(nx)\\,dx = \\left[\\dfrac{\\sin(nx)}{n}\\right]_0^{\\pi} = 0' },
          { titleAr: 'bₙ: تكامل sin يعطي (1 - (-1)ⁿ)/n', math: 'b_n = \\dfrac{1}{\\pi}\\int_0^{\\pi} \\pi\\sin(nx)\\,dx = \\left[-\\dfrac{\\cos(nx)}{n}\\right]_0^{\\pi} = \\dfrac{1 - (-1)^n}{n}' },
        ],
        finalAnswerMath: 'f(x) \\approx \\dfrac{\\pi}{2} + \\sum_{n=1}^{\\infty}\\dfrac{1 - (-1)^n}{n}\\sin(nx) = \\dfrac{\\pi}{2} + 2\\left(\\sin x + \\dfrac{\\sin 3x}{3} + \\dfrac{\\sin 5x}{5} + \\cdots\\right)',
        quickCheckAr: 'عند القفزة x = 0: المجموع = π/2 (منتصف 0 و π بالضبط!) ✓',
      },
      {
        id: 'nb-p5-cosx',
        code: 'ص5 • Part 2 Ex 1',
        titleAr: 'Cosine Series للدالة f(x) = x على [0, π] (تكررت 3/6!)',
        questionMath: 'f(x) = x, \\qquad x \\in [0, \\pi] \\quad (\\text{Cosine Series: } b_n = 0, \\times 2)',
        memoryRuleAr: 'a₀ = π/2 • aₙ بالجدول المائل لـ x cos(nx) تعطي [2/(πn²)]·((-1)ⁿ - 1) ← انتبه السالب مع n²!',
        difficultyAr: 'مهم جداً بالامتحان',
        tabularId: 'x-cos',
        steps: [
          { titleAr: 'a₀ (نصف المجال: 1/π بدل 1/2π)', math: 'a_0 = \\dfrac{1}{\\pi}\\int_0^{\\pi} x\\,dx = \\dfrac{1}{\\pi}\\cdot\\dfrac{\\pi^2}{2} = \\dfrac{\\pi}{2}' },
          { titleAr: 'aₙ بالجدول المائل لـ x cos(nx)', math: 'a_n = \\dfrac{2}{\\pi}\\left[\\dfrac{x\\sin(nx)}{n} + \\dfrac{\\cos(nx)}{n^2}\\right]_0^{\\pi} = \\dfrac{2}{\\pi n^2}\\left[\\cos(n\\pi) - 1\\right] = \\dfrac{2}{\\pi n^2}\\left[(-1)^n - 1\\right]' },
          { titleAr: 'فكّ الحدود الفردية فقط (الزوجية تعطي 0)', math: 'n \\text{ فردي} \\implies a_n = -\\dfrac{4}{\\pi n^2}' },
        ],
        finalAnswerMath: 'f(x) \\approx \\dfrac{\\pi}{2} + \\sum_{n=1}^{\\infty}\\dfrac{2}{\\pi n^2}\\left[(-1)^n - 1\\right]\\cos(nx) = \\dfrac{\\pi}{2} - \\dfrac{4}{\\pi}\\left(\\cos x + \\dfrac{\\cos 3x}{9} + \\dfrac{\\cos 5x}{25} + \\cdots\\right)',
      },
    ],
  },

  // ==================== PAGE 6 ====================
  {
    pageNum: 6,
    unit: 'fourier',
    unitLabelAr: 'فورييه — الجزء 3',
    titleAr: 'صفحة 6: Cosine Series لـ x² + Sine Series لـ cos(x)',
    subtitleEn: 'Half-Range: x² Cosine Series • cos(x) Sine Series',
    accent: 'violet',
    memorizeBannerAr: 'الجدول المائل يحل x² cos(nx) في 3 صفوف بدون أي لخبطة! وفي cos(x)·sin(nx) استخدم تحويل الضرب لجمع وافصل b₁ = 0!',
    entries: [
      {
        id: 'nb-p6-x2',
        code: 'ص6 • Part 2 Ex 2',
        titleAr: 'Cosine Series للدالة f(x) = x² على [0, π]',
        questionMath: 'f(x) = x^2, \\qquad x \\in [0, \\pi] \\quad (b_n = 0, \\times 2)',
        memoryRuleAr: 'a₀ = π²/3 • في الجدول المائل: الصف الأول والتالت فيهم sin(nπ)=0 فبيطيروا! يبقى الحد الوسطاني فقط → 4(-1)ⁿ/n².',
        difficultyAr: 'مهم جداً بالامتحان',
        tabularId: 'x2-cos',
        steps: [
          { titleAr: 'a₀', math: 'a_0 = \\dfrac{1}{\\pi}\\int_0^{\\pi} x^2\\,dx = \\dfrac{1}{\\pi}\\cdot\\dfrac{\\pi^3}{3} = \\dfrac{\\pi^2}{3}' },
          { titleAr: 'aₙ بالجدول المائل (3 أسهم: + , - , +)', math: 'a_n = \\dfrac{2}{\\pi}\\left[\\dfrac{x^2\\sin(nx)}{n} + \\dfrac{2x\\cos(nx)}{n^2} - \\dfrac{2\\sin(nx)}{n^3}\\right]_0^{\\pi}' },
          { titleAr: 'كل حدود sin تساوي 0، وعند x=0 حد 2x يساوي 0!', math: 'a_n = \\dfrac{2}{\\pi n^2}\\left[2\\pi\\cos(n\\pi) - 0\\right] = \\dfrac{4(-1)^n}{n^2}' },
        ],
        finalAnswerMath: 'f(x) \\approx \\dfrac{\\pi^2}{3} + \\sum_{n=1}^{\\infty}\\dfrac{4(-1)^n}{n^2}\\cos(nx)',
      },
      {
        id: 'nb-p6-cos',
        code: 'ص6 • Part 2 Ex 3',
        titleAr: 'Sine Series للدالة f(x) = cos(x) على [0, π]',
        questionMath: 'f(x) = \\cos(x), \\qquad x \\in [0, \\pi] \\quad (a_0 = a_n = 0, \\times 2)',
        memoryRuleAr: 'أولاً b₁ = 0 منفصلة! ثانياً متطابقة sin(nx)cos(x) = ½[sin((n+1)x) + sin((n-1)x)]. الـ 2 اللي برّه بتطير مع الـ 2 اللي تحت!',
        difficultyAr: 'متوسط',
        errataWarningAr: 'تصحيح خطأ في السطر 4 بالكشكول: تعويض الصفر في الحد الأول هو +cos(0)/(n+1) وليس -cos(0)/(n+1)، وقد صححها الكشكول تلقائياً في السطر 5! ولا تنسَ كتابة b₁ = 0 ورمز المجموع Σ (من n = 2 إلى ∞).',
        steps: [
          { titleAr: 'الخطوة 1: احسب b₁ لوحدها (حتى لا نقسم على n - 1 = 0!)', math: 'b_1 = \\dfrac{2}{\\pi}\\int_0^{\\pi}\\cos x\\sin x\\,dx = \\dfrac{1}{\\pi}\\int_0^{\\pi}\\sin 2x\\,dx = 0' },
          { titleAr: 'الخطوة 2: طبّق المتطابقة لـ n ≥ 2 واختصر 2 مع 2', math: 'b_n = \\dfrac{1}{\\pi}\\int_0^{\\pi}\\left[\\sin(n+1)x + \\sin(n-1)x\\right]dx = \\dfrac{1}{\\pi}\\left[-\\dfrac{\\cos(n+1)x}{n+1} - \\dfrac{\\cos(n-1)x}{n-1}\\right]_0^{\\pi}' },
          { titleAr: 'الخطوة 3: عوض π ثم 0 مع cos((n±1)π) = -(-1)ⁿ', math: '= \\dfrac{1}{\\pi}\\left[\\dfrac{(-1)^n + 1}{n+1} + \\dfrac{(-1)^n + 1}{n-1}\\right] = \\dfrac{1}{\\pi}\\left[(-1)^n + 1\\right]\\cdot\\dfrac{(n-1)+(n+1)}{n^2 - 1} = \\dfrac{2n}{\\pi}\\cdot\\dfrac{(-1)^n + 1}{n^2 - 1}' },
        ],
        finalAnswerMath: 'f(x) \\approx \\sum_{n=2}^{\\infty}\\dfrac{2n}{\\pi}\\cdot\\dfrac{(-1)^n + 1}{n^2 - 1}\\sin(nx) = \\dfrac{8}{\\pi}\\left(\\dfrac{\\sin 2x}{3} + \\dfrac{2\\sin 4x}{15} + \\dfrac{3\\sin 6x}{35} + \\cdots\\right)',
      },
    ],
  },

  // ==================== PAGE 7 ====================
  {
    pageNum: 7,
    unit: 'fourier',
    unitLabelAr: 'تحويل فورييه — البراهين',
    titleAr: 'صفحة 7: براهين تحويل فورييه (السؤال رقم #1 في الامتحانات — 5/6!)',
    subtitleEn: 'Fourier Transform Proofs • Derivative Theorem • Moments Uₙ',
    accent: 'violet',
    memorizeBannerAr: 'افرق بين البرهانين في جملة واحدة: نظرية المشتقة ← تجزئة على x والناتج فوق (+2πik)ⁿ! نظرية العزوم ← اشتقاق بالنسبة لـ k وحط k=0 والناتج تحت (-2πi)ⁿ!',
    entries: [
      {
        id: 'nb-p7-ex1',
        code: 'ص7 • Proof Ex 1 (5/6!)',
        titleAr: 'برهان نظرية المشتقة لتحويل فورييه',
        questionMath: '\\mathcal{F}_x\\!\\left[f^{(n)}(x)\\right](k) = (2\\pi i k)^n\\,\\mathcal{F}_x[f(x)](k)',
        memoryRuleAr: 'اختار u = e⁻²πⁱᵏˣ و dv = f\'(x)dx ← الحد الأول = 0 لأن f(±∞)→0 ← سالب×سالب = موجب 2πik! كرّر n مرة.',
        difficultyAr: 'برهان أساسي',
        tabularId: 'ft-deriv',
        errataWarningAr: 'تصحيحان صغيران: (1) اسم الدرس "تحويل فورييه" وليس متسلسلة فورييه. (2) في خطوة f\'\'(x) بالسطر القبل الأخير العلاقة بين القوسين ضرب وليس جمع (+).',
        steps: [
          { titleAr: 'الخطوة 1: حالة n = 1 باستخدام الجدول المائل بالأسفل', math: '\\mathcal{F}_x[f\'(x)](k) = \\underbrace{\\left[f(x)e^{-2\\pi ikx}\\right]_{-\\infty}^{\\infty}}_{=0} + (2\\pi ik)\\int_{-\\infty}^{\\infty} f(x)e^{-2\\pi ikx}\\,dx = (2\\pi ik)\\mathcal{F}_x[f(x)](k)' },
          { titleAr: 'الخطوة 2: حالة n = 2 (طبّق الخطوة 1 مرتين!)', math: '\\mathcal{F}_x[f\'\'(x)](k) = (2\\pi ik)\\cdot\\mathcal{F}_x[f\'(x)](k) = (2\\pi ik)^2\\,\\mathcal{F}_x[f(x)](k)' },
          { titleAr: 'الخطوة 3: من (1) و (2) وبالتكرار n مرة', math: '\\mathcal{F}_x\\!\\left[f^{(n)}(x)\\right](k) = (2\\pi ik)^n\\,\\mathcal{F}_x[f(x)](k) \\quad \\blacksquare' },
        ],
        finalAnswerMath: '\\mathcal{F}_x\\!\\left[f^{(n)}(x)\\right](k) = (2\\pi i k)^n\\,\\mathcal{F}_x[f(x)](k)',
      },
      {
        id: 'nb-p7-ex2',
        code: 'ص7 • Proof Ex 2',
        titleAr: 'برهان العزوم Uₙ باستخدام تحويل فورييه',
        questionMath: 'U_n = \\dfrac{F^{(n)}(0)}{(-2\\pi i)^n}, \\qquad U_n = \\int_{-\\infty}^{\\infty} x^n f(x)\\,dx',
        memoryRuleAr: 'ابدأ من تعريف F(k) ← اشتق بالنسبة لـ k ← تنزل (-2πix) ← كرّر n مرة ← حط k = 0 (e⁰ = 1) ← اقسم!',
        difficultyAr: 'برهان أساسي',
        errataWarningAr: 'نصيحة ترميز: اكتب التحويل باسم F(k) أو f̂(k) وليس f(k) حتى لا يلتبس مع الدالة الأصلية f(x)!',
        steps: [
          { titleAr: 'الخطوة 1: المشتقة الأولى بالنسبة للمتغير k', math: 'F\'(k) = \\dfrac{d}{dk}\\int_{-\\infty}^{\\infty} f(x)e^{-2\\pi ikx}\\,dx = (-2\\pi i)\\int_{-\\infty}^{\\infty} x f(x)e^{-2\\pi ikx}\\,dx' },
          { titleAr: 'الخطوة 2: نكرر الاشتقاق n مرة', math: 'F^{(n)}(k) = (-2\\pi i)^n\\int_{-\\infty}^{\\infty} x^n f(x)e^{-2\\pi ikx}\\,dx' },
          { titleAr: 'الخطوة 3: ضع k = 0 واقسم على (-2πi)ⁿ', math: 'F^{(n)}(0) = (-2\\pi i)^n U_n \\implies U_n = \\dfrac{F^{(n)}(0)}{(-2\\pi i)^n} \\quad \\blacksquare' },
        ],
        finalAnswerMath: 'U_n = \\dfrac{F^{(n)}(0)}{(-2\\pi i)^n}',
      },
    ],
  },

  // ==================== PAGE 8 ====================
  {
    pageNum: 8,
    unit: 'z-transform',
    unitLabelAr: 'تحويل Z — الجزء 1',
    titleAr: 'صفحة 8: تحويل Z لدالة الوحدة والمتتابعة الأسية (+ إثبات لوبيتال!)',
    subtitleEn: 'Z-Transform • Unit Step • Exponential Sequence • L’Hôpital Check',
    accent: 'emerald',
    memorizeBannerAr: 'قانون وحيد يفتح صفحة 8: المتسلسلة الهندسية تساوي (الحد الأول) ÷ (1 ناقص الأساس)! وإثبات لابلاس اختياري لكنه مضمون بقاعدة لوبيتال عند T → 0.',
    pageDiagramId: 'z-bridge',
    entries: [
      {
        id: 'nb-p8-ex1',
        code: 'ص8 • Ex 1',
        titleAr: 'تحويل Z لمتتابعة الوحدة u(n) + إثبات الربط مع لابلاس',
        questionMath: 'x(nT) = \\begin{cases} 1, & n \\ge 0 \\\\ 0, & n < 0 \\end{cases}',
        memoryRuleAr: '1 + z⁻¹ + z⁻² + ... ← هندسية أساسها z⁻¹ ← الجواب 1/(1 - z⁻¹)!',
        difficultyAr: 'سهل ومباشر',
        steps: [
          { titleAr: 'الخطوة 1: افرد المجموع (توقف هنا يكفي لو لم يُطلب الإثبات!)', math: '\\mathcal{Z}\\{x(nT)\\} = \\sum_{n=0}^{\\infty} (1)z^{-n} = 1 + z^{-1} + z^{-2} + \\cdots = \\dfrac{1}{1 - z^{-1}}' },
          { titleAr: 'الخطوة 2 (إثبات الكشكول بوضع z = eˢᵀ ثم s = jω)', math: '\\lim_{T\\to 0}\\dfrac{T}{1 - e^{-j\\omega T}} = \\lim_{T\\to 0}\\dfrac{T}{1 - \\cos\\omega T + j\\sin\\omega T}' },
          { titleAr: 'الخطوة 3: قاعدة لوبيتال (اشتق البسط والمقام بالنسبة إلى T)', math: '= \\lim_{T\\to 0}\\dfrac{1}{0 + \\omega\\sin\\omega T + j\\omega\\cos\\omega T} = \\dfrac{1}{j\\omega} = \\dfrac{1}{s} = \\mathcal{L}\\{1\\} \\; \\checkmark' },
        ],
        finalAnswerMath: 'X(z) = \\dfrac{1}{1 - z^{-1}} = \\dfrac{z}{z - 1}, \\qquad |z| > 1',
      },
      {
        id: 'nb-p8-ex2',
        code: 'ص8 • Ex 2 (3/6!)',
        titleAr: 'تحويل Z للمتتابعة الأسية e⁻ᵃⁿᵀ (و 2a مثلها تماماً!)',
        questionMath: 'x(nT) = e^{-anT} = (e^{-aT})^n = K^n, \\qquad K = e^{-aT}',
        memoryRuleAr: 'نفس u(n) بالضبط بس الأساس بدل z⁻¹ بقى Kz⁻¹ = e⁻ᵃᵀz⁻¹! ولو في السؤال 2a بدّل كل a بـ 2a!',
        difficultyAr: 'مهم جداً بالامتحان',
        steps: [
          { titleAr: 'الخطوة 1: افرد المجموع الهندسي', math: '\\sum_{n=0}^{\\infty} K^n z^{-n} = 1 + Kz^{-1} + K^2 z^{-2} + \\cdots = \\dfrac{1}{1 - Kz^{-1}} = \\dfrac{1}{1 - e^{-aT}z^{-1}}' },
          { titleAr: 'الخطوة 2: إثبات المطابقة مع لابلاس L{e⁻ᵃᵗ} = 1/(s+a)', math: '\\lim_{T\\to 0}\\dfrac{T}{1 - e^{-(s+a)T}} \\xrightarrow{\\text{لوبيتال}} \\lim_{T\\to 0}\\dfrac{1}{(s+a)e^{-(s+a)T}} = \\dfrac{1}{s + a} \\; \\checkmark' },
        ],
        finalAnswerMath: 'X(z) = \\dfrac{1}{1 - e^{-aT}z^{-1}} = \\dfrac{z}{z - e^{-aT}}, \\qquad |z| > e^{-aT}',
        quickCheckAr: 'نصيحة الكشكول الحمراء: لو جاءت e⁻²ᵃⁿᵀ (Q4c)، اكتب نفس الخطوات تماماً واستبدل كل a بـ 2a ← 1/(1 - e⁻²ᵃᵀz⁻¹)!',
      },
    ],
  },

  // ==================== PAGE 9 ====================
  {
    pageNum: 9,
    unit: 'z-transform',
    unitLabelAr: 'تحويل Z — الجزء 2',
    titleAr: 'صفحة 9: تحويل Z للمتتابعة aⁿ cos(nπ/2) — تكرر 3/6!',
    subtitleEn: 'Z-Transform • Alternating Even/Odd Split • Difference of Squares',
    accent: 'emerald',
    memorizeBannerAr: 'كل n فردي ← cos = 0 (يتشطب!). وكل n زوجي (2k) ← (-1)ᵏ! وفي الآخر بعد اختصار (1 - a²z⁻²) اللي فاضل إشارته (+) مش (-)!',
    pageDiagramId: 'z-odd-even-map',
    entries: [
      {
        id: 'nb-p9-ex3',
        code: 'ص9 • Ex 3 (3/6!)',
        titleAr: 'تحويل Z لـ aⁿ cos(nπ/2) بطريقة فصل الموجب والسالب',
        questionMath: 'x(nT) = a^n \\cos\\left(\\dfrac{n\\pi}{2}\\right)',
        memoryRuleAr: 'الموجب 1/(1 - a⁴z⁻⁴) ناقص السالب a²z⁻²/(1 - a⁴z⁻⁴) ← فرق مربعين ← يطير السالب ويفضل (+)!',
        difficultyAr: 'مهم جداً بالامتحان',
        errataWarningAr: '⚠️ أهم تصحيح في الـ 9 صفحات كلها! السطر الأخير في ص9 كتب 1/(1 - a²z⁻²)، والصحيح بعد اختصار القوس السالب (1 - a²z⁻²) مع (1 - a²z⁻²)(1 + a²z⁻²) هو 1/(1 + a²z⁻²) = z²/(z² + a²)!',
        steps: [
          { titleAr: 'الخطوة 1: اشطب n الفردية (n = 2k+1 ← cos = 0)، وخُد الزوجية (n = 2k)', math: '\\cos(k\\pi) = (-1)^k \\implies X(z) = \\sum_{k=0}^{\\infty} a^{2k}(-1)^k z^{-2k}' },
          { titleAr: 'الخطوة 2: طريقة الكشكول — افصل الحدود الموجبة عن السالبة', math: 'X(z) = \\underbrace{(1 + a^4 z^{-4} + a^8 z^{-8} + \\cdots)}_{\\frac{1}{1 - a^4 z^{-4}}} - \\underbrace{(a^2 z^{-2} + a^6 z^{-6} + a^{10} z^{-10} + \\cdots)}_{\\frac{a^2 z^{-2}}{1 - a^4 z^{-4}}}' },
          { titleAr: 'الخطوة 3: اطرح ثم حلّل المقام كفرق مربعين!', math: '= \\dfrac{1 - a^2 z^{-2}}{1 - a^4 z^{-4}} = \\dfrac{\\cancel{(1 - a^2 z^{-2})}}{\\cancel{(1 - a^2 z^{-2})}(1 + a^2 z^{-2})} = \\dfrac{1}{1 + a^2 z^{-2}}' },
          { titleAr: 'الخطوة 4: اضرب فوق وتحت في z² لمطابقة MATLAB ztrans', math: '\\dfrac{1}{1 + a^2 z^{-2}}\\cdot\\dfrac{z^2}{z^2} = \\dfrac{z^2}{z^2 + a^2}' },
        ],
        finalAnswerMath: 'X(z) = \\dfrac{1}{1 + a^2 z^{-2}} = \\dfrac{z^2}{z^2 + a^2}, \\qquad |z| > |a|',
        quickCheckAr: 'الطريقة الأسرع في الامتحان (سطر واحد!): أساس المتسلسلة r = -a²z⁻² مباشرةً ← 1/(1 - (-a²z⁻²)) = 1/(1 + a²z⁻²) ✓',
      },
    ],
  },
];
