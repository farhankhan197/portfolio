"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";

const StarfieldBackground = () => {
  const [mounted, setMounted] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  const animationFrameId = useRef<number | null>(null);



  useEffect(() => {
    if (!mounted) return;
    
    let canvasWidth = window.innerWidth;
    let canvasHeight = window.innerHeight;
    let centerX = canvasWidth * 0.5;
    let centerY = canvasHeight * 0.5;
    let stars: Star[] = [];

    let warpFactor = 1;
    const maxWarpFactor = 8;
    const slowdownDuration = 80;
    let slowdownProgress = 0;
    let isSlowingDown = false;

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

      update() {
        const currentSpeed = this.speed * warpFactor;
        this.distance += currentSpeed;

        if (this.distance > 1) {
          this.distance = 0.01;
        }

        this.normalizedX = Math.cos(this.angle) * this.distance;
        this.normalizedY = Math.sin(this.angle) * this.distance;

        const screenX = centerX + this.normalizedX * centerX;
        const screenY = centerY + this.normalizedY * centerY;
        this.trail.unshift({ x: screenX, y: screenY });

        this.trailLength = Math.floor(warpFactor * 5);
        if (this.trail.length > this.trailLength) {
          this.trail.pop();
        }
      }

      draw(ctx: CanvasRenderingContext2D) {
        const screenX = centerX + this.normalizedX * centerX;
        const screenY = centerY + this.normalizedY * centerY;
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
        ctx.fillStyle = resolvedTheme === "dark" ? "rgba(255, 255, 255, 0.85)" : "rgba(15, 23, 42, 0.65)";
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

    function draw() {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.clearRect(0, 0, canvasWidth, canvasHeight);

      stars.forEach((star) => {
        star.update();
        star.draw(ctx);
      });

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
    }

    function startWarp() {
      isSlowingDown = false;
      warpFactor = maxWarpFactor;
    }

    function stopWarp() {
      isSlowingDown = true;
      slowdownProgress = 0;

      const easeOutSlowdown = () => {
        slowdownProgress++;

        if (slowdownProgress <= slowdownDuration) {
          const progress = slowdownProgress / slowdownDuration;
          warpFactor = 1 + (maxWarpFactor - 1) * Math.pow(1 - progress, 3);
          requestAnimationFrame(easeOutSlowdown);
        } else {
          warpFactor = 1;
        }
      };

      easeOutSlowdown();
    }

    const handleMouseDown = () => startWarp();
    const handleMouseUp = () => stopWarp();
    const handleTouchStart = () => startWarp();
    const handleTouchEnd = () => stopWarp();

    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("touchstart", handleTouchStart);
    document.addEventListener("touchend", handleTouchEnd);

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    animationFrameId.current = requestAnimationFrame(draw);

    return () => {
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("touchstart", handleTouchStart);
      document.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("resize", resizeCanvas);
      if (animationFrameId.current)
        cancelAnimationFrame(animationFrameId.current);
    };

  }, [resolvedTheme, mounted]);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none"
      style={{ zIndex: -1 }}
    />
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