import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Box, RotateCcw, Sliders } from 'lucide-react';
import { MathTex } from '../Math';

export type LaplacePresetId = 'exp' | 'sin' | 'cos' | 'sinh' | 'damped' | 'golden';

interface PresetConfig {
  id: LaplacePresetId;
  labelAr: string;
  tex: string;
  hasA: boolean;
  hasB: boolean;
  defaultA: number;
  defaultB: number;
  rocLabel: (a: number, b: number) => string;
  poles: (a: number, b: number) => { re: number; im: number; label: string }[];
  evalMag: (sigma: number, omega: number, a: number, b: number) => number;
  rocSigma: (a: number) => number;
  noteAr: string;
}

const cmul = (r1: number, i1: number, r2: number, i2: number): [number, number] => [
  r1 * r2 - i1 * i2,
  r1 * i2 + i1 * r2,
];

const cdivMag = (nr: number, ni: number, dr: number, di: number) => {
  const denom = Math.hypot(dr, di);
  if (denom < 1e-4) return 100;
  return Math.hypot(nr, ni) / denom;
};

export const SURFACE_PRESETS: PresetConfig[] = [
  {
    id: 'golden',
    labelAr: 'السؤال الذهبي (4/6 امتحانات)',
    tex: 'F(s) = \\dfrac{25}{s^3(s^2 + 4s + 5)}',
    hasA: false,
    hasB: false,
    defaultA: -2,
    defaultB: 1,
    rocLabel: () => 'Re(s) > 0',
    poles: () => [
      { re: 0, im: 0, label: 's = 0 (قطب مكرر ×3)' },
      { re: -2, im: 1, label: 's = -2 + i' },
      { re: -2, im: -1, label: 's = -2 - i' },
    ],
    evalMag: (sigma, omega) => {
      const [s2r, s2i] = cmul(sigma, omega, sigma, omega);
      const [s3r, s3i] = cmul(s2r, s2i, sigma, omega);
      const qr = s2r + 4 * sigma + 5;
      const qi = s2i + 4 * omega;
      const [dr, di] = cmul(s3r, s3i, qr, qi);
      return cdivMag(25, 0, dr, di);
    },
    rocSigma: () => 0,
    noteAr: 'لاحظ البركان العملاق عند s = 0 (مكرر 3 مرات) والبركانين المتماثلين عند s = -2 ± i (وهما المسؤولان عن e⁻²ᵗ cos t و e⁻²ᵗ sin t)!',
  },
  {
    id: 'damped',
    labelAr: 'إزاحة + تذبذب: eᵃᵗ sin(bt)',
    tex: 'F(s) = \\dfrac{b}{(s - a)^2 + b^2}',
    hasA: true,
    hasB: true,
    defaultA: -1,
    defaultB: 2,
    rocLabel: (a) => `Re(s) > ${a.toFixed(1)}`,
    poles: (a, b) => [
      { re: a, im: b, label: `s = ${a.toFixed(1)} + ${b.toFixed(1)}i` },
      { re: a, im: -b, label: `s = ${a.toFixed(1)} - ${b.toFixed(1)}i` },
    ],
    evalMag: (sigma, omega, a, b) => {
      const sr = sigma - a;
      const si = omega;
      const [s2r, s2i] = cmul(sr, si, sr, si);
      return cdivMag(b, 0, s2r + b * b, s2i);
    },
    rocSigma: (a) => a,
    noteAr: 'كلما حرّكت a لليسار زاد التخميد eᵃᵗ، وكلما زدت b تباعد القطبان عمودياً وزاد تردد الموجة sin(bt)!',
  },
  {
    id: 'exp',
    labelAr: 'دالة أسية: eᵃᵗ',
    tex: 'F(s) = \\dfrac{1}{s - a}',
    hasA: true,
    hasB: false,
    defaultA: 0.5,
    defaultB: 1,
    rocLabel: (a) => `Re(s) > ${a.toFixed(1)}`,
    poles: (a) => [{ re: a, im: 0, label: `s = ${a.toFixed(1)}` }],
    evalMag: (sigma, omega, a) => cdivMag(1, 0, sigma - a, omega),
    rocSigma: (a) => a,
    noteAr: 'قطب واحد فقط على المحور الحقيقي عند s = a. منطقة التقارب (ROC) هي كل ما يقع على يمين القطب.',
  },
  {
    id: 'sin',
    labelAr: 'جيب: sin(bt)',
    tex: 'F(s) = \\dfrac{b}{s^2 + b^2}',
    hasA: false,
    hasB: true,
    defaultA: 0,
    defaultB: 2,
    rocLabel: () => 'Re(s) > 0',
    poles: (_, b) => [
      { re: 0, im: b, label: `s = +${b.toFixed(1)}i` },
      { re: 0, im: -b, label: `s = -${b.toFixed(1)}i` },
    ],
    evalMag: (sigma, omega, _, b) => {
      const [s2r, s2i] = cmul(sigma, omega, sigma, omega);
      return cdivMag(b, 0, s2r + b * b, s2i);
    },
    rocSigma: () => 0,
    noteAr: 'القطبان يقعان مباشرةً على المحور التخيلي σ = 0 — ولهذا تتذبذب الدالة للأبد بدون تخميد أو تضخّم!',
  },
  {
    id: 'cos',
    labelAr: 'جيب تمام: cos(bt)',
    tex: 'F(s) = \\dfrac{s}{s^2 + b^2}',
    hasA: false,
    hasB: true,
    defaultA: 0,
    defaultB: 2,
    rocLabel: () => 'Re(s) > 0',
    poles: (_, b) => [
      { re: 0, im: b, label: `s = +${b.toFixed(1)}i` },
      { re: 0, im: -b, label: `s = -${b.toFixed(1)}i` },
    ],
    evalMag: (sigma, omega, _, b) => {
      const [s2r, s2i] = cmul(sigma, omega, sigma, omega);
      return cdivMag(sigma, omega, s2r + b * b, s2i);
    },
    rocSigma: () => 0,
    noteAr: 'نفس قطبي sin(bt)، لكن وجود s في البسط يصنع صفراً (Zero) عند نقطة الأصل s = 0!',
  },
  {
    id: 'sinh',
    labelAr: 'جيب زائدي: sinh(at)',
    tex: 'F(s) = \\dfrac{a}{s^2 - a^2}',
    hasA: true,
    hasB: false,
    defaultA: 1.5,
    defaultB: 1,
    rocLabel: (a) => `Re(s) > ${Math.abs(a).toFixed(1)}`,
    poles: (a) => {
      const v = Math.abs(a);
      return [
        { re: v, im: 0, label: `s = +${v.toFixed(1)}` },
        { re: -v, im: 0, label: `s = -${v.toFixed(1)}` },
      ];
    },
    evalMag: (sigma, omega, a) => {
      const [s2r, s2i] = cmul(sigma, omega, sigma, omega);
      return cdivMag(Math.abs(a), 0, s2r - a * a, s2i);
    },
    rocSigma: (a) => Math.abs(a),
    noteAr: 'مقارنةً بـ sin: القطبان دارا 90° ليقعا على المحور الحقيقي ±a لأن المقام s² - a²!',
  },
];

function heightColor(t: number): THREE.Color {
  // Smooth academic spectrum: deep indigo -> cyan -> emerald -> amber -> rose
  const c = new THREE.Color();
  if (t < 0.25) {
    c.lerpColors(new THREE.Color('#1e293b'), new THREE.Color('#0284c7'), t / 0.25);
  } else if (t < 0.5) {
    c.lerpColors(new THREE.Color('#0284c7'), new THREE.Color('#10b981'), (t - 0.25) / 0.25);
  } else if (t < 0.78) {
    c.lerpColors(new THREE.Color('#10b981'), new THREE.Color('#f59e0b'), (t - 0.5) / 0.28);
  } else {
    c.lerpColors(new THREE.Color('#f59e0b'), new THREE.Color('#f43f5e'), (t - 0.78) / 0.22);
  }
  return c;
}

interface LaplaceSurface3DProps {
  defaultPreset?: LaplacePresetId;
  compact?: boolean;
}

export function LaplaceSurface3D({
  defaultPreset = 'damped',
  compact = false,
}: LaplaceSurface3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const [presetId, setPresetId] = useState<LaplacePresetId>(defaultPreset);
  const preset = SURFACE_PRESETS.find((p) => p.id === presetId) ?? SURFACE_PRESETS[0];

  const [aVal, setAVal] = useState(preset.defaultA);
  const [bVal, setBVal] = useState(preset.defaultB);
  const [showRoc, setShowRoc] = useState(true);
  const [showSlice, setShowSlice] = useState(true);
  const [webglError, setWebglError] = useState(false);

  const handleSelectPreset = (id: LaplacePresetId) => {
    const next = SURFACE_PRESETS.find((p) => p.id === id) ?? SURFACE_PRESETS[0];
    setPresetId(id);
    setAVal(next.defaultA);
    setBVal(next.defaultB);
  };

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
    const height = compact ? 360 : 440;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.innerHTML = '';
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(7.5, 6.2, 8.2);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 4;
    controls.maxDistance = 22;
    controls.target.set(0, 1.0, 0);
    controlsRef.current = controls;

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.65));
    const dir = new THREE.DirectionalLight(0xe0f2fe, 1.1);
    dir.position.set(6, 12, 8);
    scene.add(dir);

    // Base grid representing the s-plane (σ = x, ω = z)
    const grid = new THREE.GridHelper(8, 16, 0x38bdf8, 0x334155);
    grid.position.y = -0.02;
    scene.add(grid);

    // Axes lines
    const sigmaLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-4.2, 0, 0), new THREE.Vector3(4.2, 0, 0)]),
      new THREE.LineBasicMaterial({ color: 0x38bdf8 }),
    );
    const omegaLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, -4.2), new THREE.Vector3(0, 0, 4.2)]),
      new THREE.LineBasicMaterial({ color: 0xa78bfa }),
    );
    scene.add(sigmaLine, omegaLine);

    // Surface mesh
    const segs = 72;
    const size = 8;
    const half = size / 2;
    const maxH = 3.2;
    const geo = new THREE.PlaneGeometry(size, size, segs, segs);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);

    for (let i = 0; i < pos.count; i++) {
      const sigma = pos.getX(i);
      const omega = pos.getZ(i);
      const raw = preset.evalMag(sigma, omega, aVal, bVal);
      // Soft log compression so poles look tall without flattening the whole landscape
      const h = Math.min(maxH, Math.log1p(raw * 1.15) * 1.05);
      pos.setY(i, h);
      const c = heightColor(Math.min(1, h / maxH));
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();

    const surfaceMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      side: THREE.DoubleSide,
      roughness: 0.38,
      metalness: 0.12,
      transparent: true,
      opacity: 0.9,
    });
    scene.add(new THREE.Mesh(geo, surfaceMat));

    // Pole vertical glowing markers
    const poles = preset.poles(aVal, bVal);
    poles.forEach((p) => {
      if (Math.abs(p.re) <= half && Math.abs(p.im) <= half) {
        const cyl = new THREE.Mesh(
          new THREE.CylinderGeometry(0.05, 0.08, maxH + 0.45, 16),
          new THREE.MeshBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.9 }),
        );
        cyl.position.set(p.re, (maxH + 0.45) / 2, p.im);
        scene.add(cyl);

        const cap = new THREE.Mesh(
          new THREE.SphereGeometry(0.14, 16, 16),
          new THREE.MeshBasicMaterial({ color: 0xfda4af }),
        );
        cap.position.set(p.re, maxH + 0.5, p.im);
        scene.add(cap);
      }
    });

    // ROC half-plane shaded region
    if (showRoc) {
      const rSig = Math.max(-half, Math.min(half, preset.rocSigma(aVal)));
      const w = half - rSig;
      if (w > 0.05) {
        const rocGeo = new THREE.PlaneGeometry(w, size);
        rocGeo.rotateX(-Math.PI / 2);
        const rocMesh = new THREE.Mesh(
          rocGeo,
          new THREE.MeshBasicMaterial({
            color: 0x10b981,
            transparent: true,
            opacity: 0.18,
            side: THREE.DoubleSide,
            depthWrite: false,
          }),
        );
        rocMesh.position.set(rSig + w / 2, 0.02, 0);
        scene.add(rocMesh);
      }
    }

    // Imaginary axis slice (σ = 0 => Fourier transform connection!)
    if (showSlice) {
      const slicePts: THREE.Vector3[] = [];
      for (let k = 0; k <= 120; k++) {
        const om = -half + (size * k) / 120;
        const raw = preset.evalMag(0, om, aVal, bVal);
        const h = Math.min(maxH, Math.log1p(raw * 1.15) * 1.05) + 0.05;
        slicePts.push(new THREE.Vector3(0, h, om));
      }
      const sliceLine = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(slicePts),
        new THREE.LineBasicMaterial({ color: 0xfef08a, linewidth: 2 }),
      );
      scene.add(sliceLine);
    }

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!el) return;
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
      geo.dispose();
      surfaceMat.dispose();
    };
  }, [preset, aVal, bVal, showRoc, showSlice, compact]);

  const resetCamera = () => {
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.set(7.5, 6.2, 8.2);
      controlsRef.current.target.set(0, 1.0, 0);
      controlsRef.current.update();
    }
  };

  return (
    <div className="glass-card overflow-hidden">
      {/* Header / Preset pills */}
      <div className="border-b border-slate-200/70 bg-slate-100/60 p-4 dark:border-slate-800 dark:bg-ink-850/70">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Box className="h-4 w-4 text-sky-500" />
            <span className="text-sm font-bold text-slate-800 dark:text-slate-100">
              مستكشف سطح لابلاس ثلاثي الأبعاد: <MathTex tex="|F(\sigma + i\omega)|" />
            </span>
          </div>
          <button
            type="button"
            onClick={resetCamera}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300/80 px-2.5 py-1 text-xs font-medium text-slate-600 transition hover:text-sky-500 dark:border-slate-700 dark:text-slate-300"
          >
            <RotateCcw className="h-3 w-3" />
            إعادة الزاوية
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {SURFACE_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => handleSelectPreset(p.id)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                presetId === p.id
                  ? 'bg-sky-500 text-white shadow-sm'
                  : 'border border-slate-300/80 bg-white/70 text-slate-700 hover:border-sky-400 dark:border-slate-700 dark:bg-ink-900 dark:text-slate-300'
              }`}
            >
              {p.labelAr}
            </button>
          ))}
        </div>
      </div>

      {/* Viewport */}
      <div className="relative bg-slate-950">
        {webglError ? (
          <div className="flex h-[320px] items-center justify-center p-6 text-center text-sm text-slate-300">
            متصفحك لا يدعم WebGL حالياً. يمكنك تصفح الشرح والمعادلات والرسوم ثنائية الأبعاد بشكل طبيعي.
          </div>
        ) : (
          <div
            ref={containerRef}
            className="w-full cursor-grab active:cursor-grabbing"
            style={{ height: compact ? 360 : 440 }}
          />
        )}

        {/* Corner Legend */}
        <div className="pointer-events-none absolute right-3 top-3 space-y-1 rounded-xl border border-white/10 bg-ink-950/75 px-3 py-2 text-[11px] text-slate-200 backdrop-blur">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
            <span>الأقطاب (Poles)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500/70" />
            <span>منطقة التقارب (ROC): <span className="math-ltr inline-block font-mono whitespace-nowrap" dir="ltr">{preset.rocLabel(aVal, bVal)}</span></span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-0.5 w-3 bg-yellow-200" />
            <span>مقطع فورييه (<span className="font-mono" dir="ltr">σ = 0</span>)</span>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-3 left-3 rounded-lg bg-ink-950/70 px-2.5 py-1 text-[11px] text-slate-300">
          اسحب للتدوير • عجلة الماوس للتكبير
        </div>
      </div>

      {/* Controls & Explanation */}
      <div className="space-y-3 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <MathTex tex={preset.tex} display className="my-0 flex-1 min-w-[200px]" />
          <div className="flex flex-wrap gap-1.5">
            {preset.poles(aVal, bVal).map((p, idx) => (
              <span
                key={idx}
                className="rounded-full bg-rose-500/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-rose-700 dark:text-rose-300"
                dir="ltr"
              >
                {p.label}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 rounded-xl border border-slate-200/70 bg-slate-50/70 px-4 py-2.5 dark:border-slate-800 dark:bg-ink-850/70">
          <Sliders className="h-4 w-4 text-sky-500" />
          {preset.hasA && (
            <label className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
              <span className="font-mono" dir="ltr">a = {aVal.toFixed(1)}</span>
              <input
                type="range"
                min={-3}
                max={2.5}
                step={0.1}
                value={aVal}
                onChange={(e) => setAVal(parseFloat(e.target.value))}
                className="w-28 accent-sky-500"
              />
            </label>
          )}
          {preset.hasB && (
            <label className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
              <span className="font-mono" dir="ltr">b = {bVal.toFixed(1)}</span>
              <input
                type="range"
                min={0.5}
                max={3.5}
                step={0.1}
                value={bVal}
                onChange={(e) => setBVal(parseFloat(e.target.value))}
                className="w-28 accent-violet-500"
              />
            </label>
          )}
          <label className="flex cursor-pointer items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
            <input
              type="checkbox"
              checked={showRoc}
              onChange={(e) => setShowRoc(e.target.checked)}
              className="accent-emerald-500"
            />
            إظهار ROC
          </label>
          <label className="flex cursor-pointer items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
            <input
              type="checkbox"
              checked={showSlice}
              onChange={(e) => setShowSlice(e.target.checked)}
              className="accent-yellow-400"
            />
            مقطع σ = 0
          </label>
        </div>

        <p className="text-xs leading-7 text-slate-600 dark:text-slate-300">
          {preset.noteAr}
        </p>
      </div>
    </div>
  );
}
