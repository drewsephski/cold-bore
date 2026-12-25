import * as T from "three";
export const magnifications = [4, 8, 12];
export const reticles = ["MRAD", "Duplex", "Chevron"];
export const magnifiedFov = (angle, factor) =>
  (Math.atan(Math.tan((angle * Math.PI) / 360) / factor) * 360) / Math.PI;
// The inner and outer cameras share position and orientation, including the
// exact center ray used for firing. Keep distortion in the outer lens edge only.
export class Lens {
  constructor() {
    this.outer = new T.PerspectiveCamera();
    this.project = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.output = new T.Scene();
    this.texture = new T.WebGLRenderTarget(1, 1, { depthBuffer: true });
    const shader = new T.ShaderMaterial({
      uniforms: {
        feed: { value: this.texture.texture },
        size: { value: new T.Vector2() },
      },
      depthTest: false,
      depthWrite: false,
      vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
      fragmentShader: `uniform sampler2D feed;uniform vec2 size;varying vec2 v;
 void main(){
 vec2 d=(v-.5)*size;
 float r=length(d);if(r>1.)discard;
 vec2 q=v+(v-.5)*.008*smoothstep(.86,1.,r);
 vec3 f=texture2D(feed,q).rgb;
 gl_FragColor=vec4(f,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`,
    });
    this.output.add(new T.Mesh(new T.PlaneGeometry(2, 2), shader));
    this.size = shader.uniforms.size.value;
  }
  draw(renderer, world, cam, fov) {
    const { width: w, height: h } = renderer.domElement;
    const factor = Math.min(1, 1536 / w);
    this.texture.setSize(Math.ceil(w * factor), Math.ceil(h * factor));
    this.outer.copy(cam);
    this.outer.fov = fov;
    this.outer.updateProjectionMatrix();
    renderer.render(world, this.outer);
    renderer.setRenderTarget(this.texture);
    renderer.clear();
    renderer.render(world, cam);
    renderer.setRenderTarget(null);
    this.size.set(w, h).multiplyScalar(2 / (Math.min(w, h) * 0.914));
    renderer.render(this.output, this.project);
  }
}
export function rim(ctx, r) {
  const tau = Math.PI * 2;
  const outer = ctx.createLinearGradient(-r, -r, 0.55 * r, r);
  for (const [a, c] of [
    [0, "#252b2b"],
    [0.28, "#738183"],
    [0.36, "#333b3d"],
    [0.53, "#0e1214"],
    [0.91, "#393e40"],
    [1, "#121517"],
  ])
    outer.addColorStop(a, c);
  function ring(d, width, color) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.arc(0, 0, r * d, 0, tau);
    ctx.stroke();
  }
  ring(1.054, r * 0.109, "#0c0f11");
  ring(1.061, r * 0.065, outer);
  ring(1.087, 1, "#c0d1ce88");
  ring(1.022, 2, "#78848588");
  ring(1.011, 3, "#101617");
  ctx.save();
  ctx.strokeStyle = "#090e13c9";
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  for (let i = 0; i < 180; i++) {
    let a = (i * tau) / 180;
    ctx.moveTo(r * 1.066 * Math.cos(a), r * 1.066 * Math.sin(a));
    ctx.lineTo(r * 1.084 * Math.cos(a), r * 1.084 * Math.sin(a));
  }
  ctx.stroke();
  ctx.restore();
}
export class Pacing {
  constructor(quality) {
    this.max = [1140, 1728, 2200, 2560][quality] || 1728;
    this.cap = this.max;
    this.mean = 16.7;
    this.cool = 10;
    this.good = 0;
    this.bad = 0;
  }
  frame(dt, width) {
    if (dt <= 0 || dt > 3) return false;
    this.mean += (dt * 1000 - this.mean) * 0.085;
    if (this.cool-- > 0) return false;
    this.bad = this.mean > 22 ? this.bad + 1 : 0;
    this.good = this.mean < 17.8 ? this.good + 1 : 0;
    const prev = this.cap;
    if (this.bad >= (this.mean > 60 ? 5 : 12))
      this.cap = Math.max(760, Math.floor(Math.min(this.cap, width) * 0.83));
    else if (this.good >= 175)
      this.cap = Math.min(this.max, Math.ceil(this.cap * 1.08));
    if (prev === this.cap) return false;
    this.bad = this.good = 0;
    this.cool = 60;
    return true;
  }
}
// Compact HDR light probe with a warm key, snow bounce and cool skylight.
let sky;
export function probe() {
  if (sky) return sky;
  const data = new Uint16Array(128 * 64 * 4);
  for (let y = 0; y < 64; y++)
    for (let x = 0; x < 128; x++) {
      const v = (y - 32) / 32,
        u = x / 128;
      const key = 12 * Math.exp(-((u - 0.61) ** 2 + (v - 0.27) ** 2) * 196);
      const light = v > 0.07 ? 0.61 + 0.18 * v : v < -0.075 ? 0.26 : 0.041;
      const rgb = [
        light * 0.88 + key,
        light + 0.74 * key,
        light * 1.21 + 0.49 * key,
        1,
      ];
      data.set(
        rgb.map((c) => T.DataUtils.toHalfFloat(c)),
        (y * 128 + x) * 4,
      );
    }
  sky = new T.DataTexture(data, 128, 64, T.RGBAFormat, T.HalfFloatType);
  sky.mapping = T.EquirectangularReflectionMapping;
  sky.needsUpdate = true;
  return sky;
}
