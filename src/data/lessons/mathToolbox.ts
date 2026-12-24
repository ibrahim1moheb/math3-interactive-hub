import type { LessonContent } from '../../types/curriculum';

export const mathToolboxContent: LessonContent = {
  lessonId: 'math-toolbox',
  bigIdeaAr:
    'هذا الدرس فرعي ومختصر عمداً: يجمع لك الأدوات الرياضية الصغيرة التي تتكرر في كل محاضرات الرياضيات 3، حتى لا تتعثر في أي خطوة جبرية أو تكاملية أثناء دراسة لابلاس وفورييه وزد.',
  sections: [
    {
      id: 'exp-limits',
      titleAr: '1. الأسس والنهايات والتكامل المعتل',
      badge: 'ضروري للابلاس',
      blocks: [
        {
          kind: 'memorize',
          title: 'قوانين الأسس والنهايات التي ستستخدمها باستمرار',
          math: 'e^a e^b = e^{a+b}, \\quad e^0 = 1, \\quad e^{-x} = \\dfrac{1}{e^x}, \\quad \\int e^{ax}\\,dx = \\dfrac{e^{ax}}{a}',
          content: 'أهم نهايتين في تحويل لابلاس هما: عندما تذهب x إلى ما لا نهاية فإن e⁻ˣ تصبح صفراً، ولهذا يكتب المحاضر e^{-s\\cdot\\infty} = 0 بشرط أن يكون s > 0.',
        },
        {
          kind: 'definition',
          title: 'التكامل المعتل (Improper Integral)',
          math: '\\int_0^{\\infty} g(t)\\,dt = \\lim_{R \\to \\infty} \\int_0^{R} g(t)\\,dt',
        },
        {
          kind: 'example',
          title: 'مثال سريع',
          math: '\\int_0^{\\infty} e^{-2x}\\,dx = \\left[\\dfrac{e^{-2x}}{-2}\\right]_0^{\\infty} = 0 - \\left(-\\dfrac{1}{2}\\right) = \\dfrac{1}{2}',
        },
      ],
    },
    {
      id: 'ibp',
      titleAr: '2. التكامل بالتجزئة وقاعدة LIATE',
      badge: 'مهم لبراهين الامتحان',
      blocks: [
        {
          kind: 'memorize',
          title: 'صيغة التكامل بالتجزئة',
          math: '\\int u\\,dv = uv - \\int v\\,du \\qquad (\\text{المحدد: } [uv]_a^b - \\int_a^b v\\,du)',
          content: 'نختار u حسب أول حرف يظهر من كلمة LIATE: اللوغاريتم (Log)، المثلثية العكسية (Inverse)، الجبرية (Algebraic: t, t²...)، المثلثية (Trig)، الأسية (Exponential). في برهان tⁿ نختار u = tⁿ لأن اشتقاقها يبسّط الأس.',
        },
      ],
    },
    {
      id: 'trig-hyp-complex',
      titleAr: '3. الدوال المثلثية، الزائدية، وصيغة أويلر',
      blocks: [
        {
          kind: 'table',
          title: 'قيم لا تُنسى عند الزوايا الخاصة',
          headers: ['θ', '0', 'π/2', 'π', 'nπ (n صحيح)', 'التماثل'],
          rows: [
            ['sin θ', '0', '1', '0', '0', 'فردية: sin(-θ) = -sin θ'],
            ['cos θ', '1', '0', '-1', '(-1)ⁿ', 'زوجية: cos(-θ) = cos θ'],
          ],
        },
        {
          kind: 'formula',
          title: 'الدوال الزائدية (Hyperbolic Functions)',
          math: '\\sinh x = \\dfrac{e^x - e^{-x}}{2}, \\quad \\cosh x = \\dfrac{e^x + e^{-x}}{2}, \\quad (\\sinh x)\' = \\cosh x, \\; (\\cosh x)\' = \\sinh x',
          content: 'ملاحظة: لا توجد إشارة سالب في مشتقة cosh!',
        },
        {
          kind: 'formula',
          title: 'صيغة أويلر (تربط الأسّي بالمثلثي)',
          math: 'e^{i\\theta} = \\cos\\theta + i\\sin\\theta \\implies \\cos\\theta = \\dfrac{e^{i\\theta}+e^{-i\\theta}}{2}, \\quad \\sin\\theta = \\dfrac{e^{i\\theta}-e^{-i\\theta}}{2i}',
          content: 'ملاحظة: في الهندسة والأنظمة المتقطعة يُكتب الحرف j بدلاً من i، حيث i² = -1. وللتخلص من i في المقام نضرب في المرافق: 1/(s-ia) = (s+ia)/(s²+a²).',
        },
      ],
    },
    {
      id: 'factorial-derivatives',
      titleAr: '4. المضروب، المتسلسلة الهندسية، وقواعد الاشتقاق',
      blocks: [
        {
          kind: 'formula',
          title: 'المضروب والمتسلسلة الهندسية',
          math: 'n! = n(n-1)\\cdots 2\\cdot 1, \\; 0! = 1 \\qquad|\\qquad \\sum_{n=0}^{\\infty} r^n = \\dfrac{1}{1-r} \\; (|r| < 1)',
          content: 'تذكّر: 2! = 2، 3! = 6، 4! = 24، 5! = 120. المتسلسلة الهندسية ستكون مفتاح وحدة تحويل Z لاحقاً.',
        },
        {
          kind: 'formula',
          title: 'قواعد الاشتقاق الأساسية للضرب في tⁿ',
          math: '(uv)\' = u\'v + uv\', \\quad \\left(\\dfrac{u}{v}\\right)\' = \\dfrac{u\'v - uv\'}{v^2}, \\quad \\dfrac{d}{ds}(s^2+a^2)^{-1} = -2s(s^2+a^2)^{-2}',
        },
        {
          kind: 'keywords',
          keywords: [
            { en: 'improper integral', ar: 'تكامل معتل' },
            { en: 'integration by parts', ar: 'التكامل بالتجزئة' },
            { en: 'factorial', ar: 'مضروب العدد' },
            { en: 'conjugate', ar: 'المرافق' },
            { en: 'hyperbolic', ar: 'زائدية' },
            { en: 'geometric series', ar: 'متسلسلة هندسية' },
          ],
        },
      ],
    },
  ],
  youtubeIds: ['trefor-intro', 'nawar-ar-playlist'],
};
