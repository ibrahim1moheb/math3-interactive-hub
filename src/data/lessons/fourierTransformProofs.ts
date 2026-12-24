import type { LessonContent } from '../../types/curriculum';

export const fourierTransformProofsContent: LessonContent = {
  lessonId: 'fourier-transform-proofs',
  bigIdeaAr:
    'أهلاً بك في أهم درس في الامتحان كله! برهان نظرية المشتقة ظهر في 5 من أصل 6 امتحانات سابقة — أي بأعلى أولوية ممكنة في المقرر. سنفهم كل سطر فيه بحيث تكتبه في الامتحان من ذاكرتك بدقة 100%.',
  sections: [
    {
      id: 'derivative-theorem',
      titleAr: '1. نظرية المشتقة — الأولوية #1 (5 من 6 امتحانات!)',
      badge: 'أساسي جداً',
      blocks: [
        {
          kind: 'memorize',
          title: 'نص نظرية المشتقة لتحويل فورييه',
          math: '\\mathcal{F}_x\\!\\left[f^{(n)}(x)\\right](k) = (2\\pi i k)^n\\,\\mathcal{F}_x[f(x)](k)',
          content: 'الاشتقاق n مرة في عالم x يتحوّل إلى ضرب بسيط في (2πik)ⁿ في عالم التردد k — تماماً كما حوّل لابلاس التفاضل إلى جبر!',
        },
        {
          kind: 'examtip',
          title: 'النقاط الأربع التي يصحح عليها دكتور المادة',
          content:
            '1) اذكر شرط التلاشي: f(x) → 0 (ومشتقاتها) عند x → ±∞.\n2) اختر في التكامل بالتجزئة: u = e⁻²πⁱᵏˣ و dv = f\'(x)dx.\n3) برّر اختفاء الحد الحدي: لأن |e⁻²πⁱᵏˣ| = 1 و f(x) → 0 عند ±∞.\n4) وضّح خطوة n = 2 ثم التعميم بالتكرار n مرة.',
        },
      ],
    },
    {
      id: 'moments-theorem',
      titleAr: '2. نظرية العزوم Uₙ (البرهان الثاني)',
      blocks: [
        {
          kind: 'memorize',
          title: 'قانون العزوم (Moments Theorem)',
          math: 'U_n = \\int_{-\\infty}^{\\infty} x^n f(x)\\,dx = \\dfrac{F^{(n)}(0)}{(-2\\pi i)^n}',
          content: 'الرمز F⁽ⁿ⁾(0) يعني: اشتق تحويل فورييه F(k) عدد n مرة بالنسبة إلى k، ثم عوض k = 0. ولحالة n = 0 نجد أن U₀ = F(0) وهو المساحة الكلية تحت f(x)!',
        },
        {
          kind: 'watchout',
          title: 'احذر الخلط بين إشارتي البرهانين!',
          content:
            '• في نظرية المشتقة (Q3a): المضروب في الأعلى موجب (+2πik)ⁿ.\n• في نظرية العزوم (Q3b): المقام في الأسفل سالب (-2πi)ⁿ لأنه يأتي من اشتقاق الأس e⁻²πⁱᵏˣ بالنسبة إلى k!',
        },
      ],
    },
    {
      id: 'practice',
      titleAr: '3. البرهانان الكاملان خطوة بخطوة (Q3(a) و Q3(b))',
      blocks: [
        {
          kind: 'problems-ref',
          title: 'درّب نفسك على كتابتهما غيباً الآن',
          problemFilter: {
            ids: ['ex-3a', 'ex-3b', 'ft-prac-1'],
          },
        },
        {
          kind: 'keywords',
          keywords: [
            { en: 'derivative theorem', ar: 'نظرية المشتقة' },
            { en: 'boundary term', ar: 'الحد الحدي' },
            { en: 'moments', ar: 'العزوم' },
            { en: 'prove that', ar: 'برهن أن' },
            { en: 'integration by parts', ar: 'التكامل بالتجزئة' },
          ],
        },
      ],
    },
  ],
  youtubeIds: ['3b1b-fourier-transform', 'fourier-ar-search'],
};
