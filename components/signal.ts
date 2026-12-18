// Terminal glyphs in five columns. The same stars that fly out of the
// vanishing point settle into the message, then respond to the pointer.
const glyphs: Record<string, number[]> = {
  h: [16,16,22,25,17,17,17],
  e: [0,0,14,17,31,16,14],
  l: [12,4,4,4,4,4,14],
  o: [0,0,14,17,17,17,14],
  ",": [0,0,0,0,0,6,6,4,8],
  w: [0,0,17,17,21,21,10],
  r: [0,0,22,25,16,16,16],
  d: [1,1,13,19,17,17,15],
  _: [0,0,0,0,0,0,31],
};

export function signal(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!;
  // Keep depth sorted so adjacent streaks can share a single stroke.
  const count = 1300;
  const stars = Array.from({length: count}, (_, i) => ({
    x: Math.random()-.5, y: Math.random()-.5, z: (i+Math.random())/count,
  }));
  const halo = document.createElement("canvas");
  halo.width = halo.height = 64;
  const sprite = halo.getContext("2d")!;
  const glow = sprite.createRadialGradient(32,32,0,32,32,32);
  glow.addColorStop(0,"white");
  glow.addColorStop(.17,"white");
  glow.addColorStop(.22,"#ffffff55");
  glow.addColorStop(.46,"#ffffff13");
  glow.addColorStop(1,"#ffffff00");
  sprite.fillStyle = glow;
  sprite.fillRect(0,0,64,64);

  function layout() {
    const w = canvas.width, h = canvas.height;
    const lines = w < h ? ["hello,", "world_"] : ["hello, world_"];
    const pitch = Math.min(w*.79/(lines[0].length*6-1), h*.46/(lines.length*12-3));
    const dots = [];
    for (const [row, line] of lines.entries()) {
      for (const [col, letter] of Array.from(line).entries()) {
        for (const [y, mask] of (glyphs[letter] ?? []).entries()) {
          for (let x = 0; x < 5; x++) {
            if (!(mask & (16 >> x))) continue;
            dots.push({
              x: (col*6 + x - line.length*3 + 1)*pitch,
              y: (row*12 + y - (lines.length-1)*6 - 3.6)*pitch,
              dx: 0, dy: 0, pitch, cursor: letter === "_",
              angle: Math.random()*Math.PI*2, delay: Math.random()*.35,
            });
          }
        }
      }
    }
    return dots;
  }
  let points = layout();
  function draw(time: number, elapsed: number, reveal: number, pointer: {x:number; y:number}, still: boolean) {
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = "#fff";
    for (const star of stars) {
      const depth = (star.z + time*.017)%1;
      const size = (.6 + 1.7*depth*depth)*Math.min(1.2, w/840);
      const scale = (.1 + 2.2*depth*depth) * (1 - .95*(1-reveal)**5);
      ctx.globalAlpha = Math.min(depth, (1-depth)*6) * .78;
      ctx.fillRect(w*(.5 + star.x*scale), h*(.5 + star.y*scale), size, size);
    }
    for (const point of points) {
      const t = Math.max(0, Math.min(1, (reveal-point.delay)/.65));
      const travel = 1-(1-t)**3;
      const spread = (1-travel)*travel*Math.min(w,h)*2.5;
      const x = w/2 + point.x*travel + Math.cos(point.angle + 3*t)*spread;
      const y = h/2 + point.y*travel + Math.sin(point.angle + 3*t)*spread;
      const dx = x-pointer.x*w, dy = y-pointer.y*h;
      const range = point.pitch*6;
      const force = still ? 0 : Math.max(0,1-Math.hypot(dx,dy)/range)**2 * 5;
      const response = still ? 1 : 1-Math.exp(-elapsed*(force ? 14 : 4));
      point.dx += (dx*force-point.dx)*response;
      point.dy += (dy*force-point.dy)*response;
      const size = point.pitch*(1.6 + 1.85*travel);
      const pulse = point.cursor ? Math.cos(time*4.5) : Math.sin(time*2 + point.angle);
      ctx.globalAlpha = t*(still ? 1 : point.cursor ? .55+.45*pulse : .9+.1*pulse);
      ctx.drawImage(halo, x+point.dx-size/2, y+point.dy-size/2, size, size);
    }
  }
  // Stretch the stars in depth as the camera falls in. Releasing a partial
  // hold retraces the same paths instead of spawning another set of stars.
  function rush(progress: number, plunge: number) {
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0,0,w,h);
    ctx.strokeStyle = "white";
    ctx.lineWidth = Math.max(.8, w/1400);
    const speed = progress**3*.16 + plunge**2;
    const reach = Math.hypot(w,h);
    let previous = -1;
    for (const star of stars) {
      const z = (star.z + speed)%1;
      const band = Math.floor(z*24);
      if (band !== previous) {
        if (previous >= 0) ctx.stroke();
        ctx.beginPath();
        ctx.globalAlpha = Math.min(1, speed*Math.sin((band+.5)/24*Math.PI));
        previous = band;
      }
      const radius = z*z*reach;
      const tail = radius * (1-speed*.64);
      ctx.moveTo(w*.5+star.x*tail,h*.5+star.y*tail);
      ctx.lineTo(w*.5+star.x*radius,h*.5+star.y*radius);
    }
    ctx.stroke();
  }
  return { draw, rush, resize() { points = layout(); } };
}
