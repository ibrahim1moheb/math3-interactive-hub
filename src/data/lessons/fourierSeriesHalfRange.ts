import type { LessonContent } from '../../types/curriculum';

export const fourierSeriesHalfRangeContent: LessonContent = {
  lessonId: 'fourier-series-half-range',
  bigIdeaAr:
    'المحاضرة 5 هي قلب الامتحانات العملية: فيها الأنماط الثلاثة التي تتكرر كل عام — (1) دالة الخطوة ذات الجزأين، (2) متسلسلة جيب التمام على [0, π]، و (3) متسلسلة الجيب على [0, π].',
  sections: [
    {
      id: 'half-range',
      titleAr: '1. متسلسلات نصف المجال (Half-Range Series) على [0, π]',
      badge: 'أساسي جداً',
      blocks: [
        {
          kind: 'paragraph',
          content:
            'عندما تُعطى الدالة على نصف الفترة [0, π] فقط، نختار كيف نمدّدها إلى [-π, 0): تمديد زوجي يعطي متسلسلة جيب التمام (bₙ = 0)، أو تمديد فردي يعطي متسلسلة الجيب (a₀ = aₙ = 0).',
        },
        {
          kind: 'memorize',
          title: 'قوانين نصف المجال على [0, π] (اضرب في 2/π دائماً!)',
          math: '\\begin{aligned} \\text{Cosine Series: } & f(x) \\approx a_0 + \\sum_{n=1}^{\\infty} a_n\\cos nx, & a_0 &= \\dfrac{1}{\\pi}\\int_0^{\\pi} f\\,dx, & a_n &= \\dfrac{2}{\\pi}\\int_0^{\\pi} f\\cos nx\\,dx \\\\ \\text{Sine Series: } & f(x) \\approx \\sum_{n=1}^{\\infty} b_n\\sin nx, & b_n &= \\dfrac{2}{\\pi}\\int_0^{\\pi} f\\sin nx\\,dx \\end{aligned}',
        },
        {
          kind: 'watchout',
          title: 'خطأ خطير في حل امتحان 2022–23 المكتوب باليد!',
          content:
            'في Cosine Series للدالة f(x) = x على [0, π]: الناتج الصحيح هو π/2 - (4/π)(cos x + cos(3x)/9 + cos(5x)/25 + ...). الحل المكتوب باليد في صفحة امتحان 2022–23 أخطأ في أمرين: وضع إشارة (+) بدلاً من (-)، وكتب المقامات n بدلاً من n²!',
        },
      ],
    },
    {
      id: 'summary-table',
      titleAr: '2. جدول الملخص الذهبي لكل نتائج المحاضرتين 4 و 5',
      blocks: [
        {
          kind: 'table',
          title: 'احفظ هذه النتائج لتتحقق من إجاباتك في الامتحان خلال 5 ثوانٍ!',
          headers: ['الدالة والفترة', 'الناتج النهائي'],
          rows: [
            ['f(x) = x على [-π, π]', '2(sin x - sin 2x/2 + sin 3x/3 - ...)'],
            ['خطوة: 0 على [-π,0) و π على [0,π]', 'π/2 + 2(sin x + sin 3x/3 + sin 5x/5 + ...)'],
            ['Cosine Series لـ x على [0, π]', 'π/2 - (4/π)(cos x + cos 3x/9 + cos 5x/25 + ...)'],
            ['Sine Series لـ 1 على [0, π]', '(4/π)(sin x + sin 3x/3 + sin 5x/5 + ...)'],
            ['Sine Series لـ cos x على [0, π]', '(8/π)(sin 2x/3 + 2sin 4x/15 + 3sin 6x/35 + ...)'],
            ['Cosine Series لـ x² على [0, π]', 'π²/3 - 4cos x + cos 2x - (4/9)cos 3x + ...'],
          ],
        },
        {
          kind: 'embed-fourier-harmonics',
          title: 'استكشف شكل دالة الخطوة و Cosine Series لـ x و x² و Sine Series لـ cos x!',
        },
      ],
    },
    {
      id: 'practice',
      titleAr: '3. حل جميع أسئلة الامتحان Q2(c), Q2(d), Q2(e), Q2(h) والتدريبات',
      blocks: [
        {
          kind: 'problems-ref',
          title: 'اضغط "إظهار الحل خطوة بخطوة" في كل سؤال',
          problemFilter: {
            ids: ['ex-2h', 'ex-2c', 'ex-2d', 'ex-2e', 'lec5-sine1', 'fs-prac-2'],
          },
        },
        {
          kind: 'keywords',
          keywords: [
            { en: 'half-range', ar: 'نصف المجال' },
            { en: 'cosine series', ar: 'متسلسلة جيب التمام' },
            { en: 'sine series', ar: 'متسلسلة الجيب' },
            { en: 'piecewise', ar: 'متعددة التعريف' },
            { en: 'jump', ar: 'قفزة (Gibbs)' },
          ],
        },
      ],
    },
  ],
  youtubeIds: ['trefor-fs-compute', 'trefor-fs-geo', '3b1b-fourier-series', 'fourier-ar-search'],
};
