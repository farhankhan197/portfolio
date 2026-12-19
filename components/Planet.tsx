"use client";

import { openMap } from "@/lib/orbits";
import { useEffect, useId, useRef, useState } from "react";

// Radii are in the original 1600 × 1120 illustration's coordinate system.
const tracks = [443, 479, 495, 516, 539, 562, 581, 601, 627, 650, 672, 691, 712, 755];

export type Moon = "Europa" | "Ganymede" | "Io";

export default function Planet({ moon }: { moon?: Moon }) {
  const [fallback, setFallback] = useState(false);
  const mask = useId();
  const surface = useRef<HTMLCanvasElement>(null);
  const [dust, setDust] = useState<"compact" | "full" | null>(null);
  useEffect(() => {
    if (moon) return;
    // Skip creating the SVG tracks that small screens would hide.
    const compact = matchMedia("(max-width: 767px), (prefers-reduced-motion: reduce)");
    const update = () => setDust(compact.matches ? "compact" : "full");
    const timer = window.setTimeout(() => {
      update();
      compact.addEventListener("change", update);
    }, 650);
    return () => {
      clearTimeout(timer);
      compact.removeEventListener("change", update);
    };
  }, [moon]);

  useEffect(() => {
    const canvas = surface.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let disposed = false;
    let loading = false;
    let worker: Worker | undefined;
    let clock: ((running: boolean) => void) | undefined;
    const sky = canvas.closest(".sky");
    const root = document.documentElement;

    function running() {
      return !disposed && visible && !document.hidden && !reduce.matches &&
        !root.hasAttribute("data-drift-paused") && !root.hasAttribute("data-travel") &&
        !root.hasAttribute("data-horizon") && !root.hasAttribute("data-map") &&
        canvas.parentElement?.style.visibility !== "hidden";
    }

    function switchToLocalCanvas() {
      // A transferred canvas must be replaced before using a local context.
      if (!disposed) setFallback(true);
    }

    async function start() {
      loading = true;
      const entrances = sky?.getAnimations({ subtree: true })
        .filter(a => a instanceof CSSAnimation && ["orbital-entry", "moon-entry"].includes(a.animationName));
      if (entrances?.length) await Promise.allSettled(entrances.map(a => a.finished));
      if (!running()) {
        loading = false;
        return;
      }
      const size = Math.min(384, Math.ceil(Math.min(canvas.clientWidth, canvas.clientHeight) * 1.5));
      if (!fallback && typeof Worker !== "undefined" && "transferControlToOffscreen" in canvas) {
        try {
          worker = new Worker(new URL("./surface.worker.ts", import.meta.url));
          worker.onerror = switchToLocalCanvas;
          worker.onmessage = ({ data }) => {
            if (disposed) return;
            if (data === "ready") canvas.classList.add("ready");
            else switchToLocalCanvas();
          };
          const target = canvas.transferControlToOffscreen();
          worker.postMessage({ canvas: target, size, moon }, [target]);
        } catch {
          switchToLocalCanvas();
        }
        return;
      }
      const { createSurface, surfaceClock } = await import("./planetSurface");
      if (disposed) return;
      const render = await createSurface(canvas, size, moon);
      if (!render || disposed) return;
      render(0);
      canvas.classList.add("ready");
      clock = surfaceClock(render);
      clock(running());
    }

    function update() {
      const active = running();
      if (worker) worker.postMessage({ running: active });
      else if (clock) clock(active);
      else if (active && !loading) {
        start().catch(() => {
          // The static artwork remains visible if the optional layer fails.
        });
      }
    }

    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sky?.toggleAttribute("data-offscreen", !visible);
      update();
    });
    viewport.observe(sky ?? canvas);
    const pause = new MutationObserver(update);
    pause.observe(document.documentElement, {
      attributeFilter: ["data-drift-paused", "data-travel", "data-horizon", "data-map"],
    });
    // A flight temporarily covers the destination with the same artwork.
    if (moon && canvas.parentElement) {
      pause.observe(canvas.parentElement, { attributeFilter: ["style"] });
    }
    document.addEventListener("visibilitychange", update);
    reduce.addEventListener("change", update);
    return () => {
      disposed = true;
      worker?.terminate();
      clock?.(false);
      sky?.removeAttribute("data-offscreen");
      viewport.disconnect();
      pause.disconnect();
      document.removeEventListener("visibilitychange", update);
      reduce.removeEventListener("change", update);
    };
  }, [moon, fallback]);

  if (moon) {
    return (
      <button className="destination" data-world={moon} aria-label={moon + " — open orbital map"}
        aria-haspopup="dialog" title="Open orbital map" onClick={openMap}>
        <canvas key={fallback ? "local" : "worker"} ref={surface} className="planet-surface" aria-hidden />
      </button>
    );
  }

  return (
    <div className="planet" aria-hidden="true">
      <canvas key={fallback ? "local" : "worker"} ref={surface} className="planet-surface" />
      <div className="ring-dust">
        <svg viewBox="0 0 1600 1120" fill="none">
          <defs>
            <clipPath id={mask}>
              {/* The rear half of the ring passes behind the globe. */}
              <path
                clipRule="evenodd"
                d="M-800 -560H800V560H-800Z M-371 0A371 371 0 0 1 371 0Z"
              />
            </clipPath>
          </defs>
          <g transform="translate(800 560) rotate(-23.95)">
            <g clipPath={`url(#${mask})`}>
              <g transform="scale(1 .21448)" strokeLinecap="round">
                {dust && tracks.map((radius, index) => dust === "compact" && index % 3 !== 0 ? null : (
                  <g
                    key={radius}
                    className="ring-track"
                    style={{ animationDuration: `${16 * (radius / 500) ** 1.5}s` }}
                  >
                    <circle
                      r={radius}
                      stroke={index % 3 === 1 ? "#111" : "#fff"}
                      strokeWidth={index % 3 === 1 ? 10 : 6}
                      strokeOpacity={0.48}
                      strokeDasharray="34 88 6 51 83 160 12 218 4 76 23 190"
                      strokeDashoffset={index * 257}
                    />
                    <circle
                      r={radius + 3}
                      stroke="white"
                      strokeWidth={4}
                      strokeOpacity={0.85}
                      strokeDasharray="1 112 4 8 1 310 2 48 1 84 9 180"
                      strokeDashoffset={index * 173}
                    />
                  </g>
                ))}
              </g>
            </g>
          </g>
        </svg>
      </div>
      <span className="transit" />
    </div>
  );
}
