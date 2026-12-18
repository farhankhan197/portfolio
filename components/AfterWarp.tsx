"use client";

import { startTransition, useEffect, useState, type ReactNode } from "react";

// Direct visits and server renders include everything. On an animated route
// change, let the visible page land before mounting cards below the viewport.
export default function AfterWarp({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(() =>
    typeof document === "undefined" || !document.documentElement.hasAttribute("data-travel"),
  );
  useEffect(() => {
    if (ready) return;
    const frame = requestAnimationFrame(() => startTransition(() => setReady(true)));
    return () => cancelAnimationFrame(frame);
  }, [ready]);
  return ready ? children : null;
}
