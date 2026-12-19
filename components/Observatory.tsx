import { useEffect, useLayoutEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowRight, CornerDownLeft, Terminal, X } from "lucide-react";
import { useTheme } from "next-themes";
import { socialLinks } from "@/lib/data";
import { visit, worlds } from "@/lib/orbits";
import OrbitMap from "./OrbitMap";
import Shell, { directories, projectFor, resolvePath, shellCommands } from "./Shell";
import "./observatory-tools.css";
import { useRouter } from "next/navigation";
import { startEngine } from "./engineAudio";

const EventHorizon = dynamic(() => import("./EventHorizon"), { ssr: false });

const commands = [
  ["about", "Who am I?"],
  ["projects", "Explore my work"],
  ["skills", "Technical capabilities"],
  ["resume", "Download resume"],
  ["contact", "Get in touch"],
  ["map", "Orbital navigation"],
  ["warp", "Engage warp drive"],
  ["theme", "Switch appearance"],
  ["sound", "Ambient audio"],
  ["home", "Return home"],
  ["man starfield", "Interaction guide"],
  ["help", "Show more commands"],
];
const extras = [
  ["meteor", "Shooting star"], ["eclipse", "Cross Callisto"],
  ["blackhole", "Cross the event horizon"], ["exit", "Close terminal"],
];
const resume = socialLinks.find(link => link.name === "Resume")?.url;

const historyKey = "starfield:history";
function readHistory(): string[] {
  try {
    const entries = JSON.parse(localStorage.getItem(historyKey) || "[]");
    if (Array.isArray(entries)) return entries.filter(line => typeof line === "string").slice(-40);
  } catch { /* Storage can be unavailable in private browsing. */ }
  return [];
}

export default function Observatory({ warping, request }: { warping: boolean; request: number }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const engine = useRef<ReturnType<typeof startEngine> | null>(null);
  const [sound, setSound] = useState(false);
  const [message, setMessage] = useState("");
  const [horizon, setHorizon] = useState(false);
  const router = useRouter();
  const [map, setMap] = useState(false);
  const [idleEnabled, setIdleEnabled] = useState(false);
  const [idle, setIdle] = useState(false);
  const [cwd, setCwd] = useState("");
  const [output, setOutput] = useState("");
  const [lines, setLines] = useState<string[]>(readHistory);
  const recall = useRef(0);
  const fromMap = useRef(false);
  const [crossing, setCrossing] = useState(false);

  const { resolvedTheme, setTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [help, setHelp] = useState(false);
  const prefix = query.trim().toLowerCase();
  const matches = (prefix || help ? commands.concat(extras, shellCommands(cwd,prefix)) : commands)
    .filter(([name]) => name.startsWith(prefix));
  const selected = matches[index]?.[0];
  function edit(value: string) {
    recall.current = 0;
    setOutput("");
    setQuery(value);
    setIndex(0);
    setMessage("");
  }
  useLayoutEffect(() => {
    if (!request) return;
    fromMap.current = false;
    const hash = location.hash;
    setHorizon(hash === "#blackhole");
    setMap(hash === "#map");
    dialog.current?.showModal();
    if (!["#map", "#blackhole"].includes(hash)) input.current?.focus({ preventScroll: true });
  }, [request]);
  useEffect(() => () => engine.current?.close(), []);
  useEffect(() => {
    if (!dialog.current?.open) return;
    dialog.current.querySelector("[aria-selected=true]")?.scrollIntoView({block: "nearest"});
  }, [index, query, help]);

  useEffect(() => {
    if (!sound) return;
    function mix() {
      engine.current?.update(warping || crossing, document.hidden ||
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
  }, [sound, warping, crossing]);

  useEffect(() => {
    if (!horizon) return;
    visit("#blackhole");
    const root = document.documentElement;
    root.setAttribute("data-horizon", "");
    return () => root.removeAttribute("data-horizon");
  }, [horizon]);

  useLayoutEffect(() => {
    if (!map) return;
    if (idle) dialog.current?.showModal();
    document.documentElement.setAttribute("data-map", "");
    return () => document.documentElement.removeAttribute("data-map");
  }, [map, idle]);

  useEffect(() => {
    if (!idleEnabled) return;
    let timer = 0;
    function wake() {
      if (idle) {
        dialog.current?.close();
        return;
      }
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (document.hidden || dialog.current?.open || document.querySelector("dialog[open], [data-travel], [data-drift-paused], #pages[data-open=true]") ||
            document.activeElement?.closest("input, textarea, select, [contenteditable]") ||
            matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        setIdle(true);
        setMap(true);
      }, 90000);
    }
    const events = ["pointerdown", "pointermove", "keydown", "scroll", "wheel", "visibilitychange"];
    events.forEach(name => document.addEventListener(name, wake, {passive:true}));
    if (!idle) wake();
    return () => {
      clearTimeout(timer);
      events.forEach(name => document.removeEventListener(name, wake));
    };
  }, [idleEnabled, idle, map, horizon, request]);

  function clearDiscovery() {
    if (["#map", "#blackhole"].includes(location.hash)) {
      window.history.replaceState(window.history.state, "", location.pathname + location.search);
    }
  }
  function back() {
    if (fromMap.current) {
      fromMap.current = false;
      setCrossing(false);
      run("map");
      return;
    }
    clearDiscovery();
    setMap(false);
    setHorizon(false);
    setCrossing(false);
    requestAnimationFrame(() => input.current?.focus());
  }

  function run(value: string) {
    let cmd = value.trim().toLowerCase().replace(/\s+/g," ");
    edit("");
    setHelp(false);
    if (!cmd) return;
    if (cmd === "history -c") {
      setLines([]);
      try { localStorage.removeItem(historyKey); } catch {}
      setMessage("History cleared.");
      return;
    }
    // Keep unknown commands out of the on-device history.
    const known = commands.concat(extras, shellCommands(cwd,cmd)).some(([name]) => name === cmd);
    if (cmd.length <= 256 && (known || /^(grep|find|ls|cat|cd) .+/.test(cmd))) {
      const next = [...lines.slice(-39), cmd];
      setLines(next);
      try { localStorage.setItem(historyKey, JSON.stringify(next)); } catch {}
    }
    if (cmd.startsWith("open ")) {
      const project = projectFor(cmd.slice(5));
      if (!project) return setMessage("Unknown project. Try ls projects/.");
      window.open(project.url, "_blank", "noopener,noreferrer");
      return;
    }
    if (cmd.startsWith("ssh ")) {
      const destination = worlds.find(world => world.moon.toLowerCase() === cmd.slice(4));
      if (!destination) return setMessage("Unknown moon. Try map.");
      const moon = document.querySelector<HTMLAnchorElement>('.sky a.moon[href="' + destination.href + '"]');
      if (moon) {
        dialog.current?.close();
        moon.click();
        return;
      }
      cmd = destination.page.toLowerCase();
    }
    if (cmd === "clear") return;
    if (cmd === "map" || cmd === "blackhole" || cmd === "black hole") {
      const hash = cmd === "map" ? "#map" : "#blackhole";
      window.history.replaceState(window.history.state, "", hash);
      setMap(cmd === "map");
      setHorizon(cmd !== "map");
      return;
    }
    if (cmd === "inspect") {
      dialog.current?.close();
      router.push("/behind-the-scenes");
      return;
    }
    if (cmd === "idle") {
      if (!idleEnabled && (matchMedia("(prefers-reduced-motion: reduce)").matches ||
          document.documentElement.hasAttribute("data-drift-paused"))) return setMessage("Motion is disabled.");
      setIdleEnabled(!idleEnabled);
      setMessage(idleEnabled ? "Idle mode off." : "Idle mode on · 90 seconds of inactivity");
      return;
    }
    if (/^(ls|cat|cd|grep|find)(\s|$)/.test(cmd) || ["whoami","git log","uptime","tree","pwd","neofetch","history","man starfield"].includes(cmd)) {
      if (cmd === "cd" || cmd.startsWith("cd ")) {
        const next = resolvePath(cwd, cmd.slice(2).trim() || "~");
        if (!Object.hasOwn(directories,next)) return setMessage("No such directory. Try tree.");
        setCwd(next);
      }
      setOutput(cmd);
      input.current?.focus({preventScroll:true});
      return;
    }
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

    if (cmd === "sound") {
      // Keep Enter on the toggle after clearing the command filter.
      setIndex(commands.findIndex(([name]) => name === "sound"));
      try {
        if (engine.current) {
          engine.current.close();
          engine.current = null;
          setSound(false);
          return;
        }
        engine.current = startEngine();
        setSound(true);
        if (document.documentElement.hasAttribute("data-drift-paused")) {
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
    <dialog ref={dialog} className={map ? "console observing mapping" : horizon ? "console observing" : "console"}
      aria-label={map ? "Orbital map" : horizon ? "Starfield event horizon" : "Starfield terminal"}
      onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
      onClose={() => {
        clearDiscovery();
        setMap(false);
        setIdle(false);
        setHorizon(false);
        setCrossing(false);
        edit("");
        setHelp(false);
      }}>
      {map ? <OrbitMap close={() => dialog.current?.close()} back={back} idle={idle} discover={() => { fromMap.current = true; run("blackhole"); }}/> : horizon ? (
        <EventHorizon onCrossing={setCrossing} close={() => dialog.current?.close()}
          back={back} fromMap={fromMap.current} />
      ) : (
          <div>
            <header>
              <Terminal size={16} /> Starfield
              <span>/ terminal</span>
              <button aria-label="Close terminal" onClick={() => dialog.current?.close()}><X size={18} /></button>
            </header>
            <form onSubmit={e => { e.preventDefault(); run(output && !query ? "clear" : selected ?? query); }}>
              <label htmlFor="shell"><span>farhan@</span>starfield:~{cwd && "/" + cwd}$</label>
              <span className="shell-entry">
                <input id="shell" ref={input} role="combobox" aria-label="Command"
                  aria-expanded={!output} aria-controls={output ? undefined : "suggestions"} aria-autocomplete="list"
                  aria-activedescendant={!output && selected ? "cmd-" + index : undefined}
                  autoComplete="off" autoCapitalize="none" spellCheck={false} enterKeyHint="go"
                  value={query} placeholder={output ? "command" : selected || "help"} onChange={e => edit(e.target.value)}
                  onKeyDown={e => {
                    if (e.nativeEvent.isComposing) return;
                    if (lines.length && ((e.key === "ArrowUp" && (!query && index === 0 || recall.current)) ||
                        (e.key === "ArrowDown" && recall.current))) {
                      e.preventDefault();
                      const offset = Math.min(lines.length, recall.current + (e.key === "ArrowUp" ? 1 : -1));
                      edit(lines[lines.length-offset] ?? "");
                      recall.current = offset;
                      return;
                    }
                    if (output || !matches.length) return;
                    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                      e.preventDefault();
                      setIndex((index + (e.key === "ArrowDown" ? 1 : -1) + matches.length) % matches.length);
                    } else if (e.key === "Tab" && !e.shiftKey && selected && prefix && prefix !== selected) {
                      e.preventDefault();
                      edit(selected);
                    }
                  }} />
                {!query && <span className="block-caret" aria-hidden/>}
              </span>
              <button aria-label="Run command"><CornerDownLeft size={17} /></button>
            </form>
            <p role="status">{message || (!matches.length && !/^(cat|ls|cd|grep|find)\s/.test(prefix) && "No matches. Try help.")}</p>
            {output ? <div className="shell-output" key={output + lines.length} aria-live="polite">
              <Shell command={output} cwd={cwd} history={lines} run={run}/>
            </div> : <div className="commands" role="listbox" aria-label="Commands" id="suggestions">
              {matches.map(([cmd, description], i) => (
                <button key={cmd} role="option" id={"cmd-" + i} tabIndex={-1}
                  aria-selected={index === i} onMouseDown={e => e.preventDefault()} onClick={() => run(cmd)}>
                  <ArrowRight size={14} />
                  <b>{cmd}</b>
                  <span>{cmd === "sound" ? "Ambience · " + (sound ? "on" : "off") : cmd === "idle" ? "Idle mode · " + (idleEnabled ? "on" : "off") : description}</span>
                </button>
              ))}
            </div>}
            <div className="keyguide">{output ? <span>Type a command or ↵ to clear</span> : <><span>↑ History · ↓ Select</span><span>Tab Complete</span><span>↵ Run</span></>}<span>Esc Close</span></div>
          </div>
      )}
    </dialog>
  );
}
