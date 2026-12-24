import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Orbit } from 'lucide-react';
import { MathTex } from '../Math';

interface DampingHelix3DProps {
  compact?: boolean;
}

export function DampingHelix3D({ compact = false }: DampingHelix3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [sigma, setSigma] = useState(0.45);
  const [omega, setOmega] = useState(2.2);
  const [fnType, setFnType] = useState<'const' | 'exp' | 'sin'>('const');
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
    const height = compact ? 300 : 380;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.innerHTML = '';
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(5.2, 3.0, 7.6);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.target.set(0, 0, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.8));

    // Axes: t along X (-4 to +4), Re along Y, Im along Z
    const axes = [
      { pts: [new THREE.Vector3(-4, 0, 0), new THREE.Vector3(4.5, 0, 0)], color: 0x94a3b8 },
      { pts: [new THREE.Vector3(-4, -2, 0), new THREE.Vector3(-4, 2, 0)], color: 0x38bdf8 },
      { pts: [new THREE.Vector3(-4, 0, -2), new THREE.Vector3(-4, 0, 2)], color: 0xa78bfa },
    ];
    axes.forEach((a) => {
      scene.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(a.pts),
          new THREE.LineBasicMaterial({ color: a.color }),
        ),
      );
    });

    // Envelope cone e^{-σt}
    const envTop: THREE.Vector3[] = [];
    const envBot: THREE.Vector3[] = [];
    const helixPts: THREE.Vector3[] = [];
    const colors: number[] = [];

    const Tmax = 6;
    const steps = 280;
    const cStart = new THREE.Color('#38bdf8');
    const cEnd = new THREE.Color('#10b981');
    const cWarn = new THREE.Color('#f43f5e');

    for (let i = 0; i <= steps; i++) {
      const t = (Tmax * i) / steps;
      const x = -4 + (t / Tmax) * 8;
      let f = 1;
      if (fnType === 'exp') f = Math.exp(0.35 * t);
      if (fnType === 'sin') f = Math.cos(2 * t);

      const ampRaw = f * Math.exp(-sigma * t);
      const amp = Math.max(-2.6, Math.min(2.6, ampRaw));
      const re = amp * Math.cos(-omega * t);
      const im = amp * Math.sin(-omega * t);
      helixPts.push(new THREE.Vector3(x, re, im));

      const env = Math.min(2.4, Math.abs(Math.exp((fnType === 'exp' ? 0.35 : 0) - sigma * t)));
      envTop.push(new THREE.Vector3(x, env, 0));
      envBot.push(new THREE.Vector3(x, -env, 0));

      const diverging = fnType === 'exp' && sigma <= 0.35;
      const col = new THREE.Color().lerpColors(cStart, diverging ? cWarn : cEnd, i / steps);
      colors.push(col.r, col.g, col.b);
    }

    const helixGeo = new THREE.BufferGeometry().setFromPoints(helixPts);
    helixGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    scene.add(
      new THREE.Line(
        helixGeo,
        new THREE.LineBasicMaterial({ vertexColors: true, linewidth: 2 }),
      ),
    );

    const envMat = new THREE.LineBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.45 });
    scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(envTop), envMat));
    scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(envBot), envMat));

    // Origin ring
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.98, 1.02, 48),
      new THREE.MeshBasicMaterial({ color: 0x334155, side: THREE.DoubleSide }),
    );
    ring.rotation.y = Math.PI / 2;
    ring.position.x = -4;
    scene.add(ring);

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
      helixGeo.dispose();
    };
  }, [sigma, omega, fnType, compact]);

  const converges = fnType === 'exp' ? sigma > 0.35 : sigma > 0;

  return (
    <div className="glass-card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 bg-slate-100/60 px-4 py-3 dark:border-slate-800 dark:bg-ink-850/70">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-100">
          <Orbit className="h-4 w-4 text-violet-500" />
          <span>حلزون التخميد ثلاثي الأبعاد: <MathTex tex="f(t)\,e^{-(\sigma + i\omega)t}" /></span>
        </div>
        <span
          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
            converges
              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
              : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
          }`}
        >
          {converges ? 'التكامل يتقارب ✓' : 'التكامل يتباعد ✕ (ارفع σ)'}
        </span>
      </div>

      <div className="relative bg-slate-950">
        {webglError ? (
          <div className="flex h-[260px] items-center justify-center text-sm text-slate-300">
            WebGL غير متاح في هذا المتصفح.
          </div>
        ) : (
          <div
            ref={containerRef}
            className="w-full cursor-grab active:cursor-grabbing"
            style={{ height: compact ? 300 : 380 }}
          />
        )}
        <div className="pointer-events-none absolute right-3 top-3 rounded-lg bg-ink-950/75 px-2.5 py-1 text-[11px] text-slate-300">
          المحور الأفقي: الزمن <span className="font-mono" dir="ltr">t</span> • الدوران: <span className="font-mono" dir="ltr">(Re, Im)</span>
        </div>
      </div>

      <div className="space-y-3 p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex gap-1.5">
            {([
              ['const', 'f(t) = 1'],
              ['exp', 'f(t) = e⁰·³⁵ᵗ'],
              ['sin', 'f(t) = cos(2t)'],
            ] as const).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFnType(key)}
                className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition ${
                  fnType === key
                    ? 'bg-violet-500 text-white'
                    : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-ink-900 dark:text-slate-300'
                }`}
                dir="ltr"
              >
                {label}
              </button>
            ))}
          </div>

          <label className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
            <span className="font-mono" dir="ltr">σ = {sigma.toFixed(2)}</span>
            <input
              type="range"
              min={0}
              max={1.2}
              step={0.05}
              value={sigma}
              onChange={(e) => setSigma(parseFloat(e.target.value))}
              className="w-28 accent-emerald-500"
            />
          </label>

          <label className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
            <span className="font-mono" dir="ltr">ω = {omega.toFixed(1)}</span>
            <input
              type="range"
              min={0}
              max={6}
              step={0.2}
              value={omega}
              onChange={(e) => setOmega(parseFloat(e.target.value))}
              className="w-28 accent-violet-500"
            />
          </label>
        </div>

        <p className="text-xs leading-7 text-slate-600 dark:text-slate-300">
          جرّب اختيار <span className="font-mono" dir="ltr">f(t) = e⁰·³⁵ᵗ</span> ثم خفّض σ لأقل من 0.35: سترى الحلزون ينفجر إلى ما لا نهاية! ارفع σ فوق 0.35 فينكمش نحو الصفر ويتقارب التكامل (وهذا بالضبط معنى شرط <span className="font-mono" dir="ltr">s &gt; a</span>!).
        </p>
      </div>
    </div>
  );
}
