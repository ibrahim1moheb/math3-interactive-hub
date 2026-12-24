import { Box } from 'lucide-react';
import { LaplaceSurface3D } from '../components/visuals/LaplaceSurface3D';
import { DampingHelix3D } from '../components/visuals/DampingHelix3D';
import { InverseGoldenPlot, LaplaceExpAreaPlot } from '../components/visuals/LaplacePlots2D';

export function LaplaceLabPage() {
  return (
    <div className="space-y-8">
      <header className="glass-card p-6">
        <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-violet-500/15 px-3 py-1 text-xs font-semibold text-violet-700 dark:text-violet-300">
          <Box className="h-3.5 w-3.5" />
          مختبر تفاعلي ثلاثي الأبعاد (WebGL / Three.js)
        </div>
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
          مختبر تحويل لابلاس ثلاثي الأبعاد
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-8 text-slate-600 dark:text-slate-300">
          لا تحفظ القوانين بشكل أعمى! استخدم هذه المشاهد ثلاثية الأبعاد لفهم أين تقع الأقطاب (Poles)، ولماذا تتقارب الدالة فقط داخل منطقة التقارب (ROC)، وكيف يرتبط تحويل لابلاس بتحويل فورييه عند الخط الأصفر (σ = 0).
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          1. سطح مقدار الدالة في مستوى s المركّب
        </h2>
        <LaplaceSurface3D defaultPreset="golden" />
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          2. حلزون التخميد: كيف يقتل <span dir="ltr" className="font-mono">e⁻ᵟᵗ</span> نمو الدالة؟
        </h2>
        <DampingHelix3D />
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-2">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
            مساحة <span dir="ltr" className="font-mono">e⁻ˢᵗ</span> لإثبات <span dir="ltr" className="font-mono">L{'{1}'} = 1/s</span>
          </h3>
          <LaplaceExpAreaPlot />
        </div>
        <div className="space-y-2">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
            الاستجابة الزمنية للسؤال الذهبي (تحقق f(0) = 0)
          </h3>
          <InverseGoldenPlot />
        </div>
      </section>
    </div>
  );
}
