"use client";

import { useEffect, useId, useRef } from "react";

// Radii are in the original 1600 × 1120 illustration's coordinate system.
const tracks = [443, 479, 495, 516, 539, 562, 581, 601, 627, 650, 672, 691, 712, 755];

export type Moon = "Europa" | "Ganymede" | "Io";

export default function Planet({ moon }: { moon?: Moon }) {
  const mask = useId();
  const surface = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = surface.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let disposed = false;
    let loading = false;
    let frame = 0;
    let elapsed = 0;
    let last = 0;
    let render: ((time: number) => void) | undefined;

    function paint(now: number) {
      if (now - last >= 48) {
        elapsed += Math.min(now - last, 100);
        last = now;
        render?.(elapsed);
      }
      frame = requestAnimationFrame(paint);
    }

    function update() {
      cancelAnimationFrame(frame);
      if (disposed || !visible || document.hidden || reduce.matches ||
          document.documentElement.hasAttribute("data-drift-paused")) return;
      if (render) {
        last = performance.now();
        frame = requestAnimationFrame(paint);
      } else if (!loading) {
        loading = true;
        import("./planetSurface").then(async ({ createSurface }) => {
          const entrance = canvas.parentElement?.getAnimations().find(
            (animation) => animation instanceof CSSAnimation && animation.animationName === "orbital-entry",
          );
          await entrance?.finished;
          if (disposed) return;
          render = await createSurface(canvas, moon);
          if (!disposed && render) {
            render(0);
            canvas.classList.add("ready");
            update();
          }
        }).catch(() => {
          // The static artwork remains visible if the optional layer fails.
        });
      }
    }

    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    viewport.observe(canvas);
    const pause = new MutationObserver(update);
    pause.observe(document.documentElement, { attributeFilter: ["data-drift-paused"] });
    document.addEventListener("visibilitychange", update);
    reduce.addEventListener("change", update);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      viewport.disconnect();
      pause.disconnect();
      document.removeEventListener("visibilitychange", update);
      reduce.removeEventListener("change", update);
    };
  }, [moon]);

  if (moon) {
    return (
      <div className="destination" data-world={moon} aria-hidden="true">
        <canvas ref={surface} className="planet-surface" />
      </div>
    );
  }

  return (
    <div className="planet" aria-hidden="true">
      <canvas ref={surface} className="planet-surface" />
      <svg className="ring-dust" viewBox="0 0 1600 1120" fill="none">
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
              {tracks.map((radius, index) => (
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
  );
}
