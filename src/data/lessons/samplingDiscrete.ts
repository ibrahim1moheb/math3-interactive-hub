import type { LessonContent } from '../../types/curriculum';

export const samplingDiscreteContent: LessonContent = {
  lessonId: 'sampling-discrete',
  bigIdeaAr:
    'هذا الدرس فرعي ومختصر عمداً: يوضح كيف يلتقط الحاسوب عينات من إشارة مستمرة كل T ثانية، وكيف ننتقل بخطوة بسيطة من تكامل لابلاس إلى مجموع تحويل Z.',
  sections: [
    {
      id: 'sampling-model',
      titleAr: '1. المصطلحات الأساسية ونموذج أخذ العينات',
      badge: 'فرعي — مختصر',
      blocks: [
        {
          kind: 'table',
          title: 'رموز المحاضرة 7 (تُكتب j بدلاً من i في الهندسة)',
          headers: ['الرمز', 'المعنى'],
          rows: [
            ['T', 'فترة العينة (Sampling period) — الزمن بين عينتين'],
            ['fₛ = 1/T', 'تردد أخذ العينات (عينة/ثانية)'],
            ['x(t) و p(t)', 'الإشارة الأصلية ودالة النبضات الدورية'],
            ['xₛ(t) = x(t)·p(t)', 'الإشارة المتقطعة بعد أخذ العينات'],
            ['Cₙ', 'معاملات متسلسلة فورييه المركبة للدالة p(t)'],
          ],
        },
        {
          kind: 'embed-sampling-plot',
          title: 'جرّب تغيير فترة العينة T وشاهد العينات x(nT)!',
        },
        {
          kind: 'arabicnote',
          title: 'أثر أخذ العينات على الطيف وقاعدة نايكوست',
          content:
            'طيف الإشارة المتقطعة هو نسخ مكررة من الطيف الأصلي عند 0, ±fₛ, ±2fₛ, ...: Xₛ(f) = Σ cₙ X(f - nfₛ). لمنع تداخل النسخ (Aliasing) يجب أن يكون fₛ > 2B (ضعف أعلى تردد في الإشارة).',
        },
      ],
    },
    {
      id: 'laplace-to-z',
      titleAr: '2. الجسر السحري من لابلاس إلى تحويل Z',
      blocks: [
        {
          kind: 'memorize',
          title: 'تعريف تحويل Z والربط مع لابلاس (z = eˢᵀ)',
          math: '\\mathcal{Z}\\{x(nT)\\} = X(z) = \\sum_{n=0}^{\\infty} x(nT) z^{-n}, \\qquad \\mathcal{L}\\{x(t)\\} = \\lim_{T\\to 0} T\\cdot\\mathcal{Z}\\{x(nT)\\}\\Big|_{z=e^{sT}}',
          content: 'المقارنة السهلة: التكامل ∫ أصبح مجموعاً Σ، الزمن t أصبح nT، والعامل e⁻ˢᵗ أصبح z⁻ⁿ (أي أن z⁻¹ يعني "تأخير عينة واحدة").',
        },
        {
          kind: 'problems-ref',
          title: 'سؤال الامتحان Q4(a) ومثال النبضة δ(n)',
          problemFilter: {
            ids: ['ex-4a', 'lec7-delta'],
          },
        },
      ],
    },
  ],
  youtubeIds: ['z-douglas', 'z-neso', 'z-iain-intro'],
};
