import { accretion } from "./accretion";
import { signal } from "./signal";

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

export function horizonScene(
  stage: HTMLDivElement,
  charge: HTMLElement,
  onCrossing: (active: boolean) => void,
  onArrival: (beyond: boolean) => void,
) {
  const disk = document.createElement("canvas");
  const message = document.createElement("canvas");
  message.hidden = true;
  stage.replaceChildren(disk, message);
  let renderer = accretion(disk);
  let fallback: HTMLImageElement | undefined;
  let stopped = false;
  function showFallback() {
    if (fallback || stopped) return;
    renderer?.dispose();
    renderer = undefined;
    // A frame from the same renderer, fetched only without a WebGL context.
    fallback = new Image();
    fallback.alt = "";
    fallback.className = "still-disk";
    fallback.hidden = beyond;
    fallback.src = "/horizon.webp";
    disk.replaceWith(fallback);
    requestDraw();
  }

  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  let paused = document.documentElement.hasAttribute("data-drift-paused");
  const still = () => paused || preference.matches;
  const pointer = { x: -1, y: -1 };
  let roll = .19, tilt = .114, targetRoll = roll, targetTilt = tilt;
  let time = 0, frame = 0, last = 0;
  let beyond = false, held = false, automatic = false;
  let progress = 0, plunge = 0, reveal = still() ? 1 : 0;
  let transmission: ReturnType<typeof signal> | undefined;

  function arrive() {
    beyond = !beyond;
    pointer.x = pointer.y = -1;
    held = automatic = false;
    progress = plunge = 0;
    reveal = still() ? 1 : 0;
    (fallback ?? disk).hidden = beyond;
    message.hidden = !beyond;
    if (beyond) transmission ??= signal(message);
    onCrossing(false);
    onArrival(beyond);
  }
  function requestDraw() {
    if (!frame && !stopped && !document.hidden) frame = requestAnimationFrame(draw);
  }
  function draw(now: number) {
    frame = 0;
    const frozen = still();
    const busy = held || automatic || plunge || progress || reveal < 1 ||
      Math.abs(targetRoll-roll) + Math.abs(targetTilt-tilt) > .001;
    // Keep a quiet orbit inexpensive. Use the display refresh rate for gestures.
    if (!frozen && !busy && now-last < 30) return requestDraw();
    const dt = last ? Math.min(.066, (now-last)/1000) : 0;
    last = now;
    if (frozen) {
      if (automatic || plunge) arrive();
      held = false;
      progress = 0;
      reveal = 1;
    } else {
      // Slow the disk clock as the observer approaches the horizon.
      // The camera and input keep their own real-time clock.
      time += dt * (beyond ? 1 : 1 - .94 * progress ** 2);
      reveal = Math.min(1, reveal+dt/(beyond ? 1.9 : 1.3));
      if (plunge > 0) {
        plunge += dt/.78;
        if (plunge >= 1) arrive();
      } else {
        progress = clamp(progress+dt*(automatic ? 1.15 : held ? .76 : -1.8));
        if (progress === 1) {
          plunge = .001;
          onCrossing(true);
        }
      }
    }
    const fill = `scaleX(${progress})`;
    if (charge.style.transform !== fill) charge.style.transform = fill;
    const ease = frozen ? 1 : 1-Math.exp(-dt*10);
    roll += (targetRoll-roll)*ease;
    tilt += (targetTilt-tilt)*ease;
    const approach = 1 - (1-reveal)**3;
    const zoom = (.69+.31*approach) * (1+.38*progress**2 + 8*plunge**3);
    const bank = roll + .035*Math.sin(time*.18) + progress**2*.14 + plunge**2*1.2;
    const pitch = tilt + .014*Math.sin(time*.23);
    stage.style.opacity = String(Math.min(1, reveal*4, (1-plunge)*2.8));
    if (beyond) {
      transmission?.draw(time, dt, reveal*(1-plunge), pointer, frozen);
    } else {
      if (progress > .12) {
        transmission ??= signal(message);
        if (message.hidden) message.hidden = false;
        transmission.rush(progress, plunge);
      } else if (!message.hidden) {
        message.hidden = true;
      }
      if (fallback) {
        fallback.style.transform = `rotate(${.19-bank}rad) scale(${zoom*(1+pitch-.114)})`;
      }
      renderer?.draw(time, bank, pitch, zoom);
    }
    if (!frozen) requestDraw();
  }

  function resize() {
    const {clientWidth: w, clientHeight: h} = stage;
    if (!w || !h) return;
    const ratio = Math.min(devicePixelRatio, 2, Math.sqrt(1900000 / (w*h)));
    for (const layer of [disk, message]) {
      layer.width = Math.round(w*ratio);
      layer.height = Math.round(h*ratio);
    }
    transmission?.resize();
    requestDraw();
  }
  function visibility() {
    cancelAnimationFrame(frame);
    frame = last = 0;
    held = false;
    requestDraw();
  }
  const bounds = new ResizeObserver(resize);
  bounds.observe(stage);
  document.addEventListener("visibilitychange", visibility);
  preference.addEventListener("change", requestDraw);
  disk.addEventListener("webglcontextlost", showFallback);
  if (!renderer) showFallback();
  resize();

  return {
    pause(value: boolean) {
      paused = value;
      requestDraw();
    },
    hold(value: boolean) {
      held = value && !still();
    },
    cross() {
      automatic = true;
      requestDraw();
    },
    move(dx: number, dy: number) {
      if (beyond) {
        pointer.x = clamp((pointer.x < 0 ? .5 : pointer.x)+dx);
        pointer.y = clamp((pointer.y < 0 ? .5 : pointer.y)+dy);
        return;
      }
      targetRoll = clamp(targetRoll + dx*1.5, -.8, .8);
      targetTilt = clamp(targetTilt + dy*.88, .055, .7);
      requestDraw();
    },
    point(x: number, y: number) {
      pointer.x = x;
      pointer.y = y;
    },
    dispose() {
      stopped = true;
      cancelAnimationFrame(frame);
      bounds.disconnect();
      preference.removeEventListener("change", requestDraw);
      document.removeEventListener("visibilitychange", visibility);
      disk.removeEventListener("webglcontextlost", showFallback);
      renderer?.dispose();
      stage.replaceChildren();
    },
  };
}
