import type { LessonContent } from '../../types/curriculum';

export const fourierTransformBasicsContent: LessonContent = {
  lessonId: 'fourier-transform-basics',
  bigIdeaAr:
    'هذا الدرس فرعي ومختصر عمداً: يمهّد لك الانتقال من الدوال الدورية (متسلسلة فورييه) إلى الدوال غير الدورية (تحويل فورييه المركب) قبل أن نتعمّق في أهم برهانين في المقرر في الدرس 6ب.',
  sections: [
    {
      id: 'def',
      titleAr: '1. التعريف وقاعدة الإشارة',
      badge: 'فرعي — مختصر',
      blocks: [
        {
          kind: 'definition',
          title: 'تحويل فورييه وعكسه',
          math: '\\hat{f}(k) = \\mathcal{F}_x[f(x)](k) = \\int_{-\\infty}^{\\infty} f(x) e^{-2\\pi i k x}\\,dx \\qquad|\\qquad f(x) = \\int_{-\\infty}^{\\infty} \\hat{f}(k) e^{2\\pi i k x}\\,dk',
          content: 'قاعدة الإشارة: عند التكامل على x الأس سالب (-2πikx)، وفي التحويل العكسي على k الأس موجب (+2πikx).',
        },
        {
          kind: 'formula',
          title: 'دالة ديراك دلتا وصيغة أويلر',
          math: '\\int_{-\\infty}^{\\infty} e^{-2\\pi i(k-k_0)x}\\,dx = \\delta(k - k_0), \\qquad \\cos 2\\pi k_0 x = \\dfrac{e^{2\\pi i k_0 x}+e^{-2\\pi i k_0 x}}{2}, \\quad \\sin 2\\pi k_0 x = \\dfrac{e^{2\\pi i k_0 x}-e^{-2\\pi i k_0 x}}{2i}',
          content: 'دالة دلتا هي "نبضة" حادة جداً مساحتها 1 عند k = k₀ وصفر في كل مكان آخر.',
        },
      ],
    },
    {
      id: 'even-odd',
      titleAr: '2. الجزء الزوجي والفردي',
      blocks: [
        {
          kind: 'arabicnote',
          title: 'نتيجة سريعة للامتحان',
          content:
            '• إذا كانت f(x) زوجية: تحويل فورييه لها حقيقي بالكامل: f̂(k) = 2∫₀^∞ f(x)cos(2πkx)dx.\n• إذا كانت f(x) فردية: تحويل فورييه لها تخيلي بحت: f̂(k) = -2i∫₀^∞ f(x)sin(2πkx)dx.',
        },
        {
          kind: 'problems-ref',
          title: 'مثالا المحاضرة لتحويل cos و sin',
          problemFilter: {
            ids: ['lec6-cos', 'lec6-sin'],
          },
        },
      ],
    },
  ],
  youtubeIds: ['3b1b-fourier-transform', 'fourier-ar-search'],
};
