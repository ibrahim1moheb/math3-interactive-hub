import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Box, Sliders } from 'lucide-react';
import { MathTex } from '../Math';

type ZPresetId = 'step' | 'exp' | 'cos' | 'pulse';

const cmul = (r1: number, i1: number, r2: number, i2: number): [number, number] => [
  r1 * r2 - i1 * i2,
  r1 * i2 + i1 * r2,
];

const cdivMag = (nr: number, ni: number, dr: number, di: number) => {
  const denom = Math.hypot(dr, di);
  if (denom < 1e-4) return 100;
  return Math.hypot(nr, ni) / denom;
};

function heightColor(t: number): THREE.Color {
  const c = new THREE.Color();
  if (t < 0.3) c.lerpColors(new THREE.Color('#0f172a'), new THREE.Color('#10b981'), t / 0.3);
  else if (t < 0.65) c.lerpColors(new THREE.Color('#10b981'), new THREE.Color('#38bdf8'), (t - 0.3) / 0.35);
  else if (t < 0.85) c.lerpColors(new THREE.Color('#38bdf8'), new THREE.Color('#f59e0b'), (t - 0.65) / 0.2);
  else c.lerpColors(new THREE.Color('#f59e0b'), new THREE.Color('#f43f5e'), (t - 0.85) / 0.15);
  return c;
}

export function ZPlane3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [preset, setPreset] = useState<ZPresetId>('cos');
  const [param, setParam] = useState(0.8);
  const [webglError, setWebglError] = useState(false);

  const meta = {
    step: {
      label: 'u(n) — وحدة',
      tex: 'X(z) = \\dfrac{z}{z - 1}, \\quad |z| > 1',
      poles: [{ re: 1, im: 0 }],
      zeros: [{ re: 0, im: 0 }],
      rocR: 1,
      stable: false,
      note: 'قطب عند z = 1 على دائرة الوحدة مباشرةً، وصفر عند الأصل z = 0.',
    },
    exp: {
      label: 'Kⁿ — أسية (Q4b)',
      tex: `X(z) = \\dfrac{z}{z - ${param.toFixed(2)}}, \\quad |z| > ${Math.abs(param).toFixed(2)}`,
      poles: [{ re: param, im: 0 }],
      zeros: [{ re: 0, im: 0 }],
      rocR: Math.abs(param),
      stable: Math.abs(param) < 1,
      note: Math.abs(param) < 1
        ? 'القطب داخل دائرة الوحدة |z| = 1 ⇒ النظام مستقر ومتناقص!'
        : 'القطب خارج دائرة الوحدة |z| = 1 ⇒ المتتابعة تتضخّم وغير مستقرة!',
    },
    cos: {
      label: 'aⁿ cos(nπ/2) (Q4d)',
      tex: `X(z) = \\dfrac{z^2}{z^2 + ${Math.pow(param, 2).toFixed(2)}}, \\quad |z| > ${Math.abs(param).toFixed(2)}`,
      poles: [
        { re: 0, im: param },
        { re: 0, im: -param },
      ],
      zeros: [{ re: 0, im: 0 }],
      rocR: Math.abs(param),
      stable: Math.abs(param) < 1,
      note: 'قطبان تخيليان متماثلان عند z = ±ja وصفر مزدوج عند الأصل z = 0 (ولهذا X(0) = 0 في رسم MATLAB!).',
    },
    pulse: {
      label: 'δ(n) — نبضة',
      tex: 'X(z) = 1 \\quad (\\text{كل مستوى } z)',
      poles: [],
      zeros: [],
      rocR: 0,
      stable: true,
      note: 'سطح مسطح بارتفاع ثابت 1 في كل مكان — لا توجد أقطاب ولا أصفار!',
    },
  }[preset];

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
    const height = 380;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.innerHTML = '';
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(4.8, 4.4, 5.2);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.target.set(0, 0.7, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const dir = new THREE.DirectionalLight(0xd1fae5, 1.0);
    dir.position.set(5, 10, 6);
    scene.add(dir);

    const size = 5;
    const segs = 68;
    const scale = 1.6; // visual radius of unit circle |z|=1
    const maxH = 2.6;

    const geo = new THREE.PlaneGeometry(size, size, segs, segs);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);

    for (let i = 0; i < pos.count; i++) {
      const re = pos.getX(i) / scale;
      const im = pos.getZ(i) / scale;
      let mag = 1;
      if (preset === 'step') mag = cdivMag(re, im, re - 1, im);
      else if (preset === 'exp') mag = cdivMag(re, im, re - param, im);
      else if (preset === 'cos') {
        const [z2r, z2i] = cmul(re, im, re, im);
        mag = cdivMag(z2r, z2i, z2r + param * param, z2i);
      }
      const h = Math.min(maxH, Math.log1p(mag * 0.9) * 1.1);
      pos.setY(i, h);
      const col = heightColor(Math.min(1, h / maxH));
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    scene.add(
      new THREE.Mesh(
        geo,
        new THREE.MeshStandardMaterial({
          vertexColors: true,
          side: THREE.DoubleSide,
          roughness: 0.4,
          transparent: true,
          opacity: 0.88,
        }),
      ),
    );

    // Glowing Unit Circle |z| = 1
    const circlePts: THREE.Vector3[] = [];
    for (let i = 0; i <= 96; i++) {
      const a = (i / 96) * Math.PI * 2;
      circlePts.push(new THREE.Vector3(Math.cos(a) * scale, 0.08, Math.sin(a) * scale));
    }
    scene.add(
      new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(circlePts),
        new THREE.LineBasicMaterial({ color: 0xfef08a }),
      ),
    );

    // ROC outer shaded ring (|z| > rocR)
    if (meta.rocR > 0) {
      const inner = Math.min(size / 2 - 0.1, meta.rocR * scale);
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(inner, size * 0.72, 64),
        new THREE.MeshBasicMaterial({
          color: 0x10b981,
          transparent: true,
          opacity: 0.18,
          side: THREE.DoubleSide,
          depthWrite: false,
        }),
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.02;
      scene.add(ring);
    }

    // Poles (red pillars)
    meta.poles.forEach((p) => {
      const cyl = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.06, maxH + 0.35, 16),
        new THREE.MeshBasicMaterial({ color: 0xf43f5e }),
      );
      cyl.position.set(p.re * scale, (maxH + 0.35) / 2, p.im * scale);
      scene.add(cyl);
    });

    // Zeros (green spheres)
    meta.zeros.forEach((z) => {
      const sph = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0x10b981 }),
      );
      sph.position.set(z.re * scale, 0.12, z.im * scale);
      scene.add(sph);
    });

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
      geo.dispose();
    };
  }, [preset, param, meta.rocR, meta.poles, meta.zeros]);

  return (
    <div className="glass-card overflow-hidden">
      <div className="border-b border-slate-200/70 bg-slate-100/60 p-4 dark:border-slate-800 dark:bg-ink-850/70">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-100">
            <Box className="h-4 w-4 text-emerald-500" />
            <span>مستكشف مستوى Z ثلاثي الأبعاد ودائرة الوحدة</span>
          </div>
          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
              meta.stable
                ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
            }`}
          >
            {meta.stable ? 'مستقر (القطب داخل |z|=1) ✓' : 'على/خارج دائرة الوحدة'}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {([
            ['cos', 'aⁿ cos(nπ/2)'],
            ['exp', 'Kⁿ أسية'],
            ['step', 'u(n) وحدة'],
            ['pulse', 'δ(n) نبضة'],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setPreset(key)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                preset === key
                  ? 'bg-emerald-500 text-white shadow-sm'
                  : 'border border-slate-300/80 bg-white/70 text-slate-700 hover:border-emerald-400 dark:border-slate-700 dark:bg-ink-900 dark:text-slate-300'
              }`}
              dir="ltr"
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative bg-slate-950">
        {webglError ? (
          <div className="flex h-[300px] items-center justify-center text-sm text-slate-300">
            WebGL غير متاح في هذا المتصفح.
          </div>
        ) : (
          <div ref={containerRef} className="h-[380px] w-full cursor-grab active:cursor-grabbing" />
        )}
        <div className="pointer-events-none absolute right-3 top-3 space-y-1 rounded-xl bg-ink-950/75 px-3 py-2 text-[11px] text-slate-200">
          <div className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-rose-500" /> أقطاب (Poles)</div>
          <div className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> أصفار (Zeros)</div>
          <div className="flex items-center gap-1.5"><span className="h-0.5 w-3 bg-yellow-200" /> دائرة الوحدة |z|=1</div>
        </div>
      </div>

      <div className="space-y-3 p-4">
        <MathTex tex={meta.tex} display className="my-0" />
        {(preset === 'exp' || preset === 'cos') && (
          <label className="flex items-center gap-3 rounded-xl border border-slate-200/70 bg-slate-50/70 px-4 py-2 text-xs font-medium dark:border-slate-800 dark:bg-ink-850/70">
            <Sliders className="h-4 w-4 text-emerald-500" />
            <span className="font-mono" dir="ltr">{preset === 'exp' ? 'K' : 'a'} = {param.toFixed(2)}</span>
            <input
              type="range"
              min={0.2}
              max={1.3}
              step={0.05}
              value={param}
              onChange={(e) => setParam(parseFloat(e.target.value))}
              className="w-36 accent-emerald-500"
            />
          </label>
        )}
        <p className="text-xs leading-7 text-slate-600 dark:text-slate-300">{meta.note}</p>
      </div>
    </div>
  );
}
