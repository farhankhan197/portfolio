"use client";

import { startTransition, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { navItems } from "@/lib/data";
import { ChevronsRight } from "lucide-react";
import type { createSky } from "./starRenderer";
import { launchMoon } from "./moonFlight";
import dynamic from "next/dynamic";
import type { SkyState } from "./starRenderer";

const destinations = new Set(["/behind-the-scenes", "/", ...navItems.map((item) => item.path)]);
const travelMs = 600;
const Observatory = dynamic(() => import("./Observatory"), { ssr: false });

export default function StarField() {
  const canvas = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState(false);
  const [terminal, setTerminal] = useState(0);
  const [prepared, setPrepared] = useState(false);
  useEffect(() => {
    if (terminal || prepared) return;
    // Prepare the closed dialog after the entrance, off the critical path.
    // Focus and pointer intent can bring the same work forward.
    const prepare = () => startTransition(() => setPrepared(true));
    let idle = 0;
    const timer = window.setTimeout(() => {
      if (window.requestIdleCallback) idle = window.requestIdleCallback(prepare, { timeout: 1200 });
      else prepare();
    }, 1400);
    window.addEventListener("prepare-terminal", prepare);
    return () => {
      clearTimeout(timer);
      if (idle) window.cancelIdleCallback(idle);
      window.removeEventListener("prepare-terminal", prepare);
    };
  }, [terminal, prepared]);

  useEffect(() => {
    function open() {
      const existing = document.querySelector<HTMLDialogElement>("dialog.console[open]");
      if (existing) existing.close();
      else setTerminal(n => n + 1);
    }
    function shortcut(e: KeyboardEvent) {
      if (e.defaultPrevented || e.isComposing || e.repeat || e.altKey) return;
      const modifier = e.ctrlKey || e.metaKey;
      if (modifier ? e.key.toLowerCase() !== "k" :
        e.key !== "/" || (e.target instanceof Element &&
          e.target.closest("input, textarea, select, [contenteditable]"))) return;
      e.preventDefault();
      open();
    }
    function discovery() {
      if (["#map", "#blackhole"].includes(location.hash)) setTerminal(n => n+1);
    }
    discovery();
    window.addEventListener("hashchange", discovery);
    window.addEventListener("open-terminal", open);
    window.addEventListener("keydown", shortcut);
    return () => {
      window.removeEventListener("hashchange", discovery);
      window.removeEventListener("open-terminal", open);
      window.removeEventListener("keydown", shortcut);
    };
  }, []);
  const pathname = usePathname();
  const router = useRouter();
  const navigation = useRef(router);
  const arrive = useRef<(() => void) | null>(null);
  const lens = useRef<SkyState["lens"]>(null);
  const updateSky = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (!active) return;
    const icon = document.createElement("link");
    icon.rel = "icon";
    icon.type = "image/svg+xml";
    icon.sizes = "any";
    icon.href = "/warp.svg";
    document.head.append(icon);
    return () => icon.remove();
  }, [active]);

  useEffect(() => {
    navigation.current = router;
  }, [router]);

  useEffect(() => {
    // The App Router can commit its loading boundary before the globe.
    // Attach the lens and hand off the flight in the same real page commit.
    const selector = pathname === "/" ? ".sky" :
      ["/skills", "/about", "/projects"].includes(pathname) ? ".destination" : null;
    if (!selector) {
      arrive.current?.();
      return;
    }
    const globe = document.querySelector(selector);
    if (globe) return connect(globe);

    let detach: (() => void) | undefined;
    const pending = new MutationObserver(() => {
      const target = document.querySelector(selector);
      if (!target) return;
      pending.disconnect();
      detach = connect(target);
    });
    pending.observe(document.body, { childList: true, subtree: true });
    return () => {
      pending.disconnect();
      detach?.();
    };

    function connect(globe: Element) {
      arrive.current?.();
      const home = globe.classList.contains("sky");
      const warpButton = button.current;
      function measure() {
        const rect = globe.getBoundingClientRect();
        const top = rect.top + scrollY;
        const x = rect.left + rect.width / 2;
        const y = top + rect.height / 2;
        const radius = rect.width * (home ? 0.23125 : 0.5);
        // Cards further down the page can resize the body during the flight.
        // Only update the worker when the lens itself has actually moved.
        const prev = lens.current;
        if (prev && prev.x === x && prev.y === y && prev.radius === radius) return;
        lens.current = { x, y, radius };
        updateSky.current?.();
        if (home) warpButton?.style.setProperty("--warp-y", top + rect.height + "px");
      }
      const layout = new ResizeObserver(measure);
      layout.observe(globe);
      layout.observe(document.body);
      window.addEventListener("scroll", scrollLens, { passive: true });
      let outside = false;
      function scrollLens() {
        const globe = lens.current;
        if (!globe) return;
        const y = globe.y - scrollY;
        const offscreen = y < -2 * globe.radius || y > innerHeight + 2 * globe.radius;
        if (!offscreen || !outside) updateSky.current?.();
        outside = offscreen;
      }
      return () => {
        layout.disconnect();
        window.removeEventListener("scroll", scrollLens);
        lens.current = null;
        warpButton?.style.removeProperty("--warp-y");
        updateSky.current?.();
      };
    }
  }, [pathname]);

  useEffect(() => {
    const host = canvas.current!;
    const trigger = button.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    let timer = 0;
    let ramp = 0;
    let held = false;
    let destination = "";
    let flight: ReturnType<typeof launchMoon> | undefined;
    let departureTimer = 0;
    let arrivalTimer = 0;
    let landingFrame = 0;
    let pointerNavigation = false;
    let meteor = 0;

    // The worker owns the same star positions through holds and route changes.
    // A transferred canvas can't be reused after a worker fails or React remounts.
    let worker: Worker | undefined;
    let local: ReturnType<typeof createSky> | undefined;
    function mount() {
      const surface = document.createElement("canvas");
      surface.className = "stars";
      host.replaceChildren(surface);
      return surface;
    }
    function motionEnabled() {
      return !reduce.matches && !root.hasAttribute("data-drift-paused");
    }
    function state() {
      return {
        width: innerWidth, height: innerHeight,
        ratio: Math.min(1.5, devicePixelRatio),
        dark: root.classList.contains("dark"),
        drifting: motionEnabled(),
        hidden: document.hidden || root.hasAttribute("data-horizon"),
        lens: !root.hasAttribute("data-map") && !root.hasAttribute("data-map-flight") && lens.current ? { ...lens.current, y: lens.current.y - scrollY } : null,
        meteor,
        ramp,
      };
    }
    function sync(burst = false) {
      if (worker) worker.postMessage({ state: state(), burst });
      else local?.update(state(), burst);
    }
    let disposed = false;
    async function fallback() {
      if (worker) {
        worker.onerror = null;
        worker.terminate();
        worker = undefined;
      }
      // The worker already bundles the renderer on modern browsers.
      const { createSky } = await import("./starRenderer");
      if (disposed) return;
      local = createSky(mount());
      sync();
    }
    if (typeof Worker !== "undefined" && "transferControlToOffscreen" in HTMLCanvasElement.prototype) {
      try {
        worker = new Worker(new URL("./stars.worker.ts", import.meta.url));
        worker.onerror = fallback;
        const surface = mount().transferControlToOffscreen();
        worker.postMessage({ canvas: surface, state: state() }, [surface]);
      } catch {
        fallback();
      }
    } else {
      fallback();
    }
    function resize() {
      sync();
    }
    function shoot() {
      if (!motionEnabled()) return;
      meteor++;
      sync();
    }
    function accelerate(duration: number) {
      ramp = duration;
      held = true;
      sync();
      setActive(true);
      root.dataset.warp = "";
    }
    function release() {
      clearTimeout(timer);
      if (destination || !ramp) return;
      ramp = 0;
      sync();
      setActive(false);
      root.removeAttribute("data-warp");
    }
    function arriveAtPage() {
      if (!destination) return;
      if (destination !== location.pathname) return cancelTravel();
      // Sample the flying moon on a fresh animation tick, after React's
      // route commit. Its compositor animation continues during the swap.
      landingFrame = requestAnimationFrame(() => {
        flight?.land();
        finishTravel();
      });
    }
    function finishTravel() {
      if (!destination) return;
      clearTimeout(departureTimer);
      clearTimeout(arrivalTimer);
      cancelAnimationFrame(landingFrame);
      destination = "";
      root.removeAttribute("data-travel");
      root.removeAttribute("data-map-flight");
      release();
    }
    function depart() {
      // Let a slow or cancelled navigation recover without trapping the page.
      arrivalTimer = window.setTimeout(cancelTravel, 1400);
      // Avoid the router's synchronous scroll measurements when already
      // at the origin. Retain its focus handling for keyboard navigation.
      if (destination === location.pathname) return arriveAtPage();
      navigation.current.push(destination, {
        scroll: !pointerNavigation || scrollX !== 0 || scrollY !== 0,
      });
    }
    function navigate(event: MouseEvent) {
      if (
        !motionEnabled() || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
      ) return;
      const link = event.target instanceof Element
        ? event.target.closest<HTMLAnchorElement>("a[href]")
        : null;
      if (!link || link.target || link.hasAttribute("download") ||
          link.origin !== location.origin || link.hash || link.search ||
          !destinations.has(link.pathname) || (link.pathname === location.pathname && !link.matches(".orbit-stop"))) return;

      // Intercept only ordinary portfolio links before Next's Link handler.
      event.preventDefault();
      if (destination) return;
      clearTimeout(timer);
      flight?.cancel();
      // Map stops and direct moon clicks supply their own body. For other
      // home links, depart from the matching moon's current orbital position.
      const source = link.querySelector<HTMLElement>(".satellite") ??
        (link.pathname === "/"
          ? document.querySelector<HTMLElement>(".destination")
          : location.pathname === "/"
            ? document.querySelector<HTMLElement>(`.sky .moon[href="${link.pathname}"] .satellite`)
            : null);
      if (source && typeof source.animate === "function") {
        flight = launchMoon(source, travelMs, () => { flight = undefined; });
      }
      if (link.matches(".orbit-stop")) root.setAttribute("data-map-flight", "");
      destination = link.pathname;
      pointerNavigation = event.detail > 0;
      accelerate(travelMs);
      root.dataset.travel = "";
      navigation.current.prefetch(destination);
      departureTimer = window.setTimeout(depart, travelMs);
    }
    let autoWarp = 0;
    function warp() {
      if (!motionEnabled() || destination) return;
      clearTimeout(autoWarp);
      accelerate(1600);
      autoWarp = window.setTimeout(release, 2450);
    }
    function press(e: PointerEvent) {
      clearTimeout(autoWarp);
      if (e.button || !e.isPrimary || !motionEnabled() || destination) return;
      held = false;
      if (
        e.target !== trigger &&
        (e.target as Element).closest(
          "a, input, textarea, summary, button:not(.warp), label, dialog",
        )
      )
        return;
      timer = window.setTimeout(() => {
        if (motionEnabled()) accelerate(1600);
      }, 240);
    }
    function burst(event: MouseEvent) {
      if (!motionEnabled() || destination) return;
      // A held button also fires a click on release. Avoid a second burst.
      if (event.detail && held) return;
      sync(true);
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
      sync();
    }
    const observer = new MutationObserver(() => {
      if (motionEnabled()) sync();
      else resetMotion();
    });
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["class", "data-drift-paused", "data-horizon", "data-map"],
    });

    arrive.current = arriveAtPage;
    updateSky.current = resize;
    window.addEventListener("meteor", shoot);
    window.addEventListener("terminal-warp", warp);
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
      disposed = true;
      arrive.current = null;
      updateSky.current = null;
      window.removeEventListener("meteor", shoot);
      window.removeEventListener("terminal-warp", warp);
      clearTimeout(autoWarp);
      cancelTravel();
      document.removeEventListener("click", navigate, true);
      window.removeEventListener("popstate", cancelTravel);
      release();
      observer.disconnect();

      if (worker) {
        worker.onerror = null;
        worker.terminate();
      }
      local?.stop();
      host.replaceChildren();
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
      <div aria-hidden="true" ref={canvas} />
      <svg className="flyby" viewBox="0 0 80 40" aria-hidden="true" fill="none" stroke="currentColor">
        <path d="M4 14h24v12H4zM52 14h24v12H52zM4 20h72M12 14v12m8-12v12m40-12v12m8-12v12M40 3v34"/>
        <path d="M34 12h12v16H34zM31 4q9 14 18 0Z" fill="var(--background)"/>
        <circle cx="40" cy="2" r="1.5" fill="currentColor"/>
      </svg>
      {(prepared || terminal > 0) && <Observatory warping={active} request={terminal} />}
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
