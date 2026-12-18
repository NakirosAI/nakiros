import { useEffect, useRef, type RefObject } from 'react';

const THREADS = 54;
const RAINBOW = ['#2be9fa', '#54efd1', '#4f9dff', '#8f7bff', '#e58bff', '#ff8fb8', '#ffb27a', '#fff0a8'];

function tint(t: number): [number, number, number] {
  const at = t * (RAINBOW.length - 1);
  const i = Math.min(RAINBOW.length - 2, Math.floor(at));
  const rgb = (hex: string) => [1, 3, 5].map((k) => parseInt(hex.slice(k, k + 2), 16));
  const [a, b] = [rgb(RAINBOW[i]!), rgb(RAINBOW[i + 1]!)];
  return a.map((v, k) => Math.round(v + (b[k]! - v) * (at - i))) as [number, number, number];
}

/**
 * The trail of light Iris leaves across the first screen: threads that spread
 * from her tail to the far edge. It leans towards the pointer, and stands still
 * when the visitor asks for less motion.
 */
export function Wake({ from }: { from: RefObject<HTMLElement | null> }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const c = canvas?.getContext('2d');
    if (!canvas || !c) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    let [w, h, ax, ay] = [0, 0, 0, 0];
    let paints: CanvasGradient[] = [];
    let frame = 0;
    let seen = true;
    let lean = 0;
    let aim = 0;

    const draw = (now: number) => {
      const t = calm.matches ? 0 : now / 1000;
      lean += (aim - lean) * 0.04;
      c.clearRect(0, 0, w, h);
      c.lineWidth = 1.15;
      for (let i = 0; i < THREADS; i++) {
        const k = i / (THREADS - 1);
        const wave = Math.sin(t * 0.55 + k * 3.1);
        const roll = Math.cos(t * 0.38 + k * 4.4);
        c.strokeStyle = paints[i]!;
        c.beginPath();
        c.moveTo(ax, ay + (k - 0.5) * 30);
        // Side by side, it dives between the two columns then runs under the words. Stacked, it just trails off.
        if (w > 900) {
          c.bezierCurveTo(
            w * (0.52 - 0.07 * k), h * (0.84 + 0.2 * k) + wave * 20 + lean * 40,
            w * (0.36 - 0.1 * k), h * (1.08 - 0.34 * k) + roll * 34 - lean * 60,
            -30, h * (0.8 + 0.3 * k) + wave * 30,
          );
        } else {
          c.bezierCurveTo(ax - w * 0.1, ay + 30 + wave * 10, w * 0.12, ay + 130 - 110 * k + roll * 16, -20, ay + 170 * k - 20 + wave * 18);
        }
        c.stroke();
      }
    };
    const loop = (now: number) => {
      draw(now);
      frame = seen && !calm.matches ? requestAnimationFrame(loop) : 0;
    };
    const fit = () => {
      const box = canvas.getBoundingClientRect();
      // Layout position, not the painted one: Iris is still flying in when this first runs.
      const iris = from.current;
      let [x, y] = [0, 0];
      for (let el = iris; el && el !== canvas.offsetParent; el = el.offsetParent as HTMLElement | null) {
        x += el.offsetLeft;
        y += el.offsetTop;
      }
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      [w, h] = [box.width, box.height];
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      ax = iris ? x + iris.offsetWidth * (w > 900 ? -0.12 : 0.12) : w * 0.7;
      ay = iris ? y + iris.offsetHeight * 0.72 : h * 0.4;
      paints = Array.from({ length: THREADS }, (_, i) => {
        const k = i / (THREADS - 1);
        const [r, g, b] = tint(k);
        const edge = 0.35 + 0.65 * Math.sin(Math.PI * k) ** 2;
        const paint = c.createLinearGradient(ax, 0, 0, 0);
        paint.addColorStop(0, `rgb(${r} ${g} ${b} / ${0.95 * edge})`);
        paint.addColorStop(0.45, `rgb(${r} ${g} ${b} / ${0.62 * edge})`);
        paint.addColorStop(1, `rgb(${r} ${g} ${b} / ${0.26 * edge})`);
        return paint;
      });
      draw(performance.now());
    };
    const start = () => {
      if (!frame) frame = requestAnimationFrame(loop);
    };
    const size = new ResizeObserver(fit);
    size.observe(canvas);
    const view = new IntersectionObserver(([entry]) => {
      seen = Boolean(entry?.isIntersecting);
      if (seen) start();
    });
    view.observe(canvas);
    const move = (e: PointerEvent) => {
      aim = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener('pointermove', move, { passive: true });
    calm.addEventListener('change', start);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      view.disconnect();
      window.removeEventListener('pointermove', move);
      calm.removeEventListener('change', start);
    };
  }, [from]);

  return <canvas ref={ref} className="wake" aria-hidden="true" />;
}
