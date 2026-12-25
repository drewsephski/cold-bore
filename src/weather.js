import * as T from "three";
let stone, skyline;
export function landscape(scene, sky, map, wings, rng, box, lamp, sun) {
  const alpine = map === 1,
    night = map === 2;
  const hemi = scene.children.find((x) => x.isHemisphereLight);
  if (night) {
    scene.fog.color.set(0x344665);
    scene.fog.density = 0.0039;
    hemi.color.set(0xb1deff);
    hemi.groundColor.set(0x735476);
    hemi.intensity = 1.1;
    sun.color.set(0x81aaff);
    sun.intensity = 1.22;
  } else if (alpine) {
    scene.fog.color.set(0xa4bacd);
    sun.color.set(0xffcc96);
    sun.intensity = 2.6;
  }
  // Cylindrical distant sky, with buildings, weather, trees and cover in world space.
  skyline ??= new T.TextureLoader().load("ridge.webp");
  skyline.colorSpace = T.SRGBColorSpace;
  skyline.wrapS = T.MirroredRepeatWrapping;
  const u = sky.material.uniforms;
  u.horizon = { value: skyline };
  u.variant = { value: map };
  sky.material.fragmentShader = `uniform sampler2D horizon;uniform float variant;uniform float clock;varying vec3 dir;
 void main(){
  vec3 ray=normalize(dir);
  float az=atan(ray.x,-ray.z)/3.14159265;
  float y=asin(clamp(ray.y,-1.,1.));
  float uvY=(variant==1.?0.244:0.38)+y*.75;
  vec3 c=texture2D(horizon,vec2(az+.4,clamp(uvY,.001,.999))).rgb;
  c=mix(c,vec3(.11,.19,.32),smoothstep(.76,1.,uvY));
  if(variant==0.) c=mix(c,vec3(.55,.65,.72),.27);
  if(variant==2.) c=c*vec3(.06,.09,.22)+vec3(.008,.014,.035);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
 }`;
  stone ??= new T.TextureLoader().load("concrete.webp");
  stone.wrapS = stone.wrapT = T.RepeatWrapping;
  stone.anisotropy = 8;
  stone.colorSpace = T.SRGBColorSpace;
  stone.repeat.set(10, 5);
  const slab = new T.MeshStandardMaterial({
    map: stone,
    color: night ? 0x7a8591 : alpine ? 0xe4dfd2 : 0xe9f4ff,
    bumpMap: stone,
    bumpScale: 0.026,
    roughnessMap: stone,
    roughness: night ? 0.24 : 1,
    metalness: night ? 0.34 : 0.04,
  });
  for (const axis of wings ? [0, 1] : [0])
    for (const s of [-1, 1]) {
      const group = new T.Group();
      const ground = new T.Mesh(new T.PlaneGeometry(51.65, 26.8), slab);
      ground.rotation.x = -Math.PI / 2;
      ground.position.set(0, 0.012, 77.5 * s);
      ground.receiveShadow = true;
      group.add(ground);
      group.rotation.y = (axis * Math.PI) / 2;
      scene.add(group);
      if (axis) box(s * 77.5, -32, 0, 28, 64, 52, 0x3d505c);
      if (night) {
        for (const k of [-1, 1]) {
          const glow = new T.PointLight(
            k > 0 ? 0xff692b : 0x51e6ff,
            60,
            16,
            1.7,
          );
          glow.position.set(k * 14, 2.3, s * 86);
          group.add(glow);
        }
      }
    }
  if (alpine) {
    // A deep ravine and irregular conifer stands, kept clear of firing lanes.
    const rows = [];
    for (let j = 0; j < 850; j++) {
      const angle = rng() * Math.PI * 2,
        r = 115 + rng() * 180;
      const x = Math.cos(angle) * r,
        z = Math.sin(angle) * r;
      const height = 6 + 14 * rng(),
        base = -22 + Math.sin(angle * 9) * 9 + rng() * 17;
      for (let k = 0; k < 6; k++)
        rows.push([
          x,
          base + height * (0.23 + k * 0.12),
          z,
          height * (0.225 - k * 0.027),
          height * 0.45,
          rng() * 0.28 + k * 0.06,
        ]);
    }
    const trees = new T.InstancedMesh(
      new T.ConeGeometry(1, 1, 9),
      new T.MeshLambertMaterial(),
      rows.length,
    );
    rows.forEach(([x, y, z, w, h, c], j) => {
      trees.setMatrixAt(
        j,
        new T.Matrix4().makeScale(w, h, w).setPosition(x, y, z),
      );
      trees.setColorAt(j, new T.Color(0x102428).lerp(new T.Color(0x6d8585), c));
    });
    scene.add(trees);
    for (const sign of [-1, 1])
      for (let j = 0; j < 24; j++) {
        const x = sign * (32 + j * 4),
          z = Math.cos(j) * 16;
        if (wings && Math.abs(x) > 55) continue;
        box(x, -24, z, 6, 38 + rng() * 9, 6, 0x4f595b);
      }
  } else {
    for (let j = 0; j < 190; j++) {
      const x = rng() * 400 - 200,
        z = rng() * 400 - 200;
      if (Math.hypot(x, z) < 120) continue;
      const top = 42 * rng();
      box(x, top / 2 - 16, z, 11, top + 32, 13, night ? 0x232c40 : 0x3d5360);
      for (let k = 0; k < 12; k++) {
        const y = top - 3.4 * k - 2;
        if (rng() < 0.55)
          lamp(x, y, z, 11.04, 0.35, 13.04, rng() < 0.5 ? 0xe49d5c : 0x6dabc4);
        box(x, y - 0.7, z, 11.1, 0.14, 13.1, 0x202c3c);
      }
    }
  }
  if (night) {
    const drops = [];
    for (let i = 0; i < 1300; i++) {
      const a = rng() * 58 - 29,
        b = rng() * 24,
        c = rng() * 55 - 28;
      drops.push(a, b, c, a - 0.05, b - 0.46, c);
    }
    const rain = new T.LineSegments(
      new T.BufferGeometry().setAttribute(
        "position",
        new T.Float32BufferAttribute(drops, 3),
      ),
      new T.LineBasicMaterial({
        transparent: true,
        opacity: 0.18,
        depthWrite: false,
        color: 0xcdeeff,
      }),
    );
    scene.add(rain);
    scene.userData.rain = rain;
  }
}
