import { useEffect, useRef, useState } from "react";
import { ArrowRight, CornerDownLeft, Terminal, X } from "lucide-react";
import { useTheme } from "next-themes";
import { socialLinks } from "@/lib/data";
import { startEngine } from "./engineAudio";

const commands = [
  ["about", "Who am I?"],
  ["projects", "Explore my work"],
  ["skills", "Technical capabilities"],
  ["resume", "Download resume"],
  ["contact", "Get in touch"],
  ["warp", "Engage warp drive"],
  ["theme", "Switch appearance"],
  ["sound", "Ambient audio"],
  ["home", "Return home"],
  ["help", "Show more commands"],
];
const extras = [
  ["meteor", "Shooting star"], ["eclipse", "Cross Callisto"],
  ["blackhole", "Cross the event horizon"], ["exit", "Close terminal"],
  ["sound on", "Enable ambience"], ["sound off", "Mute ambience"],
];
const resume = socialLinks.find(link => link.name === "Resume")?.url;

export default function Observatory({ warping, request }: { warping: boolean; request: number }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const engine = useRef<ReturnType<typeof startEngine> | null>(null);
  const [sound, setSound] = useState(false);
  const [message, setMessage] = useState("");
  const [horizon, setHorizon] = useState(false);
  const art = useRef<HTMLCanvasElement>(null);


  const { resolvedTheme, setTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [help, setHelp] = useState(false);
  const prefix = query.trim().toLowerCase();
  const matches = (prefix || help ? commands.concat(extras) : commands)
    .filter(([name]) => name.startsWith(prefix));
  const selected = matches[index]?.[0];
  function edit(value: string) {
    setQuery(value);
    setIndex(0);
    setMessage("");
  }
  useEffect(() => {
    dialog.current?.showModal();
    input.current?.focus({ preventScroll: true });
  }, [request]);
  useEffect(() => () => engine.current?.close(), []);
  useEffect(() => {
    dialog.current?.querySelector("[aria-selected=true]")?.scrollIntoView({block: "nearest"});
  }, [index, query, help]);

  useEffect(() => {
    if (!sound) return;
    function mix() {
      engine.current?.update(warping, document.hidden ||
        document.documentElement.hasAttribute("data-drift-paused"));
    }
    mix();
    const observer = new MutationObserver(mix);
    observer.observe(document.documentElement, { attributeFilter: ["data-drift-paused"] });
    document.addEventListener("visibilitychange", mix);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", mix);
    };
  }, [sound, warping]);

  useEffect(() => {
    if (!horizon) return;
    let cancelled = false;
    import("./horizon").then(({ drawHorizon }) => {
      if (art.current && !cancelled) drawHorizon(art.current);
    });
    return () => { cancelled = true; };
  }, [horizon]);

  function run(value: string) {
    const cmd = value.trim().toLowerCase();
    edit("");
    if (cmd === "help") {
      setHelp(true);
      setMessage("↑ ↓ select · Tab completes · Enter runs a prefix");
      input.current?.focus();
      return;
    }
    if (cmd === "theme") {
      setTheme(resolvedTheme === "dark" ? "light" : "dark");
      return;
    }
    if (cmd === "resume" && resume) {
      const link = document.createElement("a");
      link.href = resume;
      link.download = "";
      link.click();
      dialog.current?.close();
      return;
    }
    if (["home", "about", "projects", "skills", "contact"].includes(cmd)) {
      const href = cmd === "home" ? "/" : "/" + cmd;
      dialog.current?.close();
      if (location.pathname === href) window.scrollTo(0, 0);
      else document.querySelector<HTMLAnchorElement>(`#pages a[href="${href}"]`)?.click();
      return;
    }
    if (cmd === "exit") return dialog.current?.close();
    if (cmd === "blackhole" || cmd === "black hole") {
      setHorizon(true);
      return;
    }
    if (cmd === "sound" || cmd === "sound on" || cmd === "sound off") {
      const enable = cmd === "sound" ? !sound : cmd === "sound on";
      if (enable === sound) return;
      try {
        if (enable) engine.current = startEngine();
        else {
          engine.current?.close();
          engine.current = null;
        }
        setSound(enable);
        if (enable && document.documentElement.hasAttribute("data-drift-paused")) {
          setMessage("Resume the starfield to hear the ambience.");
        }
      } catch {
        setMessage("Audio is unavailable in this browser.");
      }
      return;
    }

    if (!["meteor", "eclipse", "warp"].includes(cmd)) return setMessage("Unknown command. Try help.");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches)
      return setMessage("This effect is disabled by reduced motion.");
    if (document.documentElement.hasAttribute("data-drift-paused"))
      return setMessage("Resume the starfield to see this effect.");
    if (cmd === "meteor" || cmd === "warp") {
      dialog.current?.close();
      window.dispatchEvent(new Event(cmd === "warp" ? "terminal-warp" : "meteor"));
      return;
    }
    const transit = document.querySelector<HTMLElement>(".transit");
    if (!transit) return setMessage("Run eclipse on the home page, near Callisto.");
    dialog.current?.close();
    transit.closest(".sky")?.scrollIntoView({ block: "center", behavior: "smooth" });
    for (const animation of transit.getAnimations()) {
      // Skip the quiet part of the orbit, accounting for its negative delay.
      const timing = animation.effect?.getComputedTiming();
      if (timing && typeof timing.duration === "number") {
        animation.currentTime = (timing.delay ?? 0) + timing.duration * .91;
      }
    }
  }


  return (
    <dialog ref={dialog} className="console" aria-label="Starfield terminal"
      onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
      onClose={() => {
        setHorizon(false);
        edit("");
        setHelp(false);
      }}>
      <div>
        <header>
          <Terminal size={16} /> Starfield
          <span>/ {horizon ? "event horizon" : "terminal"}</span>
          <button aria-label="Close terminal" onClick={() => dialog.current?.close()}><X size={18} /></button>
        </header>
        {horizon ? (
          <div className="horizon">
            <canvas ref={art} width="1200" height="760" role="img"
              aria-label="A black hole bending a luminous disk of dust around its shadow" />
            <button onClick={() => { setHorizon(false); requestAnimationFrame(() => input.current?.focus()); }}>
              ← Return to terminal
            </button>
          </div>
        ) : (
          <>
            <form onSubmit={e => { e.preventDefault(); run(selected ?? query); }}>
              <label htmlFor="shell">farhan@starfield:~$</label>
              <input id="shell" ref={input} role="combobox" aria-label="Command"
                aria-expanded="true" aria-controls="suggestions" aria-autocomplete="list"
                aria-activedescendant={selected ? "cmd-" + index : undefined}
                autoComplete="off" autoCapitalize="none" spellCheck={false} enterKeyHint="go"
                value={query} placeholder={selected || "help"} onChange={e => edit(e.target.value)}
                onKeyDown={e => {
                  if (!matches.length || e.nativeEvent.isComposing) return;
                  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                    e.preventDefault();
                    setIndex((index + (e.key === "ArrowDown" ? 1 : -1) + matches.length) % matches.length);
                  } else if (e.key === "Tab" && !e.shiftKey && selected && prefix && prefix !== selected) {
                    e.preventDefault();
                    edit(selected);
                  }
                }} />
              <button aria-label="Run command"><CornerDownLeft size={17} /></button>
            </form>
            <p role="status">{message || (!matches.length && "No matches. Try help.")}</p>
            <div className="commands" role="listbox" aria-label="Commands" id="suggestions">
              {matches.map(([cmd, description], i) => (
                <button key={cmd} role="option" id={"cmd-" + i} tabIndex={-1}
                  aria-selected={index === i} onMouseDown={e => e.preventDefault()} onClick={() => run(cmd)}>
                  <ArrowRight size={14} />
                  <b>{cmd}</b>
                  <span>{cmd === "sound" ? "Ambience · " + (sound ? "on" : "off") : description}</span>
                </button>
              ))}
            </div>
            <div className="keyguide"><span>↑ ↓ Select</span><span>Tab Complete</span><span>↵ Run</span><span>Esc Close</span></div>
          </>
        )}
      </div>
    </dialog>
  );
}
