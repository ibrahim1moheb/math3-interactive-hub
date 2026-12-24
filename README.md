# منصة الرياضيات 3 التفاعلية (MATH201 Interactive Hub)

موقع تعليمي تفاعلي مبني بـ **React + TypeScript + Vite + Tailwind CSS + KaTeX + Three.js** ومُجهّز للرفع التلقائي على **GitHub Pages**، لطلاب كلية الحاسبات والمعلومات — جامعة كفر الشيخ.

## ما يوجد الآن vs. ما ينقص الموقع

- ✅ **وحدة الأدوات الرياضية** (ملخص فرعي ومختصر)
- ✅ **وحدة تحويلات لابلاس بالكامل** (18 سؤال امتحان + مختبر 3D + تدريبات)
- ✅ **وحدة متسلسلات وتحويل فورييه بالكامل** (10 أسئلة امتحان متضمنة برهان المشتقة 5/6 + مُركّب توافقيات 2D + تحليل موجات 3D + تدريبات)
- ⏳ **دروس ناقصة (بالطلب لاحقاً)**: أخذ العينات وتحويل Z و MATLAB (محاضرتا 7–8 فقط!).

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
