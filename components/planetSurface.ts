// A cylinder of cloud bands, sampled on the visible hemisphere. The first
// and last longitude are adjacent so the texture wraps without a seam.
const columns = 1024;
const rows = 512;
const turnMs = 42000;

// Yield between strips so initial texture generation doesn't block input.
const nextFrame = () => new Promise<number>((resolve) => requestAnimationFrame(resolve));

async function cloudMap() {
  const map = new Uint8Array(columns * rows);
  const noise = new Float32Array(4096);
  let seed = 91;
  for (let i = 0; i < noise.length; i++) {
    seed = (seed * 16807) % 2147483647;
    noise[i] = seed / 2147483647;
  }
  function sample(t: number) {
    const n = Math.floor(t);
    return noise[n & 4095] * (1 - (t - n)) + noise[(n + 1) & 4095] * (t - n);
  }
  // Precompute periodic waves rather than evaluating trig for each pixel.
  const wave = Float32Array.from({ length: columns }, (_, i) =>
    Math.sin((i * Math.PI * 2) / columns),
  );
  for (let y = 0; y < rows; y++) {
    if (y % 16 === 0) await nextFrame();
    const latitude = (2 * y) / rows - 1;
    const bend = 1 - latitude * latitude;
    for (let x = 0; x < columns; x++) {
      const flow = x + Math.round(23 * wave[(y * 9) & 1023]);
      const t = latitude + bend * (
        0.018 * wave[(flow * 4 + y) & 1023] +
        0.006 * wave[(flow * 11 - y * 7) & 1023] +
        0.002 * wave[(x * 38 + y * 19) & 1023]
      );
      const band = 0.4 * sample(t * 12) + 0.29 * sample(t * 43) +
        0.21 * sample(t * 160) + 0.1 * sample(t * 380);
      map[y * columns + x] = 80 + band * 175;
    }
  }
  return map;
}

let clouds: Promise<Uint8Array> | undefined;

async function terrainMap(name: string) {
  const url = `/moons/${name.toLowerCase()}-map.webp`;
  let image: HTMLImageElement | ImageBitmap;
  let source: HTMLCanvasElement | OffscreenCanvas;
  if (typeof document === "undefined") {
    const response = await fetch(url);
    image = await createImageBitmap(await response.blob());
    source = new OffscreenCanvas(columns, rows);
  } else {
    image = new Image();
    image.src = url;
    await image.decode();
    source = document.createElement("canvas");
    source.width = columns;
    source.height = rows;
  }
  // This canvas is only used to read the terrain into a CPU sampling table.
  const ctx = source.getContext("2d", { willReadFrequently: true })!;
  ctx.drawImage(image, 0, 0);
  if ("close" in image) image.close();
  const pixels = ctx.getImageData(0, 0, columns, rows).data;
  const map = new Uint8Array(columns * rows);
  for (let i = 0; i < map.length; i++) map[i] = pixels[i * 4];
  return map;
}

export async function createSurface(canvas: HTMLCanvasElement | OffscreenCanvas, size: number, moon?: string) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  if (!size) return;
  canvas.width = canvas.height = size;
  const texture = await (moon ? terrainMap(moon) : (clouds ??= cloudMap()));
  const frame = ctx.createImageData(size, size);
  const samples = new Uint32Array(size * size);
  const light = new Float32Array(size * size);
  const base = new Uint8Array(size * size);

  // The camera, sunlight and ring shadow stay fixed as longitude advances.
  for (let i = 0; i < samples.length; i++) {
    if (i % 8192 === 0) {
      await nextFrame();
      if ("isConnected" in canvas && !canvas.isConnected) return;
    }
    const u = ((i % size) + 0.5) * 2 / size - 1;
    const v = (Math.floor(i / size) + 0.5) * 2 / size - 1;
    const x = u * 0.914 - v * 0.406;
    const y = u * 0.406 + v * 0.914;
    const z = Math.sqrt(Math.max(0, 1 - u * u - v * v));
    const sun = -0.29 * x - 0.91 * y + (moon ? 0.42 : 0.16) * z;
    if (!z || (!moon && sun <= 0)) continue;

    // Leave the original foreground rings and limb visible.
    const ring = Math.sqrt(x * x + y * y / 0.046);
    const gap = !moon && y > 0 ? Math.max(0, 1.14 - ring, ring - 2.11) : 1;
    if (!gap) continue;
    const latitude = y * 0.977 + z * 0.214;
    const longitude = Math.atan2(x, z * 0.977 - y * 0.214);
    const row = Math.min(rows - 1, Math.floor((latitude + 1) * rows / 2));
    samples[i] = row * columns + Math.floor((longitude / (2 * Math.PI) + 0.5) * columns);
    if (moon) {
      light[i] = 0.13 + 0.96 * Math.max(0, sun) ** 0.68;
      base[i] = 9 + 54 * (1 - z) ** 4;
      frame.data[4 * i + 3] = 255;
      continue;
    }
    base[i] = 14;
    const shadow = y - 0.21 * z;
    light[i] = sun ** 0.67 * (shadow > -0.38 && shadow < -0.29 ? 0.72 : 1);
    frame.data[4 * i + 3] = 230 * Math.min(1, z * 3, gap * 8, sun * 6);
  }

  return (time: number) => {
    const offset = time * columns / turnMs;
    const shift = Math.floor(offset);
    const blend = offset - shift;
    for (let i = 0; i < samples.length; i++) {
      if (!light[i]) continue;
      const row = samples[i] & ~(columns - 1);
      const x = (samples[i] + shift) & (columns - 1);
      const a = texture[row + x];
      const b = texture[row + ((x + 1) & (columns - 1))];
      const albedo = a + (b - a) * blend;
      const glow = moon === "Io" ? Math.max(0, albedo - 115) * 1.1 : 0;
      const value = base[i] + albedo * light[i] + glow;
      frame.data[i * 4] = frame.data[i * 4 + 1] = frame.data[i * 4 + 2] = value;
    }
    ctx.putImageData(frame, 0, 0);
  };
}

// Keep the same rotation speed and sampling cadence on the worker and fallback.
export function surfaceClock(render: (time: number) => void) {
  let frame = 0;
  let elapsed = 0;
  let last = 0;

  function paint(now: number) {
    if (now - last >= 48) {
      elapsed += Math.min(now - last, 100);
      last = now;
      render(elapsed);
    }
    frame = requestAnimationFrame(paint);
  }

  return (running: boolean) => {
    cancelAnimationFrame(frame);
    if (!running) return;
    last = performance.now();
    frame = requestAnimationFrame(paint);
  };
}
