"use client";

import * as React from "react";
import {
  ThemeProvider as NextThemesProvider,
  ThemeProviderProps,
} from "next-themes";

interface customThemeProviderProps extends ThemeProviderProps {
  children: React.ReactNode;
}

export function ThemeProvider({
  children,
  ...props
}: customThemeProviderProps) {
  // next-themes also disables transitions on mount, forcing a full style
  // recalculation even though its inline script already set the theme.
  React.useEffect(() => {
    const root = document.documentElement;
    let dark = root.classList.contains("dark");
    let frame = 0;
    const restore = () => root.removeAttribute("data-changing-theme");
    const observer = new MutationObserver(() => {
      const next = root.classList.contains("dark");
      if (dark === next) return;
      dark = next;
      root.setAttribute("data-changing-theme", "");
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(restore);
      });
    });
    observer.observe(root, { attributeFilter: ["class"] });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      restore();
    };
  }, []);

  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
