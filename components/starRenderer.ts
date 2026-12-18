export type SkyState = {
  width: number;
  height: number;
  ratio: number;
  dark: boolean;
  drifting: boolean;
  hidden: boolean;
  ramp: number;
  lens: { x: number; y: number; radius: number } | null;
  meteor: number;
};

export function createSky(canvas: HTMLCanvasElement | OffscreenCanvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable");
  let w = 0, h = 0, ratio = 0, frame = 0, last = 0;
  let lastTick = 0;
  let dark = false, drifting = false, hidden = false;
  let rampMs = 0, rampStart = 0, pulse = 0;
  let initialSpeed = 0, speed = 0, distance = 0;
  let lens: SkyState["lens"] = null;
  let meteor = 0, wait = 12000 + Math.random() * 26000;
  let streak: { x: number; y: number; dx: number; dy: number; age: number } | null = null;

  function shoot(dt: number) {
    if (!streak && (wait -= dt) <= 0) {
      const right = Math.random() < 0.5;
      const length = Math.min(w * 0.58, 460);
      streak = {
        x: w * (right ? 0.08 : 0.92),
        y: h * (0.1 + Math.random() * 0.26),
        dx: right ? length : -length,
        dy: length * (0.32 + Math.random() * 0.32),
        age: 0,
      };
    }
    if (!streak) return;
    const t = (streak.age += dt) / 940;
    if (t >= 1) {
      streak = null;
      wait = 35000 + Math.random() * 65000;
      return;
    }
    const { x, y, dx, dy } = streak;
    const tx = x + dx * t, ty = y + dy * t;
    const color = dark ? "#ffffff" : "#181818";
    const trail = ctx!.createLinearGradient(tx, ty, tx - dx * .4, ty - dy * .4);
    trail.addColorStop(0, color);
    trail.addColorStop(1, color + "00");
    ctx!.globalAlpha = Math.sin(t * Math.PI) * (1 - speed);
    ctx!.strokeStyle = trail;
    ctx!.lineWidth = 1.2;
    ctx!.beginPath();
    ctx!.moveTo(tx, ty);
    ctx!.lineTo(tx - dx * .4, ty - dy * .4);
    ctx!.stroke();
    ctx!.fillStyle = color;
    ctx!.beginPath();
    ctx!.arc(tx, ty, 1.6, 0, 2 * Math.PI);
    ctx!.fill();
  }
  // Keep stable coordinates and brightness in one compact table. Only the
  // depth changes in flight, so project the seed coordinates on resize.
  const capacity = 1300;
  const seeds = new Float64Array(capacity * 2);
  const stars = new Float64Array(capacity * 4);
  let count = 0;
  for (let i = 0; i < capacity; i++) {
    seeds[2 * i] = Math.random() - 0.5;
    seeds[2 * i + 1] = Math.random() - 0.5;
    stars[4 * i + 2] = Math.random();
    stars[4 * i + 3] = 0.18 + Math.random() ** 4 * 0.68;
  }
  // Group stars by brightness so a full warp only needs a few canvas strokes.
  // Reuse the coordinate storage throughout the flight. Clearing and refilling
  // arrays would otherwise allocate backing stores in the hottest loop.
  const bands = Array.from({ length: 12 }, () => new Float32Array(capacity * 2));
  const lengths = new Uint16Array(bands.length);

  function draw(now: number) {
    frame = 0;
    const elapsed = now - last;
    // Pick the display tick nearest the target interval. A hard 15 ms
    // cutoff skips every other frame on 75 Hz and 90 Hz screens.
    const tick = Math.min(17, now - lastTick);
    lastTick = now;
    const warping = rampMs || speed || now < pulse || streak;
    if ((drifting || warping) && elapsed + tick / 2 < (warping ? 16 : 32)) {
      schedule();
      return;
    }
    const dt = Math.min(65, elapsed);
    last = now;
    if (rampMs) {
      // Smoothstep matches Callisto's easing and resumes from any residual speed.
      const t = Math.max(0, Math.min(1, (now - rampStart) / rampMs));
      speed = initialSpeed + (1 - initialSpeed) * t * t * (3 - 2 * t);
    } else if (now < pulse) {
      speed += (1 - speed) * (1 - Math.exp(-dt / 110));
    } else {
      speed *= Math.exp(-dt / 150);
      if (speed < 0.008) speed = 0;
    }
    distance += (drifting ? dt / 54000 : 0) + (speed * dt) / 620;
    if (distance >= 1) distance -= 1;
    ctx!.clearRect(0, 0, w, h);
    ctx!.strokeStyle = dark
      ? "#ffffff"
      : "#333333";
    ctx!.lineCap = "round";
    lengths.fill(0);
    const tail = 1 - speed * 0.25;
    const maxX = (w / 2 + 2) / tail, maxY = (h / 2 + 2) / tail;
    const visible = speed < 1 && lens && lens.radius > 0 &&
      lens.y > -2 * lens.radius && lens.y < h + 2 * lens.radius ? lens : null;
    const cx = visible ? visible.x - w / 2 : 0;
    const cy = visible ? visible.y - h / 2 : 0;
    const radius2 = visible ? visible.radius ** 2 : 0;
    const strength = 0.16 * (1 - speed);
    for (let i = 0; i < count * 4; i += 4) {
      let z = stars[i + 2] + distance;
      if (z >= 1) z -= 1;
      const scale = 0.22 + z * z * 2;
      let px = stars[i] * scale, py = stars[i + 1] * scale;
      if (visible) {
        // A soft radial deflection peaks at the limb and vanishes two radii out.
        const dx = px - cx, dy = py - cy;
        const r2 = dx * dx + dy * dy;
        if (r2 < 4 * radius2) {
          const bend = strength * (1 - r2 / (4 * radius2)) ** 2;
          px += dx * bend;
          py += dy * bend;
        }
      }
      // Even the inner end of the streak is outside the viewport. Keep its
      // depth advancing normally so the same star can return on the next pass.
      if (Math.abs(px) > maxX || Math.abs(py) > maxY) continue;
      const brightness = stars[i + 3] * Math.min(1, z * 6, (1 - z) * 7);
      const index = Math.floor(brightness * bands.length);
      const band = bands[index];
      band[lengths[index]++] = px;
      band[lengths[index]++] = py;
    }
    for (let i = 0; i < bands.length; i++) {
      const points = bands[i];
      if (!lengths[i]) continue;
      const brightness = (i + 0.5) / bands.length;
      ctx!.globalAlpha = brightness;
      ctx!.lineWidth = Math.max(0.85, 0.5 + brightness * 2);
      ctx!.beginPath();
      for (let j = 0; j < lengths[i]; j += 2) {
        const x = points[j], y = points[j + 1];
        ctx!.moveTo(w / 2 + x, h / 2 + y);
        ctx!.lineTo(w / 2 + x * tail + 0.01, h / 2 + y * tail);
      }
      ctx!.stroke();
    }
    if (drifting && !rampMs) shoot(dt);
    if (drifting || speed || rampMs || now < pulse) schedule();
  }
  function schedule() {
    if (!frame && !hidden) frame = requestAnimationFrame(draw);
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = pulse = speed = rampMs = 0;
    last = performance.now();
  }

  function update(state: SkyState, burst = false) {
    lens = state.lens;
    if (state.meteor !== meteor) {
      meteor = state.meteor;
      wait = 0;
      streak = null;
    }
    if (state.ramp || !state.drifting) streak = null;
    if (state.hidden || (!state.drifting && !state.ramp && !burst)) stop();
    hidden = state.hidden;
    dark = state.dark;
    drifting = state.drifting;
    if (w !== state.width || h !== state.height || ratio !== state.ratio) {
      ({ width: w, height: h, ratio } = state);
      count = Math.min(capacity, Math.ceil((w * h) / 1100));
      for (let i = 0; i < count; i++) {
        stars[4 * i] = seeds[2 * i] * w;
        stars[4 * i + 1] = seeds[2 * i + 1] * h;
      }
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
    }
    if (state.ramp !== rampMs) {
      rampMs = state.ramp;
      initialSpeed = speed;
      rampStart = performance.now();
      pulse = 0;
    }
    if (burst) pulse = performance.now() + 220;
    schedule();
  }
  return { update, stop };
}
