import Footer from "@/components/Footer";
import Lens from "./Lens";
import "./notes.css";

export const metadata = {
  title: "Behind the scenes | Starfield",
  alternates: { canonical: "/behind-the-scenes" },
  robots: { index: false },
};

const notes = [
  ["Planet surfaces", "planetSurface.ts",
    "Callisto starts as a flat strip of cloud bands. A repeating noise pattern joins the two ends without a seam. Each frame samples the visible half of the sphere a little farther along the strip. The lighting stays fixed as the clouds turn underneath it."],
  ["Gravitational lensing", "starRenderer.ts",
    "Stars within two planet radii shift away from the center. The displacement falls to zero at the outer edge and fades as warp speed rises. Move the slider to exaggerate the effect on a regular grid of stars."],
  ["The event horizon", "accretion.ts",
    "A WebGL shader draws the accretion disk twice. One view looks straight at the tilted disk. The other bends its far edge over the shadow. Both sample the same moving texture, so a bright thread appears in both views. As you approach, the disk clock slows while the camera keeps moving."],
  ["Moon flights", "moonFlight.ts",
    "Follow a moon between pages and watch its surface. A single texture travels above both pages. The browser compositor can move and scale that layer while the next page mounts. Once the destination is measured, the texture settles over the new globe."],
  ["Worker threads", "stars.worker.ts · surface.worker.ts",
    "Where OffscreenCanvas is available, separate workers draw the stars and the spinning globe. The page sends changes in size, position and visibility. Browsers without that path can draw locally, and the planet artwork is already in place before the first frame."],
  ["Frame budget", "starRenderer.ts · Planet.tsx",
    "The sky keeps its stars between routes. During warp, streaks of similar brightness share a canvas stroke. The globe waits for the entrance animation to finish before starting its surface work, and stops drawing when it leaves the viewport."],
];
export default function BehindTheScenes() {
  return <>
    <main className="notes" id="main-content">
      <code>farhan@starfield:~$ inspect</code>
      <h1>Behind the scenes</h1>
      {notes.map(([title,file,copy],i) => <section key={title}>
        <code>0{i+1}　{file}</code>
        <h2>{title}</h2>
        <p>{copy}</p>
        {i === 1 && <Lens/>}
        {i === 2 && <a href="#blackhole">Visit the event horizon ↗</a>}
        {i === 3 && <a href="#map">Open the orbital map ↗</a>}
      </section>)}
    </main>
    <Footer/>
  </>;
}
