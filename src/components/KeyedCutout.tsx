import { useEffect, useState } from 'react';

interface KeyedCutoutProps {
  src: string;
  alt: string;
  className?: string;
  mode: 'sky-blue' | 'white';
  tolerance?: number;
  seedCenterHoles?: Array<[number, number]>;
}

const cutoutCache = new Map<string, string>();

/**
 * Edge-connected flood-fill chroma key on <canvas> so solid studio/sky backgrounds
 * turn completely transparent while keeping interior highlights/whites 100% opaque.
 */
export function KeyedCutout({
  src,
  alt,
  className = '',
  mode,
  tolerance = 48,
  seedCenterHoles = [],
}: KeyedCutoutProps) {
  const cacheKey = `${src}|${mode}|${tolerance}|${seedCenterHoles.join(',')}`;
  const [dataUrl, setDataUrl] = useState<string | null>(
    () => cutoutCache.get(cacheKey) ?? null
  );

  useEffect(() => {
    if (cutoutCache.has(cacheKey)) {
      setDataUrl(cutoutCache.get(cacheKey)!);
      return;
    }

    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const maxDim = 680;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.drawImage(img, 0, 0, w, h);
        const imageData = ctx.getImageData(0, 0, w, h);
        const d = imageData.data;

        const r0 = d[0];
        const g0 = d[1];
        const b0 = d[2];

        const matchesBg = (idx: number, extra = 0): boolean => {
          const r = d[idx];
          const g = d[idx + 1];
          const b = d[idx + 2];
          if (mode === 'white') {
            const dist = Math.hypot(r - r0, g - g0, b - b0);
            const spread = Math.max(r, g, b) - Math.min(r, g, b);
            return dist < 24 + extra && spread < 22 + extra && r > 218 && g > 218 && b > 218;
          }
          const dist = Math.hypot(r - r0, g - g0, b - b0);
          return dist < tolerance + extra;
        };

        const visited = new Uint8Array(w * h);
        const queue = new Int32Array(w * h);
        let head = 0;
        let tail = 0;

        const push = (x: number, y: number) => {
          if (x < 0 || y < 0 || x >= w || y >= h) return;
          const pos = y * w + x;
          if (visited[pos]) return;
          const idx = pos * 4;
          if (!matchesBg(idx, 0)) return;
          visited[pos] = 1;
          queue[tail++] = pos;
        };

        // Seed from all 4 outer edges
        for (let x = 0; x < w; x += 1) {
          push(x, 0);
          push(x, h - 1);
        }
        for (let y = 0; y < h; y += 1) {
          push(0, y);
          push(w - 1, y);
        }
        // Optional normalized interior hole seeds (e.g., inside letter 'O' / 'P')
        for (const [nx, ny] of seedCenterHoles) {
          push(Math.round(nx * w), Math.round(ny * h));
        }

        while (head < tail) {
          const pos = queue[head++];
          const x = pos % w;
          const y = (pos - x) / w;
          push(x + 1, y);
          push(x - 1, y);
          push(x, y + 1);
          push(x, y - 1);
        }

        // Apply transparency + subtle 1px anti-alias feathering on edge pixels
        for (let y = 0; y < h; y += 1) {
          for (let x = 0; x < w; x += 1) {
            const pos = y * w + x;
            const idx = pos * 4;
            if (visited[pos]) {
              d[idx + 3] = 0;
            } else {
              // Soften pixels directly adjacent to removed bg if close in color
              const touchesBg =
                (x > 0 && visited[pos - 1]) ||
                (x < w - 1 && visited[pos + 1]) ||
                (y > 0 && visited[pos - w]) ||
                (y < h - 1 && visited[pos + w]);
              if (touchesBg && matchesBg(idx, 24)) {
                d[idx + 3] = 75;
              }
            }
          }
        }

        ctx.putImageData(imageData, 0, 0);
        const result = canvas.toDataURL('image/png');
        cutoutCache.set(cacheKey, result);
        if (!cancelled) setDataUrl(result);
      } catch {
        // Fallback keeps raw image rendered
      }
    };
    img.src = src;

    return () => {
      cancelled = true;
    };
  }, [cacheKey, mode, src, tolerance, seedCenterHoles]);

  return (
    <img
      src={dataUrl ?? src}
      alt={alt}
      referrerPolicy="no-referrer"
      className={`${className} ${
        !dataUrl && mode === 'white' ? 'rounded-full' : ''
      }`}
      draggable={false}
    />
  );
}
