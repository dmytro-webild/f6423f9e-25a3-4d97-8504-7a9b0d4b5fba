import type { ShapeBuilder, ShapeMotion } from "./types";

export type PointColors = "photo" | "kit";

export type PointCloud = { positions: Float32Array; colors: Float32Array | null };

const clouds = new Map<string, Promise<PointCloud>>();

export const loadPoints = (src: string) => {
  let p = clouds.get(src);
  if (!p) {
    p = fetch(src)
      .then((r) => {
        if (!r.ok) throw new Error(`points ${r.status}`);
        return r.arrayBuffer();
      })
      .then((buf) => {
        const n = Math.floor(buf.byteLength / 9);
        if (!n) throw new Error("points file is empty");
        const xyz = new Int16Array(buf, 0, n * 3);
        const rgb = new Uint8Array(buf, n * 6, n * 3);
        const positions = new Float32Array(n * 3);
        const colors = new Float32Array(n * 3);
        let lit = 0;
        for (let i = 0; i < n * 3; i++) {
          positions[i] = xyz[i] / 32767;
          lit += rgb[i];
        }
        let sum = 0;
        let lit2 = 0;
        for (let i = 0; i < n; i++) {
          const r = rgb[i * 3] / 255;
          const g = rgb[i * 3 + 1] / 255;
          const b = rgb[i * 3 + 2] / 255;
          const m = Math.max(r, g, b);
          const sat = m > 0.02 ? (m - Math.min(r, g, b)) / m : 0;
          const k = m > 0.02 ? Math.max(m, 0.08 + 0.92 * sat) / m : 0;
          colors.set(k ? [r * k, g * k, b * k] : [0.08, 0.08, 0.08], i * 3);
          if (m * k > 0.15) {
            sum += m * k;
            lit2++;
          }
        }
        const gain = sum ? Math.min(3, Math.max(1, (0.9 * lit2) / sum)) : 1;
        const floor = lit2 < 0.3 * n ? 0.4 : 0;
        for (let i = 0; i < n * 3; i++) colors[i] = Math.max(colors[i], floor);
        for (let i = 0; i < n * 3; i++) colors[i] = Math.min(1, colors[i] * gain);
        return { positions, colors: lit ? colors : null };
      });
    clouds.set(src, p);
    p.catch(() => clouds.delete(src));
  }
  return p;
};

const fill = (src: Float32Array, count: number) => {
  const n = src.length / 3;
  if (n >= count) return src.subarray(0, count * 3);
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) out.set(src.subarray((i % n) * 3, (i % n) * 3 + 3), i * 3);
  return out;
};

export const pointsShape =
  (src: string, motion: ShapeMotion = "drift"): ShapeBuilder =>
  async (count) => {
    const cloud = await loadPoints(src);
    return { positions: fill(cloud.positions, count), colors: cloud.colors ? fill(cloud.colors, count) : undefined, motion };
  };
