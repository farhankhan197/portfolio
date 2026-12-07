"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";

const StarfieldBackground = () => {
  const [mounted, setMounted] = useState(false);
  const [isWarping, setIsWarping] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const idleMeasureRef = useRef<HTMLSpanElement>(null);
  const warpingMeasureRef = useRef<HTMLSpanElement>(null);
  const [labelWidths, setLabelWidths] = useState<{ idle: number; warping: number } | null>(null);
  const { resolvedTheme } = useTheme();
  const animationFrameId = useRef<number | null>(null);
  const slowdownFrameId = useRef<number | null>(null);

  useEffect(() => {
    setMounted(true);
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);
    const onMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener("change", onMotionChange);
    return () => mediaQuery.removeEventListener("change", onMotionChange);
  }, []);

  useEffect(() => {
    if (!mounted || reducedMotion) return;

    const measure = () => {
      if (idleMeasureRef.current && warpingMeasureRef.current) {
        setLabelWidths({
          idle: Math.ceil(idleMeasureRef.current.getBoundingClientRect().width),
          warping: Math.ceil(warpingMeasureRef.current.getBoundingClientRect().width),
        });
      }
    };

    measure();
    document.fonts?.ready.then(measure);
  }, [mounted, reducedMotion]);

  useEffect(() => {
    if (!mounted) return;

    let canvasWidth = window.innerWidth;
    let canvasHeight = window.innerHeight;
    let centerX = canvasWidth * 0.5;
    let centerY = canvasHeight * 0.5;
    let parallaxX = 0;
    let parallaxY = 0;
    let targetParallaxX = 0;
    let targetParallaxY = 0;
    let stars: Star[] = [];

    let warpFactor = 1;
    const maxWarpFactor = 8;
    const slowdownDuration = 80;
    let slowdownProgress = 0;

    class Star {
      normalizedX: number;
      normalizedY: number;
      distance: number;
      angle: number;
      speed: number;
      maxRadius: number;
      trail: { x: number; y: number }[];
      trailLength: number;

      constructor(existingStar?: Star) {
        if (existingStar) {
          this.angle = existingStar.angle;
          this.distance = existingStar.distance;
          this.speed = existingStar.speed;
          this.maxRadius = existingStar.maxRadius;
        } else {
          this.angle = Math.random() * Math.PI * 2;
          this.distance = Math.pow(Math.random(), 0.5);
          this.speed = 0.0005 + Math.random() * 0.001;
          this.maxRadius = 1 + Math.random() * 2;
        }

        this.normalizedX = Math.cos(this.angle) * this.distance;
        this.normalizedY = Math.sin(this.angle) * this.distance;
        this.trail = [];
        this.trailLength = 0;
      }

      update(originX: number, originY: number) {
        const currentSpeed = this.speed * warpFactor;
        this.distance += currentSpeed;

        if (this.distance > 1) {
          this.distance = 0.01;
        }

        this.normalizedX = Math.cos(this.angle) * this.distance;
        this.normalizedY = Math.sin(this.angle) * this.distance;

        const screenX = originX + this.normalizedX * centerX;
        const screenY = originY + this.normalizedY * centerY;
        this.trail.unshift({ x: screenX, y: screenY });

        this.trailLength = Math.floor(warpFactor * 5);
        if (this.trail.length > this.trailLength) {
          this.trail.pop();
        }
      }

      draw(ctx: CanvasRenderingContext2D, originX: number, originY: number) {
        const screenX = originX + this.normalizedX * centerX;
        const screenY = originY + this.normalizedY * centerY;
        const radius = this.maxRadius * this.distance;

        if (warpFactor > 1.05 && this.trail.length > 1) {
          for (let i = 0; i < this.trail.length - 1; i++) {
            const startPoint = this.trail[i];
            const endPoint = this.trail[i + 1];
            const opacity = remap(i, 0, this.trail.length - 1, 0.8, 0);

            ctx.beginPath();
            ctx.moveTo(startPoint.x, startPoint.y);
            ctx.lineTo(endPoint.x, endPoint.y);
            ctx.strokeStyle =
              resolvedTheme === "dark"
                ? `rgba(255, 255, 255, ${opacity})`
                : `rgba(0, 0, 0, ${opacity})`;
            ctx.lineWidth = radius * 0.8 * (1 - i / this.trail.length);
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(screenX, screenY, radius, 0, Math.PI * 2, false);
        ctx.closePath();
        ctx.fillStyle =
          resolvedTheme === "dark"
            ? "rgba(255, 255, 255, 0.85)"
            : "rgba(15, 23, 42, 0.65)";
        ctx.fill();
      }
    }

    function setup() {
      if (stars.length === 0) {
        stars = Array.from({ length: 75 }, () => new Star());
      } else {
        stars = stars.map((existingStar) => new Star(existingStar));
      }
    }

    function renderFrame(animate: boolean) {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      parallaxX += (targetParallaxX - parallaxX) * 0.06;
      parallaxY += (targetParallaxY - parallaxY) * 0.06;
      const originX = centerX + parallaxX;
      const originY = centerY + parallaxY;

      ctx.clearRect(0, 0, canvasWidth, canvasHeight);

      stars.forEach((star) => {
        if (animate) {
          star.update(originX, originY);
        }
        star.draw(ctx, originX, originY);
      });
    }

    function draw() {
      renderFrame(true);
      animationFrameId.current = requestAnimationFrame(draw);
    }

    function resizeCanvas() {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasWidth = window.innerWidth;
      canvasHeight = window.innerHeight;
      canvas.width = Math.floor(canvasWidth * dpr);
      canvas.height = Math.floor(canvasHeight * dpr);

      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      centerX = canvasWidth * 0.5;
      centerY = canvasHeight * 0.5;

      setup();
      if (reducedMotion) {
        renderFrame(false);
      }
    }

    let holdTimer: ReturnType<typeof setTimeout> | null = null;
    let warpActive = false;

    function startWarp(target: EventTarget | null) {
      if (
        target instanceof HTMLElement &&
        target.closest('a, button, input, textarea, select, [role="button"]')
      ) {
        return;
      }
      if (holdTimer) {
        clearTimeout(holdTimer);
      }
      holdTimer = setTimeout(() => {
        holdTimer = null;
        warpActive = true;
        if (slowdownFrameId.current) {
          cancelAnimationFrame(slowdownFrameId.current);
        }
        setIsWarping(true);
        warpFactor = maxWarpFactor;
      }, 180);
    }

    function stopWarp() {
      if (holdTimer) {
        clearTimeout(holdTimer);
        holdTimer = null;
      }
      if (!warpActive) return;

      warpActive = false;
      setIsWarping(false);
      slowdownProgress = 0;

      const easeOutSlowdown = () => {
        slowdownProgress++;

        if (slowdownProgress <= slowdownDuration) {
          const progress = slowdownProgress / slowdownDuration;
          warpFactor = 1 + (maxWarpFactor - 1) * Math.pow(1 - progress, 3);
          slowdownFrameId.current = requestAnimationFrame(easeOutSlowdown);
        } else {
          warpFactor = 1;
        }
      };

      easeOutSlowdown();
    }

    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / Math.max(canvasWidth, 1) - 0.5) * 2;
      const ny = (e.clientY / Math.max(canvasHeight, 1) - 0.5) * 2;
      targetParallaxX = nx * 28;
      targetParallaxY = ny * 28;
    };

    const handleMouseDown = (e: MouseEvent) => {
      if (e.button !== 0) return;
      startWarp(e.target);
    };
    const handleMouseUp = () => stopWarp();
    const handleTouchStart = (e: TouchEvent) => startWarp(e.target);
    const handleTouchEnd = () => stopWarp();

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    if (!reducedMotion) {
      document.addEventListener("mousemove", handleMouseMove, { passive: true });
      document.addEventListener("mousedown", handleMouseDown);
      document.addEventListener("mouseup", handleMouseUp);
      document.addEventListener("touchstart", handleTouchStart, { passive: true });
      document.addEventListener("touchend", handleTouchEnd);
      document.addEventListener("touchcancel", handleTouchEnd);
      document.addEventListener("dragstart", handleTouchEnd);
      window.addEventListener("blur", handleTouchEnd);
      animationFrameId.current = requestAnimationFrame(draw);
    }

    return () => {
      if (holdTimer) clearTimeout(holdTimer);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("touchstart", handleTouchStart);
      document.removeEventListener("touchend", handleTouchEnd);
      document.removeEventListener("touchcancel", handleTouchEnd);
      document.removeEventListener("dragstart", handleTouchEnd);
      window.removeEventListener("blur", handleTouchEnd);
      window.removeEventListener("resize", resizeCanvas);
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
      if (slowdownFrameId.current) cancelAnimationFrame(slowdownFrameId.current);
    };
  }, [resolvedTheme, mounted, reducedMotion]);

  if (!mounted) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed top-0 left-0 w-full h-full pointer-events-none"
        style={{ zIndex: -1 }}
      />
      {!reducedMotion && (
        <>
          <span
            aria-hidden="true"
            className="hidden md:inline-block fixed -top-96 left-0 pointer-events-none opacity-0 font-mono text-[11px] whitespace-nowrap"
          >
            <span ref={idleMeasureRef}>Hold anywhere to warp</span>
            <span ref={warpingMeasureRef}>Warping...</span>
          </span>

          <div
            aria-hidden="true"
            className={`hidden md:inline-flex items-center gap-2 fixed bottom-4 right-5 z-10 pointer-events-none font-mono text-[11px] backdrop-blur-md border rounded-full px-3 py-1 transition-colors duration-200 ${
              isWarping
                ? "text-foreground bg-background/85 border-sky-400/50 shadow-[0_0_16px_rgba(56,189,248,0.2)]"
                : "text-muted-foreground/80 bg-background/65 border-foreground/20"
            }`}
          >
            <span className="relative flex h-2 w-2 shrink-0">
              {isWarping && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
              )}
              <span
                className={`relative inline-flex rounded-full h-2 w-2 transition-colors duration-200 ${
                  isWarping
                    ? "bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.8)]"
                    : "bg-muted-foreground/60"
                }`}
              />
            </span>
            <motion.div
              initial={false}
              animate={
                labelWidths
                  ? { width: isWarping ? labelWidths.warping : labelWidths.idle }
                  : undefined
              }
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="relative overflow-hidden h-4 flex items-center"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={isWarping ? "warping" : "idle"}
                  initial={{ opacity: 0, y: 8, filter: "blur(3px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -8, filter: "blur(3px)" }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="whitespace-nowrap inline-block"
                >
                  {isWarping ? "Warping..." : "Hold anywhere to warp"}
                </motion.span>
              </AnimatePresence>
            </motion.div>
          </div>
        </>
      )}
    </>
  );
};

function remap(
  value: number,
  from1: number,
  to1: number,
  from2: number,
  to2: number
) {
  return from2 + ((value - from1) * (to2 - from2)) / (to1 - from1);
}

export default StarfieldBackground;
