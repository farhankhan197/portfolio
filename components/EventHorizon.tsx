import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ChevronsRight, Move, Orbit, Pause, Play, Terminal, X } from "lucide-react";
import { horizonScene } from "./horizonScene";
import "./horizon.css";

type Props = {
  close: () => void;
  back: () => void;
  fromMap: boolean;
  onCrossing: (active: boolean) => void;
};

export default function EventHorizon({ close, back, onCrossing, fromMap }: Props) {
  const stage = useRef<HTMLDivElement>(null);
  const charge = useRef<HTMLSpanElement>(null);
  const cross = useRef<HTMLButtonElement>(null);
  const scene = useRef<ReturnType<typeof horizonScene> | null>(null);
  const gesture = useRef<{ x: number; y: number; id: number; drag: boolean } | null>(null);
  const [beyond, setBeyond] = useState(false);
  const [paused, setPaused] = useState(() => document.documentElement.hasAttribute("data-drift-paused"));
  const [reduced, setReduced] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  const still = reduced || paused;

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    media.addEventListener("change", update);
    cross.current?.focus({preventScroll: true});
    const view = horizonScene(stage.current!, charge.current!, onCrossing, setBeyond);
    scene.current = view;
    return () => {
      media.removeEventListener("change", update);
      scene.current = null;
      view.dispose();
    };
  }, [onCrossing]);

  function release() {
    gesture.current = null;
    scene.current?.hold(false);
  }

  return (
    <div className="horizon" onKeyDown={event => {
      const {key} = event;
      if (!key.startsWith("Arrow")) return;
      event.preventDefault();
      scene.current?.move(key === "ArrowLeft" ? -.04 : key === "ArrowRight" ? .04 : 0,
        key === "ArrowUp" ? -.04 : key === "ArrowDown" ? .04 : 0);
    }}>
      <div className="horizon-view" ref={stage} role="img" aria-live="polite"
        aria-label={beyond ? "Stars spell hello, world." :
          "A black hole bending a luminous disk of dust around its shadow. Drag or use the arrow keys to orbit."}
        onPointerDown={e => {
          if (!e.isPrimary || e.button !== 0) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          gesture.current = {x: e.clientX, y: e.clientY, id: e.pointerId, drag: false};
          if (beyond) scene.current?.point(e.clientX/e.currentTarget.clientWidth, e.clientY/e.currentTarget.clientHeight);
          else scene.current?.hold(true);
        }}
        onPointerMove={e => {
          if (!e.isPrimary) return;
          const {clientWidth: w, clientHeight: h} = e.currentTarget;
          if (beyond) return scene.current?.point(e.clientX/w, e.clientY/h);
          const g = gesture.current;
          if (!g || g.id !== e.pointerId) return;
          const dx = e.clientX-g.x, dy = e.clientY-g.y;
          if (!g.drag && Math.hypot(dx,dy) < 6) return;
          g.drag = true;
          scene.current?.hold(false);
          scene.current?.move(dx/w, dy/h);
          g.x = e.clientX;
          g.y = e.clientY;
        }}
        onPointerLeave={() => scene.current?.point(-1,-1)}
        onLostPointerCapture={release}
        onContextMenu={e => e.preventDefault()}
      />
      <div className="horizon-top">
        <Terminal size={17} />
        <strong>Starfield</strong>
        <span>/ {beyond ? "signal received" : "event horizon"}</span>
        {!reduced && (
          <button aria-label={paused ? "Resume animation" : "Pause animation"} onClick={() => {
            setPaused(!paused);
            scene.current?.pause(!paused);
          }}>
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>
        )}
        <button aria-label="Close terminal" onClick={close}><X size={19} /></button>
      </div>
      <div className="horizon-controls">
        <button onClick={back}><ArrowLeft size={16} />{fromMap ? "Return to map" : "Return to terminal"}</button>
        <button className="horizon-cross" ref={cross}
          onClick={() => scene.current?.cross()}>
          <span ref={charge} aria-hidden="true" />
          <ChevronsRight size={17} />
          {beyond ? "Cross back" : "Cross the horizon"}
        </button>
        <span className="horizon-hint">
          {beyond ? <Move size={15} /> : <Orbit size={16} />}
          {beyond ? (still ? "hello, world" : "Stir the stars") :
            still ? "Drag to orbit" : "Drag to orbit · Hold to cross"}
        </span>
      </div>
    </div>
  );
}
