"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { navItems } from "@/lib/data";
import { ChevronsRight } from "lucide-react";
import { launchMoon } from "./moonFlight";

const destinations = new Set(["/", ...navItems.map((item) => item.path)]);
const travelMs = 600;

export default function StarField() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const navigation = useRef(router);
  const arrive = useRef<(() => void) | null>(null);

  useEffect(() => {
    navigation.current = router;
  }, [router]);

  useEffect(() => {
    arrive.current?.();
    const hero = document.querySelector(".hero");
    const sky = hero?.querySelector(".sky");
    if (!hero || !sky) return;
    const layout = new ResizeObserver(() => {
      document.documentElement.style.setProperty(
        "--warp-y",
        sky.getBoundingClientRect().bottom + scrollY + "px",
      );
    });
    layout.observe(hero);
    layout.observe(sky);
    return () => layout.disconnect();
  }, [pathname]);

  useEffect(() => {
    const el = canvas.current!;
    const trigger = button.current!;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    let w = 0,
      h = 0,
      frame = 0,
      timer = 0,
      pulse = 0,
      last = 0;
    let destination = "";
    let flight: ReturnType<typeof launchMoon> | undefined;
    let departureTimer = 0;
    let arrivalTimer = 0;
    let rampMs = 1600;
    let rampStart = 0,
      initialSpeed = 0,
      speed = 0,
      distance = 0,
      held = false;
    const stars = Array.from({ length: 1300 }, () => ({
      x: Math.random() - 0.5,
      y: Math.random() - 0.5,
      depth: Math.random(),
      size: Math.random() ** 4,
    }));

    function draw(now: number) {
      frame = 0;
      const elapsed = now - last;
      const drifting = !reduce.matches && !root.hasAttribute("data-drift-paused");
      // Limit idle work to 30 fps, but draw every frame during warp.
      if (drifting && !held && !destination && !speed && now >= pulse && elapsed < 32) {
        schedule();
        return;
      }
      const dt = Math.min(65, elapsed);
      last = now;
      if (held || destination) {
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
      ctx!.clearRect(0, 0, w, h);
      ctx!.strokeStyle = root.classList.contains("dark")
        ? "#ffffff"
        : "#333333";
      ctx!.lineCap = "round";
      const count = Math.min(stars.length, Math.ceil((w * h) / 1100));
      for (let i = 0; i < count; i++) {
        const star = stars[i];
        const z = (star.depth + distance) % 1;
        const scale = 0.22 + z * z * 2;
        const x = star.x * w,
          y = star.y * h;
        ctx!.globalAlpha =
          (0.18 + star.size * 0.68) * Math.min(1, z * 6, (1 - z) * 7);
        ctx!.lineWidth = 0.85 + star.size * 1.35;
        ctx!.beginPath();
        ctx!.moveTo(w / 2 + x * scale, h / 2 + y * scale);
        ctx!.lineTo(
          w / 2 + x * scale * (1 - speed * 0.25) + 0.01,
          h / 2 + y * scale * (1 - speed * 0.25),
        );
        ctx!.stroke();
      }
      if (drifting || speed || held || destination || now < pulse) schedule();
    }
    function schedule() {
      if (!frame && !document.hidden) frame = requestAnimationFrame(draw);
    }
    function resize() {
      const ratio = Math.min(2, devicePixelRatio);
      w = innerWidth;
      h = innerHeight;
      el.width = w * ratio;
      el.height = h * ratio;
      ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
      schedule();
    }
    function accelerate(duration: number) {
      rampStart = performance.now();
      rampMs = duration;
      initialSpeed = speed;
      pulse = 0;
      setActive(true);
      root.dataset.warp = "";
      schedule();
    }
    function release() {
      clearTimeout(timer);
      held = false;
      if (destination) return;
      setActive(false);
      root.removeAttribute("data-warp");
    }
    function arriveAtPage() {
      if (destination === location.pathname) flight?.land();
      else flight?.cancel();
      finishTravel();
    }
    function finishTravel() {
      if (!destination) return;
      clearTimeout(departureTimer);
      clearTimeout(arrivalTimer);
      destination = "";
      root.removeAttribute("data-travel");
      release();
    }
    function depart() {
      // Let a slow or cancelled navigation recover without trapping the page.
      arrivalTimer = window.setTimeout(cancelTravel, 1400);
      navigation.current.push(destination);
    }
    function navigate(event: MouseEvent) {
      if (
        reduce.matches || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
      ) return;
      const link = event.target instanceof Element
        ? event.target.closest<HTMLAnchorElement>("a[href]")
        : null;
      if (!link || link.target || link.hasAttribute("download") ||
          link.origin !== location.origin || link.hash || link.search ||
          !destinations.has(link.pathname) || link.pathname === location.pathname) return;

      // Intercept only ordinary portfolio links before Next's Link handler.
      event.preventDefault();
      if (destination) return;
      clearTimeout(timer);
      flight?.cancel();
      const source = link.querySelector<HTMLElement>(".satellite");
      if (source && typeof source.animate === "function") {
        flight = launchMoon(source, travelMs, () => { flight = undefined; });
      }
      destination = link.pathname;
      navigation.current.prefetch(destination);
      root.dataset.travel = "";
      accelerate(travelMs);
      departureTimer = window.setTimeout(depart, travelMs);
    }
    function press(e: PointerEvent) {
      if (e.button || !e.isPrimary || reduce.matches || destination) return;
      rampStart = 0;
      if (
        e.target !== trigger &&
        (e.target as Element).closest(
          "a, input, textarea, button:not(.warp), label",
        )
      )
        return;
      timer = window.setTimeout(() => {
        held = true;
        accelerate(1600);
      }, 240);
    }
    function burst(event: MouseEvent) {
      if (reduce.matches || destination) return;
      // A held button also fires a click on release. Avoid a second burst.
      if (event.detail && rampStart) return;
      pulse = performance.now() + 220;
      schedule();
    }
    function cancelTravel() {
      flight?.cancel();
      flight = undefined;
      finishTravel();
    }
    function resetMotion() {
      if (destination && !arrivalTimer) navigation.current.push(destination);
      cancelTravel();
      release();
      cancelAnimationFrame(frame);
      frame = pulse = speed = 0;
      last = performance.now();
      schedule();
    }
    const observer = new MutationObserver(schedule);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["class", "data-drift-paused"],
    });

    resize();
    arrive.current = arriveAtPage;
    document.addEventListener("click", navigate, true);
    window.addEventListener("popstate", cancelTravel);
    trigger.addEventListener("click", burst);
    window.addEventListener("resize", resize);
    window.addEventListener("pointerdown", press);
    const stops = ["pointerup", "pointercancel", "blur", "scroll"];
    stops.forEach((event) => window.addEventListener(event, release));
    document.addEventListener("visibilitychange", resetMotion);
    reduce.addEventListener("change", resetMotion);
    return () => {
      arrive.current = null;
      cancelTravel();
      document.removeEventListener("click", navigate, true);
      window.removeEventListener("popstate", cancelTravel);
      release();
      observer.disconnect();

      cancelAnimationFrame(frame);
      trigger.removeEventListener("click", burst);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", press);
      stops.forEach((event) => window.removeEventListener(event, release));
      document.removeEventListener("visibilitychange", resetMotion);
      reduce.removeEventListener("change", resetMotion);
    };
  }, []);

  return (
    <>
      <canvas aria-hidden="true" ref={canvas} className="stars" />
      <button className="warp" ref={button} data-active={active}>
        <ChevronsRight size={18} />
        <span className="warp-label">
          <span aria-hidden={active}>Hold anywhere to warp</span>
          <span aria-hidden={!active}>Warping...</span>
        </span>
      </button>
    </>
  );
}
