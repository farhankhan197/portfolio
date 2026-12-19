export const worlds = [
  { moon: "Callisto", page: "Home", href: "/" },
  { moon: "Europa", page: "About", href: "/about" },
  { moon: "Ganymede", page: "Projects", href: "/projects" },
  { moon: "Io", page: "Skills", href: "/skills" },
] as const;

export function openMap() {
  window.history.replaceState(window.history.state, "", "#map");
  window.dispatchEvent(new Event("open-terminal"));
}

// Keep the chart usable even in browsers that block session storage.
const seen = new Set<string>();
export function visit(path: string) {
  seen.add(path);
  try {
    sessionStorage.setItem("starfield:visited:" + path, "1");
    if (!sessionStorage.getItem("starfield:start")) {
      sessionStorage.setItem("starfield:start", String(performance.timeOrigin));
    }
  } catch { /* In-memory visits still work. */ }
}

export function visited(path: string) {
  if (seen.has(path)) return true;
  try { return sessionStorage.getItem("starfield:visited:" + path) === "1"; }
  catch { return false; }
}
