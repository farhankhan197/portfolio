import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Pause, Play, X } from "lucide-react";
import Link from "next/link";

const worlds = [
  ["Callisto", "Home", "/"],
  ["Europa", "About", "/about"],
  ["Ganymede", "Projects", "/projects"],
  ["Io", "Skills", "/skills"],
];

export default function OrbitMap({ close, back, idle }: {
  close: () => void; back: () => void; idle: boolean;
}) {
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
        {worlds.map(([name, page, href], i) => (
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
                <b>{name}</b>
              </Link>
            </div>
          </div>
        ))}
      </div>
      <div className="atlas-key">
        {worlds.map(([name, page, href], i) => (
          <button key={name} aria-current={location.pathname === href ? "page" : undefined}
            onFocus={() => setHighlight(i)} onBlur={() => setHighlight(-1)}
            onPointerEnter={() => setHighlight(i)} onPointerLeave={() => setHighlight(-1)}
            onClick={() => system.current?.querySelectorAll<HTMLAnchorElement>("a")[i].click()}>
            <small>{name}</small>{page}
          </button>
        ))}
      </div>
    </div>
  );
}
