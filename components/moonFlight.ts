// Keep one fixed-size texture across the route swap. Animate position and
// scale independently so neither leg needs a computed transform matrix.
export function launchMoon(source: HTMLElement, duration: number, onEnd: () => void) {
  const width = innerWidth;
  const height = innerHeight;
  const start = source.getBoundingClientRect();
  const returning = source.classList.contains("destination");
  const texture = returning ? document.createElement("span") : source.querySelector<HTMLElement>(".moon-texture");
  // The map unmounts on departure. Its texture must survive the dialog.
  if (!texture) return;
  const body = source.closest(".orbit-stop") ? texture.cloneNode() as HTMLElement : texture;
  if (returning) {
    body.className = "moon-texture";
    body.dataset.world = source.dataset.world;
    document.documentElement.setAttribute("data-returning", "");
  }
  const size = 320;
  const centered = (x: number, y: number, diameter: number) => ({
    translate: `${x - size / 2}px ${y - size / 2}px`,
    scale: String(diameter / size),
  });
  const at = (r: DOMRect) => centered(r.x + r.width / 2, r.y + r.height / 2, r.width);
  // Footer links can launch a moon several screens away. Keep its
  // horizontal position and enter at the nearest edge of the viewport.
  const departure = centered(
    start.x + start.width / 2,
    Math.max(-start.width / 2, Math.min(height + start.width / 2, start.y + start.height / 2)),
    start.width,
  );
  const approach = centered(width / 2, height * 0.48,
    Math.min(width * 0.7, height * 0.54, 420));
  // Move the existing texture out of the fading page after all layout reads.
  body.classList.add("moon-flight");
  document.body.append(body);
  source.style.visibility = "hidden";
  let target: HTMLElement | null = null;
  let landingScroll = 0;
  let motion = body.animate(
    [departure, approach],
    // Keep approaching while the router mounts the destination.
    { duration: duration + 550, easing: "cubic-bezier(.25,0,.22,1)", fill: "both" },
  );

  const cancel = () => {
    if (!body.isConnected) return;
    motion.cancel();
    body.remove();
    body.classList.remove("moon-flight");
    if (returning) document.documentElement.removeAttribute("data-returning");
    else if (source.isConnected && body === texture) source.append(body);
    source.style.visibility = "";
    if (target) target.style.visibility = "";
    window.removeEventListener("resize", resize);
    window.removeEventListener("scroll", followScroll);
    onEnd();
  };
  function resize() {
    // Mobile browser controls can change viewport height during route scroll.
    if (innerWidth !== width) cancel();
  }
  function followScroll() {
    if (target && Math.abs(scrollY - landingScroll) > 1) cancel();
  }
  window.addEventListener("resize", resize);
  window.addEventListener("scroll", followScroll, { passive: true });

  const land = () => {
    if (!body.isConnected) return;
    const home = body.dataset.world === "Callisto";
    // On the way back the full-size globe becomes its orbiting counterpart.
    const selector = returning ? '.sky .satellite[data-world="' + body.dataset.world + '"]'
      : home ? ".sky .planet-light" : ".destination";
    target = document.querySelector<HTMLElement>(selector);
    if (!target || (!home && target.dataset.world !== body.dataset.world)) {
      cancel();
      return;
    }
    // The flight replaces Callisto's separate entrance on a home arrival.
    if (home) {
      target.querySelector(".planet")?.getAnimations().forEach(animation => {
        if (animation instanceof CSSAnimation && animation.animationName === "orbital-entry") animation.finish();
      });
    }
    if (returning) {
      for (const animation of target.getAnimations()) {
        if (animation instanceof CSSAnimation && animation.animationName === "moon-entry") animation.finish();
      }
    }
    landingScroll = scrollY;
    const end = at(target.getBoundingClientRect());
    const current = at(body.getBoundingClientRect());
    target.style.visibility = "hidden";
    motion.cancel();
    motion = body.animate(
      [current, end],
      { duration: 580, easing: "cubic-bezier(.27,.08,.2,1)", fill: "both" },
    );
    motion.onfinish = cancel;
  };
  return { land, cancel };
}
