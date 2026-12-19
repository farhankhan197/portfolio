import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Pause, Play, X } from "lucide-react";
import Link from "next/link";
import { visited, worlds } from "@/lib/orbits";

export default function OrbitMap({ close, back, idle, discover }: {
  close: () => void; back: () => void; idle: boolean; discover: () => void;
}) {
  const current = worlds.find(world => world.href === location.pathname);
  const system = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [highlight, setHighlight] = useState(-1);
  useEffect(() => {
    if (!idle) system.current?.closest("dialog")?.focus({preventScroll:true});
  }, [idle]);
  return (
    <div className="atlas" data-still={paused || highlight >= 0} data-idle={idle}>
      <div className="atlas-bar">
        <button onClick={back} aria-label="Return to terminal"><ArrowLeft size={17}/></button>
        Starfield <span>/ orbital map</span>
        <button className="orbit-pause" aria-label={paused ? "Resume orbits" : "Pause orbits"}
          onClick={() => setPaused(!paused)}>{paused ? <Play size={16}/> : <Pause size={16}/>}</button>
        <button aria-label="Close map" onClick={close}><X size={18}/></button>
      </div>
      <div className="orrery" ref={system}>
        {worlds.map(({moon: name, page, href}, i) => (
          <div className="orbit-track" key={name}>
            <div className="orbit-arm">
              <Link className="orbit-stop" href={href} prefetch={false}
                data-lit={highlight === i} aria-label={name + " — " + page}
                aria-current={location.pathname === href ? "page" : undefined}
                onClick={e => {
                  if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
                  if (location.pathname === href) {
                    e.preventDefault();
                    window.scrollTo(0, 0);
                  }
                  close();
                }}>
                <span className="satellite" data-world={name}>
                  <span className="moon-texture" data-world={name}/>
                </span>
                {!idle && current?.href === href && (
                  <svg className="locator" viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="currentColor">
                    <path d="M4 23V4H23 M77 4H96V23 M96 77V96H77 M23 96H4V77"/>
                    <path d="M50 0V6 M50 94V100 M0 50H6 M94 50H100"/>
                  </svg>
                )}
                <b>{name}</b>
              </Link>
            </div>
          </div>
        ))}
        {!idle && visited("#blackhole") && (
          <button className="anomaly" aria-label="Enter the black hole" title="Event horizon" onClick={discover}>
            <span aria-hidden="true"/>
          </button>
        )}
      </div>
      <div className="atlas-key">
        {!idle && current && (
          <div className="position-fix">
            <svg viewBox="0 0 24 24" width="18" fill="none" stroke="currentColor" strokeLinejoin="round" aria-hidden>
              <path d="m3 14 18-11-7 19-3-10-8 2Z M11 12 21 3M6 16l-3 3m6-1-3 3"/>
            </svg>
            You are here <strong>{current.moon}</strong>
          </div>
        )}
        {worlds.map(({moon: name, page, href}, i) => (
          <button key={name} aria-current={location.pathname === href ? "page" : undefined}
            onFocus={() => setHighlight(i)} onBlur={() => setHighlight(-1)}
            onPointerEnter={() => setHighlight(i)} onPointerLeave={() => setHighlight(-1)}
            onClick={() => system.current?.querySelectorAll<HTMLAnchorElement>("a")[i].click()}>
            <small>{name}{visited(href) && current?.href !== href &&
              <span className="visited-stop" role="img" aria-label="Visited" title="Visited">✓</span>}</small>{page}
          </button>
        ))}
      </div>
    </div>
  );
}
