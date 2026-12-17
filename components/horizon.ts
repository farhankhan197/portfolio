// Compose the direct and gravitationally bent images of a thin turbulent disk.
// Yield between strips so Escape and the close button remain responsive.
export function drawHorizon(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const {width, height} = canvas;
  const pixels = ctx.createImageData(width, height);
  let seed = 37;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const field = Float32Array.from({length: 65536}, random);
  function noise(x: number, y: number) {
    const i = Math.floor(x), j = Math.floor(y);
    const a = x-i, b = y-j, n = i + j*256;
    return (field[n&65535]*(1-a)+field[(n+1)&65535]*a)*(1-b)
      + (field[(n+256)&65535]*(1-a)+field[(n+257)&65535]*a)*b;
  }
  function disk(u: number, v: number) {
    const t = v + .05 * noise(u*3, v*4) + .013 * noise(u*10, v*30);
    return .15 + noise(u*3,t*11) * noise(u*7,t*62)
      + .63 * noise(u*21,t*180) + .23 * noise(u*63,t*370);
  }
  const exp = Math.exp;
  let row = 0;
  function strip() {
    if (!canvas.isConnected) return;
    const end = Math.min(row+48,height);
    for (;row<end;row++) for (let col=0;col<width;col++) {
      const dx=(col-width*.5)/155, dy=(row-height*.5)/155;
      const x=dx*.986-dy*.167, y=dy*.986+dx*.167;
      const r=Math.sqrt(x*x+y*y);
      const d=r-1, edge=Math.abs(d);
      const side=1.12-.49*x/(r+.1);
      const falloff=exp(-.029*x**4);
      let light=.008;
      if (d>0) {
        light+=.11*exp(-d*1.7)+.6*exp(-d*16);
        const arc = y < 0 ? 1.28 : 1.13;
        // Outer wings approach the equatorial plane at grazing angles.
        const v = Math.abs(y) - arc*exp(-.54*x*x);
        const s = y < 0 ? .38 : .14;
        const band = exp(-Math.abs(v)/(v<0?.048:s));
        light+=side*falloff*band*disk(x,v/(s+.08))**2*(y<0?2.35:1.3);
        if (random()>.996) light+=random()**4;
      }
      light+=side*(2.4*exp(-edge*98)+.38*exp(-edge*13));
      const v=y-.166/(1+.32*x*x);
      const fog=exp(-Math.abs(v)/.36);
      const layers=exp(-Math.abs(v)/(v<0?.047:.117));
      const direct=disk(x,v*2.2);
      light+=side*falloff*(layers*direct**2*2.45+.13*fog*direct);
      const grain=(random()-.5)*Math.min(.145,light+.025);
      const value=255*(1-exp(-light)+grain);
      const i=(row*width+col)*4;
      pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=value;
      pixels.data[i+3]=255;
    }
    if(row<height) requestAnimationFrame(strip);
    else {
      ctx!.putImageData(pixels,0,0);
      canvas.classList.add("ready");
    }
  }
  strip();
}
