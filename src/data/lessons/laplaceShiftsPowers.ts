import type { LessonContent } from '../../types/curriculum';

export const laplaceShiftsPowersContent: LessonContent = {
  lessonId: 'laplace-shifts-powers',
  bigIdeaAr:
    'بعد حفظ الجدول الأساسي في الدرس 1، نسأل السؤال الحقيقي: ماذا لو كانت الدالة مضروبة في eᵃᵗ أو مضروبة في tⁿ؟ وماذا لو أردنا السير في الاتجاه المعاكس من F(s) للعودة إلى f(t)؟ هذا الدرس يعطيك النظريتين الأهم في أسئلة الاختيار من متعدد (MCQ) والمقالي.',
  sections: [
    {
      id: 'four-cards',
      titleAr: '1. لا تخلط بين sin و cos و sinh و cosh أبداً!',
      badge: 'حيلة ذهبية',
      blocks: [
        {
          kind: 'comparison4',
          title: 'بطاقات التمييز الأربع — انظر إلى البسط وإشارة المقام فقط',
          cards: [
            {
              name: 'sin(at)',
              subtitle: 'الرقم a فوق، إشارة (+) تحت',
              math: '\\mathcal{L}\\{\\sin at\\} = \\dfrac{a}{s^2 + a^2}',
              example: '\\mathcal{L}\\{\\sin 4t\\} = \\dfrac{4}{s^2 + 16}',
              color: 'sky',
            },
            {
              name: 'cos(at)',
              subtitle: 'المتغير s فوق، إشارة (+) تحت',
              math: '\\mathcal{L}\\{\\cos at\\} = \\dfrac{s}{s^2 + a^2}',
              example: '\\mathcal{L}\\{\\cos 10t\\} = \\dfrac{s}{s^2 + 100}',
              color: 'violet',
            },
            {
              name: 'sinh(at)',
              subtitle: 'الرقم a فوق، إشارة (-) تحت',
              math: '\\mathcal{L}\\{\\sinh at\\} = \\dfrac{a}{s^2 - a^2}',
              example: '\\mathcal{L}\\{\\sinh 2t\\} = \\dfrac{2}{s^2 - 4}',
              color: 'amber',
            },
            {
              name: 'cosh(at)',
              subtitle: 'المتغير s فوق، إشارة (-) تحت',
              math: '\\mathcal{L}\\{\\cosh at\\} = \\dfrac{s}{s^2 - a^2}',
              example: '\\mathcal{L}\\{\\cosh 2t\\} = \\dfrac{s}{s^2 - 4}',
              color: 'emerald',
            },
          ],
        },
        {
          kind: 'watchout',
          title: 'انتبه لتربيع a في المقام!',
          content:
            'المقام يحتوي دائماً على a² وليس a! مثلاً في sin(4t) المقام هو s² + 16 وليس s² + 4. وتذكّر الجملة الواحدة: (sin/sinh تأخذ الرقم فوق، cos/cosh تأخذ s فوق؛ المثلثية موجبة، والزائدية سالبة).',
        },
      ],
    },
    {
      id: 'first-shift',
      titleAr: '2. الضرب في eᵃᵗ: نظرية الإزاحة الأولى',
      badge: 'أساسي',
      blocks: [
        {
          kind: 'memorize',
          title: 'نظرية الإزاحة الأولى (First Shifting Theorem)',
          math: '\\mathcal{L}\\{e^{at} f(t)\\} = F(s - a) \\qquad \\text{حيث } F(s) = \\mathcal{L}\\{f(t)\\}',
          content:
            'بالعربي البسيط: تجاهل eᵃᵗ وأوجد تحويل f(t) كالعادة، ثم في الناتج النهائي استبدل كل حرف s بالمقدار (s - a). وإذا كان الأس سالباً مثل e⁻³ᵗ نستبدل كل s بـ (s + 3).',
        },
        {
          kind: 'example',
          title: 'برهان نظرية الإزاحة الأولى (سطر واحد فقط!)',
          steps: [
            {
              label: 'نكتب التعريف ونجمع الأسّين',
              math: '\\mathcal{L}\\{e^{at} f(t)\\} = \\int_0^{\\infty} e^{-st} e^{at} f(t)\\,dt = \\int_0^{\\infty} e^{-(s-a)t} f(t)\\,dt',
            },
            {
              label: 'المقارنة بالتعريف الأصلي',
              note: 'هذا التكامل مطابق تماماً لتعريف F(s) لكن بعد استبدال s بالمقدار (s - a)، إذن الناتج هو F(s - a)!',
            },
          ],
        },
        {
          kind: 'arabicnote',
          title: 'هذه النظرية هي التي صنعت القواعد 8 و 9 و 10 في الجدول!',
          content:
            'لا تحفظ القواعد 8 و 9 و 10 كمعادلات منفصلة! فقط احفظ L{tⁿ} و L{cos bt} و L{sin bt}، وعندما ترى eᵃᵗ مضروبة فيها استبدل s بـ (s - a) فوراً. مثلاً: L{e²ᵗ sinh(3t)} = 3 / ((s - 2)² - 9).',
        },
      ],
    },
    {
      id: 'mul-tn',
      titleAr: '3. الضرب في tⁿ: التفاضل بالنسبة إلى s',
      badge: 'يتكرر بكثرة في MCQ',
      blocks: [
        {
          kind: 'memorize',
          title: 'قاعدة الضرب في tⁿ (Multiplication by tⁿ)',
          math: '\\mathcal{L}\\{t^n f(t)\\} = (-1)^n \\dfrac{d^n}{ds^n} F(s), \\qquad F(s) = \\mathcal{L}\\{f(t)\\}',
          content:
            'الخطوات: (1) تجاهل tⁿ وأوجد F(s) = L{f(t)}. (2) اشتق F(s) عدد n مرة بالنسبة إلى s. (3) اضرب الناتج في (-1)ⁿ — يعني سالب إذا كانت n فردية (t)، وموجب إذا كانت n زوجية (t²).',
        },
        {
          kind: 'example',
          title: 'لماذا تظهر الإشارة (-1)ⁿ والمشتقة؟ (برهان حالة n = 1)',
          steps: [
            {
              label: 'نشتق طرفي التعريف بالنسبة للمتغير s',
              math: 'F\'(s) = \\dfrac{d}{ds}\\int_0^{\\infty} e^{-st} f(t)\\,dt = \\int_0^{\\infty} (-t) e^{-st} f(t)\\,dt = -\\mathcal{L}\\{t\\,f(t)\\}',
            },
            {
              label: 'نضرب الطرفين في -1',
              math: '\\mathcal{L}\\{t\\,f(t)\\} = -F\'(s)',
            },
            {
              label: 'تكرار الاشتقاق n مرة',
              note: 'كل اشتقاق يُنزل عاملاً جديداً (-t)، وبعد n مرة يظهر (-1)ⁿ tⁿ.',
            },
          ],
        },
        {
          kind: 'formula',
          title: 'اختصارات سريعة لحالة t (n=1) — تحقق من إجاباتك بها في ثوانٍ!',
          math: '\\begin{aligned} \\mathcal{L}\\{t\\sin at\\} &= \\dfrac{2as}{(s^2+a^2)^2}, & \\mathcal{L}\\{t\\cos at\\} &= \\dfrac{s^2-a^2}{(s^2+a^2)^2} \\\\ \\mathcal{L}\\{t\\sinh at\\} &= \\dfrac{2as}{(s^2-a^2)^2}, & \\mathcal{L}\\{t\\cosh at\\} &= \\dfrac{s^2+a^2}{(s^2-a^2)^2} \\end{aligned}',
          content: 'وحيلة ذكية لـ t² cosh(t): اكتب cosh(t) = ½(eᵗ + e⁻ᵗ) واستخدم قاعدة 8 مباشرةً بدون مشتقة ثانية!',
        },
        {
          kind: 'examtip',
          title: 'نصيحة ذهبية في المشتقة الثانية',
          content:
            'بدلاً من تطبيق قاعدة خارج القسمة مرتين، اكتب F(s) = a(s² ± a²)^{-1} واشتقها بقواعد القوة والسلسلة! هذا يقلل أخطاء الإشارة كثيراً في مسائل t² sin(2t) و t² sinh(2t).',
        },
      ],
    },
    {
      id: 'inverse-intro',
      titleAr: '4. مقدمة التحويل العكسي (قراءة الجدول بالعكس)',
      blocks: [
        {
          kind: 'definition',
          title: 'تحويل لابلاس العكسي (Inverse Laplace Transform)',
          math: '\\mathcal{L}\\{f(t)\\} = F(s) \\iff \\mathcal{L}^{-1}\\{F(s)\\} = f(t)',
          content: 'وهو تحويل خطي أيضاً: نستطيع تقسيمه على الجمع والطرح وإخراج الثوابت. فقط اسأل نفسك: "ما الدالة التي لو أخذت لها لابلاس أعطتني هذا الكسر؟"',
        },
        {
          kind: 'arabicnote',
          title: 'حيلتان لجعل الكسر يطابق الجدول',
          content:
            '• ضبط البسط: الجدول يريد a فوق s² + a². فمثلاً 3/(s² + 25) تحتاج 5 في البسط، فنضرب ونقسم على 5: (3/5) · 5/(s² + 25) → (3/5) sin(5t).\n• تحرير s لتصبح وحدها: مثلاً 1/(3s - 5) نخرج العامل المشترك 3 فتصبح (1/3) · 1/(s - 5/3) → (1/3) e⁵ᵗ/³.',
        },
        {
          kind: 'watchout',
          title: 'خطأ إشارة مكتشف في المذكرات المكتوبة باليد!',
          content:
            'في المثال H(s) = 19/(s+2) - 1/(3s-5) - 7/s⁵، ورد الحد الأخير في الحل المكتوب باليد بإشارة موجبة (+7t⁴/4!) بينما الإشارة الصحيحة في السؤال سالبة: (-7t⁴/4!) = (-7/24)t⁴. احمل إشارة كل حد بدقة!',
        },
      ],
    },
    {
      id: 'practice',
      titleAr: '5. أسئلة المحاضرة والامتحانات المرتبطة بهذا الدرس',
      blocks: [
        {
          kind: 'problems-ref',
          title: 'جميع أسئلة الضرب في tⁿ والإزاحة و MCQ (اضغط لإظهار الخطوات)',
          problemFilter: {
            ids: [
              'ex-1a-iii',
              'ex-1a-v',
              'ex-1a-vi',
              'ex-1a-vii',
              'ex-1a-viii',
              'ex-1a-ix',
              'ex-1a-x',
              'ex-1a-xi',
              'ex-1a-xii',
              'ex-1a-xiii',
              'ex-1a-xiv',
              'lec2-p1',
              'lec2-inv1',
              'lec2-inv2',
              'lec2-inv3',
              'lec2-e1',
              'lec2-e2',
              'lec2-e3',
              'lec2-e4',
              'lec2-e5',
              'lec2-e6',
            ],
          },
        },
        {
          kind: 'keywords',
          keywords: [
            { en: 'shifting theorem', ar: 'نظرية الإزاحة' },
            { en: 'inverse transform', ar: 'التحويل العكسي' },
            { en: 'derivative', ar: 'مشتقة' },
            { en: 'numerator', ar: 'البسط' },
            { en: 'denominator', ar: 'المقام' },
            { en: 'hyperbolic sine', ar: 'الجيب الزائدي' },
          ],
        },
      ],
    },
  ],
  youtubeIds: ['3b1b-laplace-2', 'brian-graphical', 'mohamed-maher-ar', 'nawar-ar-playlist'],
};
