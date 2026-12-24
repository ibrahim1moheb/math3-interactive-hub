import type { LessonContent } from '../../types/curriculum';

export const fourierSeriesBasicsContent: LessonContent = {
  lessonId: 'fourier-series-basics',
  bigIdeaAr:
    'تخيّل أن الكورد الموسيقي مزيج من نغمات نقية بسيطة. بنفس الفكرة تماماً، أي موجة دورية تقريباً يمكن بناؤها بجمع موجات جيب (sin) وجيب تمام (cos) بترددات مختلفة. متسلسلة فورييه تعطيك "وصفة الكمية" الدقيقة لكل موجة نقية!',
  sections: [
    {
      id: 'intuition',
      titleAr: '1. الفكرة الكبرى والمختبر التفاعلي',
      badge: 'تفاعلي 2D + 3D',
      blocks: [
        {
          kind: 'arabicnote',
          title: 'ماذا تعني متسلسلة فورييه في سطرين؟',
          content:
            'بدلاً من وصف دالة دورية صعبة (مثل موجة منشارية أو مربعة) بمعادلة متقطعة، نفكّكها إلى مجموع لا نهائي من موجات sin و cos الناعمة. كلما أضفنا حدوداً أكثر اقترب المنحنى أكثر من الدالة الأصلية!',
        },
        {
          kind: 'embed-fourier-harmonics',
          title: 'جرّب بنفسك: زِد عدد الحدود N وشاهد كيف تُبنى الدالة تدريجياً!',
        },
        {
          kind: 'embed-fourier-3d',
          title: 'نظرة ثلاثية الأبعاد (3D): شاهد كل توافقية منفصلة في محور التردد ثم مجموعها في المقدمة!',
        },
      ],
    },
    {
      id: 'definition',
      titleAr: '2. التعريف والمعاملات الثلاثة (للحفظ مثل اسمك)',
      badge: 'أساسي',
      blocks: [
        {
          kind: 'definition',
          title: 'متسلسلة فورييه على [-π, π]',
          math: 'f(x) \\approx a_0 + \\sum_{n=1}^{\\infty}\\left(a_n\\cos nx + b_n\\sin nx\\right)',
          content: 'نكتب علامة ≈ لأنه عند نقاط القفز (عدم الاتصال) تعطي المتسلسلة منتصف المسافة بين القفزة اليمنى واليسرى.',
        },
        {
          kind: 'memorize',
          title: 'قوانين المعاملات الثلاثة a₀ و aₙ و bₙ',
          math: 'a_0 = \\dfrac{1}{2\\pi}\\int_{-\\pi}^{\\pi} f(x)\\,dx, \\qquad a_n = \\dfrac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(x)\\cos nx\\,dx, \\qquad b_n = \\dfrac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(x)\\sin nx\\,dx',
          content: 'a₀ هو متوسط قيمة الدالة؛ aₙ يقيس كمية cos(nx) داخل الدالة؛ bₙ يقيس كمية sin(nx) داخل الدالة.',
        },
      ],
    },
    {
      id: 'orthogonality',
      titleAr: '3. التعامد (Orthogonality) واستنتاج القوانين',
      blocks: [
        {
          kind: 'formula',
          title: 'حقائق التعامد الخمس على الفترة [-π, π]',
          math: '\\begin{aligned} (1)\\; &\\int_{-\\pi}^{\\pi}\\sin nx\\,dx = 0, & (2)\\; &\\int_{-\\pi}^{\\pi}\\cos nx\\,dx = 0 \\\\ (3)\\; &\\int_{-\\pi}^{\\pi}\\sin mx\\cos nx\\,dx = 0, & (4)\\; &\\int_{-\\pi}^{\\pi}\\sin mx\\sin nx\\,dx = \\int_{-\\pi}^{\\pi}\\cos mx\\cos nx\\,dx = 0 \\; (m\\neq n) \\\\ (5)\\; &\\int_{-\\pi}^{\\pi}\\sin^2 nx\\,dx = \\int_{-\\pi}^{\\pi}\\cos^2 nx\\,dx = \\pi \\end{aligned}',
          content: 'الموجات المختلفة لا تتداخل! لذلك عند ضرب المتسلسلة في cos(mx) وتكاملها، تختفي كل الحدود ما عدا حد m نفسه.',
        },
        {
          kind: 'watchout',
          title: 'انتبه لخطأ في متطابقة ضرب sin·sin في المذكرات!',
          content:
            'الطرف الأيمن الصحيح للمتطابقة هو cos وليس sin:\nsin(mx)sin(nx) = ½[cos((m-n)x) - cos((m+n)x)]\nتأكّد بوضع m = n: يعطي sin²(nx) = ½(1 - cos(2nx)) ✓',
        },
      ],
    },
    {
      id: 'symmetry',
      titleAr: '4. اختصارات الدوال الزوجية والفردية (توفر نصف الحل!)',
      badge: 'سرّ السرعة في الامتحان',
      blocks: [
        {
          kind: 'table',
          title: 'افحص التماثل قبل أن تكتب أي تكامل!',
          headers: ['نوع الدالة', 'المعاملات الصفرية', 'ما يتبقى للحساب'],
          rows: [
            ['فردية: f(-x) = -f(x)', 'a₀ = 0 و aₙ = 0 (لا يوجد cos)', 'bₙ = (2/π) ∫₀^π f(x) sin(nx) dx'],
            ['زوجية: f(-x) = f(x)', 'bₙ = 0 (لا يوجد sin)', 'a₀ = (1/π)∫₀^π f dx  |  aₙ = (2/π)∫₀^π f cos(nx) dx'],
          ],
        },
        {
          kind: 'arabicnote',
          title: 'قيم لا تُنسى في كل مسألة فورييه',
          content: 'sin(nπ) = 0 دائماً لكل n صحيح  •  cos(nπ) = (-1)ⁿ (يعطي -1 للفردي و +1 للزوجي)  •  cos(-nπ) = cos(nπ).',
        },
      ],
    },
    {
      id: 'practice',
      titleAr: '5. حل جميع أسئلة الامتحان والتدريب المرتبطة بهذا الدرس',
      blocks: [
        {
          kind: 'problems-ref',
          title: 'أسئلة Q2(a), Q2(b), Q2(f), Q2(g) + تدريب',
          problemFilter: {
            ids: ['ex-2a', 'ex-2b', 'ex-2f', 'ex-2g', 'fs-prac-1'],
          },
        },
        {
          kind: 'keywords',
          keywords: [
            { en: 'Fourier series', ar: 'متسلسلة فورييه' },
            { en: 'orthogonal', ar: 'متعامد' },
            { en: 'even / odd', ar: 'زوجية / فردية' },
            { en: 'coefficient', ar: 'معامل' },
            { en: 'average value', ar: 'القيمة المتوسطة' },
          ],
        },
      ],
    },
  ],
  youtubeIds: ['3b1b-fourier-series', 'trefor-fs-intro', 'trefor-fs-compute', 'trefor-fs-evenodd', 'fourier-ar-search'],
};
