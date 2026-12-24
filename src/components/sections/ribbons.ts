// The mesh carries the silhouette. Shade the fine pleats per pixel so they
// stay smooth when the projected distance between them becomes very small.
const vertex = `#version 300 es
precision highp float;
uniform vec2 cursor;
uniform float progress;
uniform float aspect;
uniform float page;
in vec2 uv;
out vec3 normal;
out vec3 pleat;
out vec3 pos;
out float edge;

vec3 surface(float t, float h, float twist) {
  float x = t + h*.147*sin(5.*t + .3 + page*.5);
  float side = 4.*(x-.5)*(x-.5);
  float base = .835 - .387*side + .049*sin(10.*t + 1.25 + page*1.5) - page*.003;
  base += .028 * sin(progress*4.5) * sin(8.*t + page*.8);
  float width = .085 + .145*side;
  float y = base + h*width*sin(twist) + .043*sin(8.*t + h*2.15 + page);
  float z = h*width*cos(twist) + .065*cos(7.*t + h*2.) - page*.6;
  return vec3(x*aspect,y,z);
}
void main() {
  edge = uv.y;
  float t = uv.x * 1.4 - .2;
  float h = 2. * uv.y - 1.;
  float twist = 7.7*t + 1.35 + page*.85 + cursor.x*.13 + progress*2.85;
  pos = surface(t,h,twist);
  const float d = .001;
  vec3 du = surface(t+d,h,twist+7.7*d) - surface(t-d,h,twist-7.7*d);
  vec3 dv = (surface(t,h+d,twist) - surface(t,h-d,twist))/d;
  normal = cross(du,dv);
  pleat = cross(du,vec3(0.,cos(twist),-sin(twist)));
  gl_Position = vec4(pos.x/aspect*2.-1.,1.-pos.y*2.,-pos.z*.45,1.);
}`;

const fragment = `#version 300 es
precision highp float;
in vec3 normal;
in vec3 pleat;
uniform float fold;
in vec3 pos;
in float edge;
out vec4 color;
uniform vec2 cursor;
uniform float progress;
uniform float aspect;
uniform float page;
float gaussian(float x) { return exp(-x*x); }
float grain(vec2 pixel) {
  return fract(52.982 * fract(dot(pixel,vec2(.06711056,.00583715))));
}
void main() {
  // Fade each harmonic before its period falls below two pixels.
  float cycles = edge * fold;
  float footprint = length(vec2(dFdx(cycles), dFdy(cycles)));
  float phase = cycles * 6.283185;
  float slope = cos(phase) * (1. - smoothstep(.16,.5,footprint));
  slope += .16 * cos(2.*phase) * (1. - smoothstep(.08,.25,footprint));
  vec3 n = normalize(normal + pleat * (.068 * slope));
  if(!gl_FrontFacing) n = -n;
  vec2 source = vec2(.5+cursor.x*.54, .13+cursor.y*.49)*vec2(aspect,1.);
  vec3 light = normalize(vec3(source-pos.xy,.65));
  vec3 eye = vec3(0.,0.,1.);
  vec3 r = reflect(-eye,n);
  float h = max(0.,dot(n,normalize(light+eye)));
  float b = clamp(.165+.73*dot(n,light)+.08*sin(pos.x*8.+page)+.21*pos.z+.205*page,0.,1.);
  vec3 ruby = vec3(.32,.004,.094);
  vec3 berry = vec3(.93,.018,.27);
  vec3 coral = vec3(1.,.32,.48);
  vec3 blush = vec3(1.,.836,.854);
  vec3 c = mix(ruby,berry,smoothstep(.02,.58,b));
  c = mix(c,coral,smoothstep(.5,.91,b));
  c = mix(c,blush,smoothstep(.71,1.,b));
  float gloss = .24*pow(h,12.) + .33*pow(h,110.);
  gloss += .12*gaussian((r.y+.34+r.x*.18)/.24);
  gloss += .25*pow(1.-abs(n.z),3.);
  float sweep = gaussian((pos.x/aspect - progress*1.65 + .22 + pos.z*.12)/.14);
  gloss += .48 * sweep * smoothstep(0.,.12,progress);
  c = mix(c,vec3(1.,.975,.96),gloss);
  c += .16*gaussian(min(edge,1.-edge)*220.);
  c = mix(c,vec3(1.,.94,.97),page*.21);
  c += .013*(grain(gl_FragCoord.xy)-.5);
  color = vec4(c,1.);
}`;

export function createRibbons(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", {
    alpha: false,
    antialias: true,
    powerPreference: "low-power",
  });
  if (!gl) return;
  const program = gl.createProgram();
  if (!program) return;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      gl.deleteProgram(program);
      return;
    }
    gl.shaderSource(shader, source);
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
  // One indexed strip per sheet. The restart index separates adjacent rows.
  const columns = 384,
    rows = 96;
  const uv = new Float32Array((columns + 1) * (rows + 1) * 2);
  const strip = new Uint16Array(rows * (2 * (columns + 1) + 1));
  let i = 0;
  for (let y = 0; y <= rows; y++) {
    for (let x = 0; x <= columns; x++) {
      const index = y * (columns + 1) + x;
      uv[2 * index] = x / columns;
      uv[2 * index + 1] = y / rows;
      if (y < rows) {
        strip[i++] = index;
        strip[i++] = index + columns + 1;
      }
    }
    if (y < rows) strip[i++] = 0xffff;
  }
  const vertices = gl.createBuffer(),
    indices = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vertices);
  gl.bufferData(gl.ARRAY_BUFFER, uv, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indices);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, strip, gl.STATIC_DRAW);
  const id = gl.getAttribLocation(program, "uv");
  gl.enableVertexAttribArray(id);
  gl.vertexAttribPointer(id, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.DEPTH_TEST);
  gl.clearColor(1, 1, 1, 1);
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const cursor = uniform("cursor"),
    progress = uniform("progress"),
    page = uniform("page");
  gl.uniform1f(uniform("fold"), 32);
  gl.uniform1f(uniform("aspect"), 1.6);
  return {
    draw(x: number, y: number, scroll = 0) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform2f(cursor, x, y);
      gl.uniform1f(progress, scroll);
      for (let layer = 0; layer < 3; layer++) {
        gl.uniform1f(page, layer);
        gl.drawElements(gl.TRIANGLE_STRIP, strip.length, gl.UNSIGNED_SHORT, 0);
      }
    },
    dispose() {
      gl.deleteBuffer(vertices);
      gl.deleteBuffer(indices);
      gl.deleteProgram(program);
    },
  };
}
