"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Pause, Play, Terminal } from "lucide-react";
import { ModeToggle } from "@/components/ModeToggle";
import { visit, worlds } from "@/lib/orbits";
import { navItems } from "@/lib/data";

function prepareTerminal() {
  window.dispatchEvent(new Event("prepare-terminal"));
}

const pages = [{ name: "Home", path: "/" }, ...navItems];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    setOpen(false);
    if (worlds.some(world => world.href === pathname)) visit(pathname);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    function close(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header
      className="mast"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div>
        <Link prefetch={false} href="/" className="brand" onClick={() => setOpen(false)}>
          <svg viewBox="0 0 40 40" width="36" aria-hidden="true">
            <path
              fill="currentColor"
              d="M20 0Q22 18 39 20Q22 22 20 40Q18 22 1 20Q18 18 20 0"
            />
            <ellipse
              cx="20"
              cy="20"
              rx="22"
              ry="6"
              transform="rotate(-40 20 20)"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
          <span className="wordmark">Starfield</span>
        </Link>
        <div className="switches">
          <button
            aria-label="Open terminal"
            onPointerEnter={prepareTerminal}
            onFocus={prepareTerminal}
            aria-haspopup="dialog"
            aria-keyshortcuts="Control+k Meta+k"
            title="Terminal (Ctrl / ⌘ K)"
            onClick={() => {
              setOpen(false);
              window.dispatchEvent(new Event("open-terminal"));
            }}
          >
            <Terminal size={17} />
          </button>
          <button
            className="drift-toggle"
            aria-label={paused ? "Resume starfield" : "Pause starfield"}
            title={paused ? "Resume starfield" : "Pause starfield"}
            onClick={() => {
              setPaused(document.documentElement.toggleAttribute("data-drift-paused"));
            }}
          >
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>
          <ModeToggle />
          <button
            ref={toggle}
            className="menu-toggle md:hidden"
            aria-expanded={open}
            aria-controls="pages"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 6h16" />
              <path d="M4 12h16" />
              <path d="M4 18h16" />
            </svg>
          </button>
        </div>
        <nav id="pages" data-open={open}>
          {pages.map(item => {
            const world = worlds.find(w => w.href === item.path);
            return (
              <Link
                prefetch={false}
                key={item.path}
                href={item.path}
                onClick={() => setOpen(false)}
                aria-current={pathname === item.path ? "page" : undefined}
              >
                {world && <span className="nav-world" data-name={world.moon} aria-hidden="true">
                  <span data-world={world.moon} />
                </span>}
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
