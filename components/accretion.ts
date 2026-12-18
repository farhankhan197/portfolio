// Screen-space approximation of a tilted accretion disk. The two images use
// the same orbiting material, viewed directly and around the back of the hole.
const fragment = `
precision highp float;
uniform sampler2D noiseMap, streamMap, stars;
uniform vec2 size;
uniform float time, tilt, roll, zoom;

float noise(vec2 p) {
  return texture2D(noiseMap, p / 256.).r;
}

// At the ±π wrap, the automatic texture gradients see a whole orbit
// between adjacent pixels. Remove that mip bias in the narrow seam.
float flow(vec2 p, float bias) {
  return texture2D(streamMap, p/vec2(16.,256.), bias).r;
}

float gas(float radius, float angle) {
  float v = log(radius);
  // Integer repeats close the seam at one revolution. The streams slide
  // past each other at different speeds without winding up over time.
  float u = angle / 6.2831853 - v * .64;
  float bias = -8.*smoothstep(3.08,3.14,abs(angle));
  float cloud = flow(vec2(16.*u + time*.43, v*11.), bias);
  float eddy = flow(vec2(32.*u + time*.95, v*32. + 2.*cloud), bias);
  v += .068*cloud + .032*eddy;
  float lanes = flow(vec2(16.*u + time*.5, v*87.), bias);
  float threads = flow(vec2(64.*u + time*1.8, v*264.), bias);
  float sparks = flow(vec2(192.*u + time*5., v*526.), bias);
  float mass = (.25 + cloud*.66 + eddy*.28) *
               (.02 + lanes*.95 + threads*.66 + sparks*.43);
  return mass*mass;
}

void main() {
  float scale = min(size.y*.193, size.x*.217) * zoom;
  vec2 pos = (gl_FragCoord.xy - size*.5) * vec2(1.,-1.) / scale;
  float c = cos(roll), s = sin(roll);
  vec2 p = mat2(c,s,-s,c)*pos;
  float b = max(length(p), .0001);
  float d = abs(b - 1.);
  float side = p.x / b;
  float light = 0.;
  if (b > 1.) {
    // Bend the background towards the critical curve. Stars passing
    // through the Einstein ring stretch tangentially into pairs of arcs.
    vec2 sky = pos * (1. - 1.85/(b*b) - .045/(b*(d+.025)));
    sky = sky*.19 + vec2(roll*.24 + time*.0016, tilt*.33);
    float dust = noise(sky*7.)*.6 + noise(sky*23.)*.25 + noise(sky*80.)*.15;
    float belt = abs(sky.y + sky.x*.35 - .18 + dust*.19);
    float skyLight = .014 + .2*dust*dust*exp(-belt*5.);
    light += (skyLight + texture2D(stars,sky).r*1.35)*smoothstep(.0,.52,d);
  }

  // Intersect the ray with the inclined plane. An inverse-radius
  // correction lifts the far side into an arc over the shadow.
  vec2 plane = vec2(p.x, p.y/sin(tilt));
  float projected = max(.0001, length(plane));
  float depth = p.y / tan(tilt) / projected;
  float bend = 1. - depth;
  float r = b*b / (b*b/projected + .205*bend*bend);
  float theta = atan(plane.y, plane.x);
  float boost = 1. - .54*side;
  float near = smoothstep(-.05,.4,depth);
  float visible = max(near, smoothstep(.99,1.02,b));
  float inner = smoothstep(1.52,1.94,r);
  float envelope = inner * exp(-1.19*max(0.,r-1.96));
  float beam = .9*boost*boost + .1;
  if (r > 1.5 && r < 11.) {
    light += visible*envelope*beam*(.09+gas(r,theta)*1.95)*(1.+near*.55);
  }

  // A thinner inverted image below, then the narrow photon ring.
  float arc = .045 + .11*max(0.,p.y/b);
  float secondary = (b-1.)/arc;
  if (secondary > 0. && secondary < 6.) {
    float band = smoothstep(.4,.83,secondary)*exp(-1.45*max(0.,secondary-.83));
    light += beam*band*(.09+gas(1.2+secondary,atan(-plane.y,-plane.x)))*(.33+.7*near);
  }
  float rim = max(.005, .8/scale);
  light += boost*(2.8*exp(-d/rim) + .29*exp(-d*32.) + .11*exp(-d*6.));
  // Soft scattered light follows the same projected disk as the filaments.
  light += beam*(.3*exp(-abs(r-2.1)*1.65)*visible*smoothstep(.6,1.6,r) +
                 .145*exp(-abs(p.y-.19)*3.-abs(p.x)*.35)*smoothstep(.68,1.25,b));
  light += .065*boost*exp(-abs(p.y)*1.7-b*.2)*smoothstep(.87,1.3,b);
  float value = 1.-exp(-light);
  float grain = noise(gl_FragCoord.xy)-.5;
  value += grain * (.018 + .19*value*(1.-value));
  gl_FragColor = vec4(vec3(value),1.);
}
`;

export function accretion(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false });
  if (!gl) return;
  const program = gl.createProgram();
  if (!program) return;
  for (const [type, code] of [
    [gl.VERTEX_SHADER, "attribute vec2 point; void main(){gl_Position=vec4(point,0.,1.);}"],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return;
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  const vertices = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vertices);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
  const point = gl.getAttribLocation(program, "point");
  gl.enableVertexAttribArray(point);
  gl.vertexAttribPointer(point, 2, gl.FLOAT, false, 0, 0);
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const size = uniform("size"), clock = uniform("time"), angle = uniform("roll");
  const incline = uniform("tilt"), scale = uniform("zoom");
  const textures = ["noiseMap", "streamMap", "stars"].map((name, index) => {
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + index);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    if (name !== "stars") {
      const width = name === "streamMap" ? 16 : 256;
      const field = Uint8Array.from({ length: width*256 }, () => Math.random()*256);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, width, 256, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, field);
    } else {
      const map = document.createElement("canvas");
      map.width = map.height = 1024;
      const ctx = map.getContext("2d")!;
      ctx.fillStyle = "white";
      for (let i = 0; i < 5400; i++) {
        const x = Math.random()*1024, y = Math.random()*1024;
        const intensity = Math.random() ** 5;
        ctx.globalAlpha = .14 + intensity*.85;
        const radius = .38 + intensity*.64;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, 2*Math.PI);
        ctx.fill();
        if (intensity > .81) {
          ctx.globalAlpha = .07;
          ctx.fillRect(x-4, y, 8, 1);
          ctx.fillRect(x, y-4, 1, 8);
        }
      }
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, map);
    }
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.uniform1i(uniform(name), index);
    return texture;
  });
  return {
    draw(time: number, roll: number, tilt: number, zoom: number) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(size, canvas.width, canvas.height);
      gl.uniform1f(clock, time);
      gl.uniform1f(angle, roll);
      gl.uniform1f(incline, tilt);
      gl.uniform1f(scale, zoom);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      for (const texture of textures) gl.deleteTexture(texture);
      gl.deleteBuffer(vertices);
      gl.useProgram(null);
      gl.deleteProgram(program);
    },
  };
}
