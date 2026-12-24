import type { LessonContent } from '../../types/curriculum';

export const zTransformCoreContent: LessonContent = {
  lessonId: 'z-transform-core',
  bigIdeaAr:
    'سرّ واحد يفتح لك كل مسائل تحويل Z في الامتحان: اكتب أول حدين أو ثلاثة من المجموع Σ x(nT) z⁻ⁿ، ستكتشف فوراً أنها متسلسلة هندسية، ثم طبّق القانون الوحيد: (الحد الأول) / (1 - الأساس)!',
  sections: [
    {
      id: 'geometric-rule',
      titleAr: '1. القانون الوحيد + مختبر مستوى Z ثلاثي الأبعاد (3D)',
      badge: 'أساسي',
      blocks: [
        {
          kind: 'memorize',
          title: 'قانون المتسلسلة الهندسية (قلب المحاضرة 8)',
          math: '\\sum_{n=0}^{\\infty} r^n = 1 + r + r^2 + \\cdots = \\dfrac{1}{1 - r} \\qquad (|r| < 1)',
          content: 'الحد الأول ÷ (1 - نسبة الحد الثاني على الأول). وشرط التقارب |r| < 1 هو الذي يحدد منطقة التقارب (ROC) خارج دائرة القطب!',
        },
        {
          kind: 'embed-zplane-3d',
          title: 'مختبر 3D لمستوى z ودائرة الوحدة |z| = 1 والأقطاب والأصفار!',
        },
      ],
    },
    {
      id: 'matlab',
      titleAr: '2. صندوق الأدوات الرمزي في MATLAB (سؤال Q4d)',
      badge: 'تكرر 3/6 امتحانات',
      blocks: [
        {
          kind: 'formula',
          title: 'كود MATLAB المطلوب في الامتحان (شرح كل سطر)',
          math: '\\text{ztrans}(a^n\\cos(n\\pi/2),\\, n,\\, z) = \\dfrac{z^2}{z^2 + a^2}',
          content:
            'syms a n z;             % تعريف المتغيرات الرمزية\nXn = a^n * cos(n*pi/2); % تعريف المتتابعة\nXz = ztrans(Xn, n, z);  % حساب تحويل Z\nXz_simpl = simplify(Xz) % التبسيط: z^2/(a^2 + z^2)',
        },
        {
          kind: 'watchout',
          title: 'خطأ صغير في المذكرات المكتوبة باليد!',
          content:
            'في الحل المكتوب باليد لمسألة aⁿ cos(nπ/2) كُتب السطر الأول بـ z⁻¹ بدلاً من z⁻²ᵏ. وبما أننا نعوّض n = 2k فالأُس الصحيح هو z⁻²ᵏ (ولهذا يظهر z⁻² في النتيجة النهائية)!',
        },
      ],
    },
    {
      id: 'summary-table',
      titleAr: '3. جدول ملخص تحويلات Z',
      blocks: [
        {
          kind: 'table',
          title: 'احفظ الصيغتين (بدلالة z⁻¹ وبدلالة z)',
          headers: ['المتتابعة x(n)', 'بدلالة z⁻¹', 'بدلالة z', 'ROC'],
          rows: [
            ['δ(n) (نبضة)', '1', '1', 'كل z'],
            ['u(n) (وحدة)', '1 / (1 - z⁻¹)', 'z / (z - 1)', '|z| > 1'],
            ['Kⁿ (K = e⁻ᵃᵀ)', '1 / (1 - Kz⁻¹)', 'z / (z - K)', '|z| > |K|'],
            ['aⁿ cos(nπ/2)', '1 / (1 + a²z⁻²)', 'z² / (z² + a²)', '|z| > |a|'],
            ['aⁿ sin(nπ/2)', 'az⁻¹ / (1 + a²z⁻²)', 'az / (z² + a²)', '|z| > |a|'],
          ],
        },
      ],
    },
    {
      id: 'practice',
      titleAr: '4. حل جميع أسئلة الامتحان Q4(b), Q4(c), Q4(d) والتدريبات',
      blocks: [
        {
          kind: 'problems-ref',
          title: 'اضغط "إظهار الحل خطوة بخطوة" في كل مسألة',
          problemFilter: {
            ids: ['ex-4b', 'ex-4c', 'ex-4d', 'z-prac-1', 'z-prac-2'],
          },
        },
        {
          kind: 'keywords',
          keywords: [
            { en: 'Z-transform', ar: 'تحويل زد' },
            { en: 'geometric series', ar: 'متسلسلة هندسية' },
            { en: 'unit circle', ar: 'دائرة الوحدة' },
            { en: 'symbolic toolbox', ar: 'الصندوق الرمزي' },
            { en: 'convergence', ar: 'التقارب' },
          ],
        },
      ],
    },
  ],
  youtubeIds: ['z-douglas', 'z-neso', 'z-iain-intro', 'z-iain-roc'],
};
