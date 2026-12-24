# منصة الرياضيات 3 التفاعلية (MATH201 Interactive Hub)

موقع تعليمي تفاعلي مبني بـ **React + TypeScript + Vite + Tailwind CSS + KaTeX + Three.js** ومُجهّز للرفع التلقائي على **GitHub Pages**، لطلاب كلية الحاسبات والمعلومات — جامعة كفر الشيخ.

## ما يوجد الآن vs. ما ينقص الموقع

- ✅ **وحدة الأدوات الرياضية** (ملخص فرعي ومختصر)
- ✅ **وحدة تحويلات لابلاس بالكامل**:
  - الدرس 1: أساسيات لابلاس + برهان القواعد 1 و 2 و 3 (`tⁿ`) + جدول الـ 10 قواعد
  - الدرس 2: التمييز بين `sin/cos/sinh/cosh` + الإزاحة الأولى + الضرب في `tⁿ` + مقدمة العكسي + تصحيح خطأ المذكرات
  - الدرس 3: التحويل العكسي + الكسور الجزئية + إكمال المربع + السؤال الذهبي `25 / s³(s²+4s+5)` و `25 / s²(s²+4s+5)`
  - مختبر 3D تفاعلي بـ Three.js (سطح `|F(s)|` والأقطاب و ROC وحلزون التخميد)
  - جميع أسئلة امتحانات لابلاس السابقة (**18 سؤالاً**: 14 أمامي + 4 عكسي) + أمثلة المحاضرات + 16 تدريب إضافي
  - روابط يوتيوب منتقاة (عربي + English)
- ⏳ **دروس ناقصة (بالطلب لاحقاً)**: متسلسلات فورييه (4–5)، تحويل فورييه المركب وبراهينه (6)، أخذ العينات وتحويل Z و MATLAB (7–8).

## التشغيل المحلي

```bash
npm install
npm run dev
```

## الرفع على GitHub Pages

1. أنشئ مستودعاً جديداً على GitHub وادفع الملفات إليه:
   ```bash
   git init
   git add .
   git commit -m "Initial release: Laplace Transform interactive hub"
   git branch -M main
   git remote add origin https://github.com/<USERNAME>/<REPO>.git
   git push -u origin main
   ```
2. من إعدادات المستودع: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. ملف `.github/workflows/deploy.yml` سيبني وينشر الموقع تلقائياً عند كل `git push`.

## كيف نضيف درساً جديداً لاحقاً؟

1. أضف ملف الدرس في `src/data/lessons/<lesson>.ts`.
2. سجّله في `src/data/lessons/index.ts`.
3. غيّر `status` في `src/data/curriculum.ts` من `'missing'` إلى `'complete'`.
تتحدّث القوائم الجانبية وشريط التقدم ولوحة المنهج تلقائياً!
