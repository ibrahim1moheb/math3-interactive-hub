import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Box } from 'lucide-react';

export function FourierWaves3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<'sawtooth' | 'step'>('step');
  const [harmonics, setHarmonics] = useState(5);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setWebglError(true);
      return;
    }

    const width = el.clientWidth || 640;
    const height = 340;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.innerHTML = '';
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(6.5, 4.4, 8.2);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.target.set(0, 0.2, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.8));

    // Base grid in X (space) - Z (frequency n)
    const grid = new THREE.GridHelper(9, 12, 0x64748b, 0x1e293b);
    grid.position.y = -1.6;
    scene.add(grid);

    const xSamples = 180;
    const sumVals = new Float32Array(xSamples + 1);
    const palette = [0x38bdf8, 0x22d3ee, 0x10b981, 0xf59e0b, 0xfb7185, 0xc084fc, 0x818cf8];

    // Add each harmonic separated along Z-axis (frequency domain!)
    let drawn = 0;
    for (let n = 1; n <= 15 && drawn < harmonics; n++) {
      if (mode === 'step' && n % 2 === 0) continue;
      const coeff =
        mode === 'step' ? 1.5 / n : (1.15 * Math.pow(-1, n + 1)) / n;
      const z = -1.0 - drawn * 0.68;

      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= xSamples; i++) {
        const u = (i / xSamples) * 2 - 1;
        const x = u * 4.2;
        const theta = u * Math.PI;
        const y = coeff * Math.sin(n * theta);
        sumVals[i] += y;
        pts.push(new THREE.Vector3(x, y, z));
      }

      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const col = palette[drawn % palette.length];
      scene.add(new THREE.Line(geo, new THREE.LineBasicMaterial({ color: col })));

      // Vertical bar representing coefficient amplitude (frequency spectrum)
      const barH = Math.max(0.08, Math.abs(coeff) * 1.4);
      const bar = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, barH, 0.18),
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.75 }),
      );
      bar.position.set(4.5, -1.6 + barH / 2, z);
      scene.add(bar);

      drawn++;
    }

    // Sum wave in front plane (z = +1.8)
    const sumPts: THREE.Vector3[] = [];
    for (let i = 0; i <= xSamples; i++) {
      const u = (i / xSamples) * 2 - 1;
      sumPts.push(new THREE.Vector3(u * 4.2, sumVals[i], 1.6));
    }
    scene.add(
      new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(sumPts),
        new THREE.LineBasicMaterial({ color: 0xfef08a }),
      ),
    );

    // Semi-transparent glass divider for the summed wave
    const glass = new THREE.Mesh(
      new THREE.PlaneGeometry(8.8, 3.6),
      new THREE.MeshBasicMaterial({
        color: 0xa78bfa,
        transparent: true,
        opacity: 0.06,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );
    glass.position.set(0, 0, 1.6);
    scene.add(glass);

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      const w = el.clientWidth || 640;
      camera.aspect = w / height;
      camera.updateProjectionMatrix();
      renderer.setSize(w, height);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      controls.dispose();
      renderer.dispose();
    };
  }, [mode, harmonics]);

  return (
    <div className="glass-card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 bg-slate-100/60 px-4 py-3 dark:border-slate-800 dark:bg-ink-850/70">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-100">
          <Box className="h-4 w-4 text-sky-500" />
          <span>تحليل فورييه ثلاثي الأبعاد: الموجات النقية + طيف التردد + المجموع</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setMode('step')}
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
              mode === 'step' ? 'bg-sky-500 text-white' : 'border border-slate-300 dark:border-slate-700'
            }`}
          >
            دالة الخطوة
          </button>
          <button
            type="button"
            onClick={() => setMode('sawtooth')}
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
              mode === 'sawtooth' ? 'bg-sky-500 text-white' : 'border border-slate-300 dark:border-slate-700'
            }`}
          >
            f(x)=x
          </button>
          <label className="flex items-center gap-1.5 text-[11px] font-medium">
            <span className="font-mono" dir="ltr">K = {harmonics}</span>
            <input
              type="range"
              min={1}
              max={7}
              value={harmonics}
              onChange={(e) => setHarmonics(parseInt(e.target.value, 10))}
              className="w-20 accent-sky-500"
            />
          </label>
        </div>
      </div>

      <div className="relative bg-slate-950">
        {webglError ? (
          <div className="flex h-[280px] items-center justify-center text-sm text-slate-300">
            WebGL غير متاح في هذا المتصفح.
          </div>
        ) : (
          <div ref={containerRef} className="h-[340px] w-full cursor-grab active:cursor-grabbing" />
        )}
        <div className="pointer-events-none absolute right-3 top-3 space-y-1 rounded-xl bg-ink-950/75 px-3 py-2 text-[11px] text-slate-200">
          <div className="flex items-center gap-1.5">
            <span className="h-0.5 w-3 bg-yellow-200" />
            <span>الموجة الكلية (في الأمام)</span>
          </div>
          <div>الأمواج الملوّنة: توافقيات <span className="font-mono" dir="ltr">sin(nx)</span></div>
          <div>الأعمدة الجانبية: طيف التردد <span className="font-mono" dir="ltr">|bₙ|</span></div>
        </div>
      </div>

      <p className="p-4 text-xs leading-7 text-slate-600 dark:text-slate-300">
        هذه الصورة تختصر العلاقة بين <strong>متسلسلة فورييه</strong> و<strong>تحويل فورييه</strong>: من الأمام ترى الموجة الكلية (نطاق الزمن/المكان)، ومن الجانب ترى الأعمدة الملوّنة مرتّبة حسب التردد (نطاق التردد <span className="font-mono" dir="ltr">Frequency Spectrum</span>)!
      </p>
    </div>
  );
}
