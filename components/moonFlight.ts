// Keep one fixed-size layer alive across the route swap. Only its transform
// changes, so the browser can zoom the texture without relaying out the page.
export function launchMoon(source: HTMLElement, duration: number, onEnd: () => void) {
  const width = innerWidth;
  const body = document.createElement("div");
  body.className = "moon-flight";
  body.dataset.world = source.dataset.world;
  body.setAttribute("aria-hidden", "true");
  const start = source.getBoundingClientRect();
  document.body.append(body);
  const size = 320;
  body.style.width = body.style.height = `${size}px`;
  const centered = (x: number, y: number, diameter: number) =>
    `translate3d(${x - size / 2}px,${y - size / 2}px,0) scale(${diameter / size})`;
  const at = (r: DOMRect) => centered(r.x + r.width / 2, r.y + r.height / 2, r.width);
  const approach = centered(innerWidth / 2, innerHeight * 0.48,
    Math.min(innerWidth * 0.7, innerHeight * 0.54, 420));
  source.style.visibility = "hidden";
  let target: HTMLElement | null = null;
  let landingScroll = 0;
  let motion = body.animate(
    [{ transform: at(start) }, { transform: approach }],
    // Keep approaching while the router mounts the destination.
    { duration: duration + 550, easing: "cubic-bezier(.25,0,.22,1)", fill: "both" },
  );

  function cancel() {
    if (!body.isConnected) return;
    motion.cancel();
    body.remove();
    source.style.visibility = "";
    if (target) target.style.visibility = "";
    window.removeEventListener("resize", resize);
    window.removeEventListener("scroll", followScroll);
    onEnd();
  }
  function resize() {
    // Mobile browser controls can change viewport height during route scroll.
    if (innerWidth !== width) cancel();
  }
  function followScroll() {
    if (target && Math.abs(scrollY - landingScroll) > 1) cancel();
  }
  window.addEventListener("resize", resize);
  window.addEventListener("scroll", followScroll, { passive: true });

  function land() {
    if (!body.isConnected) return;
    target = document.querySelector<HTMLElement>(".destination");
    if (!target || target.dataset.world !== body.dataset.world) {
      cancel();
      return;
    }
    landingScroll = scrollY;
    const end = at(target.getBoundingClientRect());
    const current = getComputedStyle(body).transform;
    target.style.visibility = "hidden";
    motion.cancel();
    motion = body.animate(
      [{ transform: current }, { transform: end }],
      { duration: 580, easing: "cubic-bezier(.27,.08,.2,1)", fill: "both" },
    );
    motion.onfinish = cancel;
  }
  return { land, cancel };
}
