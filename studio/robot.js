import logoURL from "./site/assets/alpha.png";
import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

// All lighting is evaluated in camera space, including soft reflections of the studio.
const vert = `
varying vec3 n,p,local;
void main(){
  vec4 a=modelViewMatrix*vec4(position,1.);
  n=normalMatrix*normal; p=a.xyz; local=position;
  gl_Position=projectionMatrix*a;
}`;
const frag = `
varying vec3 n,p,local;
uniform vec3 paint,hc,bc;
uniform float gloss,blink,joy,night;
uniform vec2 look;
uniform int kind;
float box(vec2 q,vec2 b,float blur){
  vec2 d=abs(q)-b;
  return 1.-smoothstep(0.,blur,length(max(d,0.)) + min(max(d.x,d.y),0.));
}
float sp(vec3 a,vec3 b,float k){return pow(max(0.,dot(a,normalize(b))),k);}
void main(){
  vec3 N=normalize(n),V=normalize(-p),R=reflect(-V,N);
  float f=pow(1.-max(dot(N,V),0.),3.);
  float l=dot(N,normalize(vec3(-.68,.72,.57)));
  float sky=smoothstep(-.95,.75,N.y);
  float key=smoothstep(-.45,.86,l);
  vec3 dh=hc-p,db=bc-p;
  float occl=1.-.72*smoothstep(-.48,.89,dot(N,normalize(dh)))* (1.-smoothstep(1.06,1.94,length(dh*vec3(.78,1.,1.)))) ;
  occl*=1.-.63*smoothstep(-.36,.88,dot(N,normalize(db)))*(1.-smoothstep(.67,1.68,length(db)));
  float a=sp(R,vec3(-.7,.75,.05),25.);
  float b=sp(R,vec3(.8,.45,-.3),14.);
  float lights=box(R.xy+vec2(.72,-.49),vec2(.24,.07),.09)*smoothstep(-.3,.28,R.z);
  lights+=.6*box(R.xy-vec2(.84,.18),vec2(.025,.45),.09)*smoothstep(-.3,.28,R.z);
  float edge=sp(R,vec3(.1,.3,-1),5.);
  vec3 light=mix(vec3(.5,.59,.74),vec3(.85,.91,1.),sky)*(.85+key*.13);
  light+=vec3(.203,.128,.05)*key + vec3(.38,.22,.09)*sp(N,vec3(-.42,-.95,-.1),8.);
  vec3 color=paint*light*occl;
  color+=gloss*(vec3(1.,.98,.95)*(.48*a+.62*lights)+vec3(.54,.8,1.)*.62*b+.09*sp(R,vec3(0.,1.,.0),3.));
  color+=gloss*.34*edge;
  color=mix(color,vec3(.96,.98,1.),f*.74)*(.88+.12*occl);
  if(kind==1){
    float horizon=smoothstep(-.19,.05,R.y);
    color=mix(vec3(.86,.84,.85),vec3(.11,.15,.22),smoothstep(-.8,-.28,R.y));
    color=mix(color,vec3(.8,.9,1.),horizon);
    color*=.65+.32*sin(R.x*12.+R.z*4.);
    color+=a+b+lights+edge+.13;
    color*=occl*paint;
  }
  if(kind==2){
    vec2 q=local.xy;
    color=vec3(.012,.029,.066)+vec3(.1,.158,.26)*pow(abs(q.y+.22),2.);
    color+=vec3(.52,.74,1.)*(.21*a+.23*b+.26*lights+.15*edge+.18*f);
    color+=vec3(.45,.66,.92)*.095*smoothstep(.16,.18,R.y-R.x*.3)*smoothstep(-.45,1.,R.y);
    vec2 e=q-look;
    e.x=abs(e.x)-.406;
    e.y-=.044;
    float smile=abs(length(vec2(q.x,q.y+.12))-.169);
    if(abs(q.x)*.772>-(q.y+.12))smile=length(vec2(abs(q.x)-.134,q.y+.223));
    float eyes=length(vec2(e.x,max(0.,abs(e.y)-.073*blink)))-.099*blink-.018;
    float happy=length(vec2(e.x,e.y+.06))- .12;
    happy=min(max(abs(happy)-.034,-e.y-.047),length(vec2(abs(e.x)-.12,e.y+.046))-.034);
    float d=min(mix(eyes,happy,joy),smile-.023);
    float glow=exp(-max(d,0.)*14.);
    color+=vec3(.01,.56,1.)*(.75*glow+.135*exp(-max(d,0.)*5.));
    float grid=sin(q.x*370.)*sin(q.y*370.);
    color=mix(color,vec3(.51,1.,1.)+vec3(.16,.0,.0)*smoothstep(0.,.05,-d)+grid*.045,1.-smoothstep(-.008,.005,d));
  }
  if(kind==3)color=paint;
  if(kind!=3 && night>0.){

    vec3 rim=vec3(.25,.79,.94)*sp(N,vec3(.96,.18,-.17),3.)
            +vec3(.14,.38,.72)*sp(N,vec3(-.56,-.75,-.28),5.);
    vec3 dusk=color*vec3(.74,.87,.96)+rim*.76;
    // Brushed graphite panels, polished edges and cool diffuse studio reflections.
    if(kind==0 && paint.r>.91){
      dusk=color*vec3(.23,.32,.41)+vec3(.40,.51,.64)*(a+b+lights+.62*edge)
        +vec3(.07,.13,.21)*smoothstep(-.19,.05,R.y)+rim*.95;
    }
    if(kind==0 && paint.b>.9 && paint.r<.2)
      dusk=mix(vec3(.015,.046,.09),vec3(.10,.28,.44),key)+rim*.84+lights*.39;
    if(kind==0 && paint.g>.72 && paint.r<.2)
      dusk=color*vec3(.2,1.,1.08)+rim*.28;
    if(kind==2) dusk=mix(color,vec3(.46,1.,.92),.52*smoothstep(.32,.96,color.g))+rim*.28;
    color=mix(color,dusk,night);
  }
  gl_FragColor=vec4(color,1.);
}`;
const shared = {
  night: { value: 0 },
  hc: { value: new T.Vector3() },
  bc: { value: new T.Vector3() },
  blink: { value: 1 },
  joy: { value: 0 },
  look: { value: new T.Vector2() },
};
function material(rgb, g = 1, k = 0) {
  const paint = new T.Color(rgb).convertLinearToSRGB();
  return new T.ShaderMaterial({
    vertexShader: vert,
    fragmentShader: frag,
    uniforms: {
      ...shared,
      paint: { value: paint },
      gloss: { value: g },
      kind: { value: k },
    },
  });
}
const ivory = material(0xfffefa, 0.74),
  blue = material(0x1446fa, 0.88),
  aqua = material(0x02d2c3, 0.84),
  rubber = material(0x172238, 0.28),
  black = material(0x0b1221, 0.6),
  glass = material(0x000000, 1, 2),
  metal = material(0xffffff, 1, 1),
  darkMetal = material(0x64728c, 1, 1),
  led = material(0x88ffff, 1, 3);
function node(parent, x = 0, y = 0, z = 0, m = new T.Group()) {
  parent.add(m);
  m.position.set(x, y, z);
  return m;
}
function mesh(parent, mat, x, y, z, geo) {
  return node(parent, x, y, z, new T.Mesh(geo, mat));
}
const primitiveCache = new Map();
function round(parent, mat, x, y, z, w, h, d, r = 2, segments = 10) {
  const key = r + "-" + segments;
  if (!primitiveCache.has(key)) {
    let geo = new T.BoxGeometry(2, 2, 2, segments, segments, segments),
      v = geo.attributes.position,
      n = geo.attributes.normal;
    for (let i = 0; i < v.count; i++) {
      const a = v.getX(i),
        b = v.getY(i),
        c = v.getZ(i),
        pow = (t) => Math.abs(t) ** r,
        norm = (t) => Math.sign(t) * Math.abs(t) ** (r - 1),
        s = (pow(a) + pow(b) + pow(c)) ** (-1 / r);
      v.setXYZ(i, a * s, b * s, c * s);
      n.setXYZ(i, norm(a), norm(b), norm(c));
    }
    geo.clearGroups();
    primitiveCache.set(key, geo);
  }
  const m = mesh(parent, mat, x, y, z, primitiveCache.get(key));
  m.scale.set(w, h, d);
  return m;
}
function ring(parent, mat, x, y, z, r, t, axis = "z") {
  const m = mesh(parent, mat, x, y, z, new T.TorusGeometry(r, t, 10, 56));
  if (axis === "x") m.rotation.y = Math.PI / 2;
  if (axis === "y") m.rotation.x = Math.PI / 2;
  return m;
}
function disk(parent, mat, x, y, z, r, h, axis = "y") {
  let m = mesh(parent, mat, x, y, z, new T.CylinderGeometry(r, r, h, 48));
  if (axis === "x") m.rotation.z = Math.PI / 2;
  if (axis === "z") m.rotation.x = Math.PI / 2;
  return m;
}
function badge(parent) {
  // Wrap the original transparent logo onto the curved front of the shell.
  const map = new T.TextureLoader().load(logoURL, () =>
    window.dispatchEvent(new Event("badge-ready")),
  );
  map.colorSpace = T.SRGBColorSpace;
  map.repeat.set(0.46, 0.46);
  map.offset.set(0.27, 0.27);
  const geo = new T.PlaneGeometry(0.42, 0.42, 24, 24);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      y = pos.getY(i);
    const d =
      1 - Math.abs(x / 0.723) ** 2.54 - Math.abs((y - 0.045) / 0.635) ** 2.54;
    pos.setZ(i, 0.617 * Math.pow(d, 1 / 2.54) + 0.005);
  }
  return mesh(
    parent,
    new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }),
    0,
    0,
    0,
    geo,
  );
}
function limb(body, side) {
  const arm = node(body, 0.66 * side, 0.178, 0);
  round(arm, rubber, 0, 0, 0, 0.245, 0.245, 0.245);
  round(arm, blue, 0.15 * side, -0.026, 0, 0.238, 0.279, 0.28, 2.6);
  round(arm, metal, 0.285 * side, -0.015, 0, 0.09, 0.214, 0.206, 2.5);
  const lower = node(arm, 0.385 * side, 0, 0.01);
  round(lower, rubber, 0, 0, 0, 0.19, 0.18, 0.18);
  round(lower, ivory, 0.26 * side, 0, 0, 0.277, 0.223, 0.212, 2.8);
  disk(lower, aqua, 0.452 * side, 0, 0, 0.201, 0.056, "x");
  ring(lower, metal, 0.491 * side, 0, 0, 0.16, 0.021, "x");
  const palm = node(lower, 0.535 * side, 0, 0);
  round(palm, rubber, 0.05 * side, 0, 0, 0.128, 0.137, 0.139);
  round(palm, ivory, 0.2 * side, 0, 0, 0.177, 0.212, 0.146, 2.7);
  round(palm, rubber, 0.22 * side, 0, 0.107, 0.102, 0.144, 0.05);
  for (let j = -1; j <= 1; j++) {
    let f = node(palm, 0.328 * side, j * 0.137, 0);
    f.rotation.z = j * 0.22 * side;
    round(f, rubber, 0.055 * side, 0, 0, 0.125, 0.074, 0.078, 2.6);
    round(f, ivory, 0.165 * side, 0, 0.023, 0.117, 0.074, 0.084, 2.5);
  }
  let thumb = node(palm, 0.156 * side, 0.16, 0.079);
  thumb.rotation.z = side * 1.04;
  round(thumb, rubber, 0.05 * side, 0, 0, 0.11, 0.085, 0.08);
  round(thumb, ivory, 0.13 * side, 0, 0.028, 0.12, 0.085, 0.078, 2.5);
  return { arm, lower, palm };
}
function leg(body, s) {
  let joint = node(body, s * 0.32, -0.54, 0);
  round(joint, rubber, 0, -0.055, 0, 0.235, 0.24, 0.23);
  round(joint, ivory, 0, -0.246, 0, 0.255, 0.238, 0.249, 2.55);
  disk(joint, darkMetal, 0, -0.402, 0, 0.217, 0.112);
  const foot = node(joint, 0, -0.469, 0);
  round(foot, rubber, 0, 0, 0, 0.232, 0.176, 0.201);
  round(foot, blue, 0, -0.194, 0.041, 0.286, 0.238, 0.321, 2.65);
  round(foot, ivory, 0, -0.259, 0.09, 0.294, 0.228, 0.362, 2.75);
  round(foot, aqua, 0, -0.405, 0.09, 0.272, 0.118, 0.34, 3.1);
  round(foot, rubber, 0, -0.47, 0.09, 0.233, 0.076, 0.296, 3);
  for (let j = -1; j <= 1; j++)
    round(
      foot,
      darkMetal,
      0,
      -0.545,
      0.09 + j * 0.103,
      0.135,
      0.009,
      0.023,
      2.8,
      5,
    );
  return { joint, foot };
}
// Combine fixed parts within each joint to limit draw calls.
function batch(root) {
  root.updateMatrixWorld();
  root.traverse((g) => {
    if (!g.isGroup) return;
    let groups = new Map();
    for (const m of g.children)
      if (m.isMesh && m.material !== glass) {
        let arr = groups.get(m.material) || [];
        arr.push(m);
        groups.set(m.material, arr);
      }
    for (const [mat, ms] of groups)
      if (ms.length > 1) {
        const geo = mergeGeometries(
          ms.map((m) => {
            let b = m.geometry.clone().applyMatrix4(m.matrix);
            return b;
          }),
        );
        if (geo) {
          g.remove(...ms);
          mesh(g, mat, 0, 0, 0, geo);
        }
      }
  });
}
function model(root) {
  let head = node(root, 0, 0.763, 0),
    body = node(root, 0, -0.721, 0);
  // Helmet shell and gasket
  round(head, ivory, 0, 0, -0.05, 1.347, 0.985, 1.026, 2.55, 34);
  round(head, darkMetal, 0, 0, -0.2, 1.35, 0.991, 0.763, 2.6, 26);
  round(head, ivory, 0, 0, -0.277, 1.345, 0.984, 0.805, 2.65, 30);
  round(head, blue, 0, 0.594, -0.12, 1.066, 0.431, 0.866, 2.36, 26);
  round(head, metal, 0, -0.043, 0.43, 1.224, 0.822, 0.691, 2.79, 36);
  round(head, black, 0, -0.043, 0.48, 1.206, 0.807, 0.676, 2.81, 36);
  round(head, glass, 0, -0.046, 0.524, 1.188, 0.789, 0.68, 2.87, 42);
  const antenna = node(head, 0.738, 0.676, -0.15);
  antenna.rotation.z = -0.36;
  round(antenna, rubber, 0, 0.124, 0, 0.126, 0.15, 0.12);
  disk(antenna, metal, 0, 0.337, 0, 0.047, 0.301);
  disk(antenna, blue, 0, 0.243, 0, 0.077, 0.073);
  round(antenna, aqua, 0, 0.554, 0, 0.139, 0.14, 0.139, 2, 15);
  for (let s of [-1, 1]) {
    let ear = node(head, 1.299 * s, -0.048, -0.044);
    round(ear, rubber, 0, 0, 0, 0.168, 0.429, 0.429, 2.8);
    disk(ear, metal, s * 0.082, 0, 0, 0.398, 0.095, "x");
    round(ear, blue, 0.143 * s, 0, 0, 0.155, 0.384, 0.384, 2.25, 16);
    ring(ear, aqua, s * 0.251, 0, 0, 0.277, 0.039, "x");
    round(ear, ivory, 0.286 * s, 0, 0, 0.075, 0.251, 0.251, 2.2);
    disk(ear, darkMetal, s * 0.357, 0, 0, 0.097, 0.024, "x");
    disk(ear, led, s * 0.37, 0, 0, 0.061, 0.017, "x");
  }
  disk(body, black, 0, 0.675, 0, 0.392, 0.343);
  ring(body, metal, 0, 0.753, 0, 0.391, 0.039, "y");
  ring(body, aqua, 0, 0.656, 0, 0.412, 0.049, "y");
  round(body, blue, 0, -0.228, 0, 0.665, 0.524, 0.577, 2.4, 20);
  round(body, darkMetal, 0, -0.12, 0, 0.692, 0.532, 0.586, 2.55, 20);
  round(body, ivory, 0, 0.045, 0, 0.723, 0.635, 0.617, 2.54, 26);
  badge(body);
  for (let i = -1; i <= 1; i++)
    round(
      body,
      i === -1 ? aqua : rubber,
      i * 0.08,
      -0.304,
      0.563,
      0.023,
      0.023,
      0.026,
      2,
      6,
    );
  let left = limb(body, -1),
    right = limb(body, 1),
    legL = leg(body, -1),
    legR = leg(body, 1);
  batch(root);
  return { head, body, left, right, legL, legR, antenna };
}

function satellites(scene) {
  const code = node(scene),
    star = node(scene),
    orb = node(scene);
  function glyph(parent, mat, pts) {
    const shape = new T.Shape(pts.map(([x, y]) => new T.Vector2(x, y)));
    const geo = new T.ExtrudeGeometry(shape, {
      depth: 0.065,
      bevelThickness: 0.016,
      bevelSize: 0.016,
      bevelSegments: 5,
    });
    return mesh(parent, mat, 0, 0, 0, geo);
  }
  for (let side of [-1, 1]) {
    const bracket = [
      [0.117, 0.115],
      [0.16, 0.151],
      [0.303, 0.023],
      [0.303, -0.023],
      [0.16, -0.151],
      [0.117, -0.115],
      [0.232, 0],
    ];
    glyph(
      code,
      blue,
      bracket.map(([x, y]) => [x * side, y]),
    );
  }
  glyph(code, blue, [
    [0.025, 0.19],
    [0.085, 0.19],
    [-0.025, -0.19],
    [-0.085, -0.19],
  ]);
  const diamond = new T.Shape();
  diamond.moveTo(0, 0.244);
  diamond.bezierCurveTo(0.055, 0.055, 0.055, 0.055, 0.212, 0);
  diamond.bezierCurveTo(0.055, -0.055, 0.055, -0.055, 0, -0.244);
  diamond.bezierCurveTo(-0.055, -0.055, -0.055, -0.055, -0.212, 0);
  diamond.bezierCurveTo(-0.055, 0.055, -0.055, 0.055, 0, 0.244);
  mesh(
    star,
    aqua,
    0,
    0,
    0,
    new T.ExtrudeGeometry(diamond, {
      depth: 0.046,
      bevelThickness: 0.036,
      bevelSize: 0.02,
      bevelSegments: 5,
    }),
  );
  const spheres = [blue, aqua, metal].map((mat, i) => {
    const size = [0.095, 0.068, 0.047][i];
    return round(orb, mat, 0, 0, 0, size, size, size, 2, 12);
  });
  return function (t, turn, pitch, spin, point, x, y) {
    code.visible= !shared.night.value
    const angle = turn * 0.43 + pitch * 0.43 + spin;
    code.rotation.set(
      0.13 + 0.22 * Math.sin(t),
      0.38 * Math.cos(t * 0.84) + angle,
      0.28 + 0.13 * Math.sin(t * 0.8),
    );
    code.position.set(
      -1.94 + x * 0.07,
      0.92 + Math.sin(t * 1.6) * 0.12 + y * 0.04,
      -0.18,
    );
    star.position.set(
      1.83 + x * 0.1,
      -1.15 + Math.cos(t * 1.6) * 0.1 + y * 0.08,
      0,
    );
    star.rotation.set(
      0.2 * Math.sin(t),
      0.24 + angle,
      -0.27 + 0.2 * Math.cos(t * 0.8),
    );
    code.scale.setScalar(1 - point * 0.3);
    star.scale.setScalar(1 - point * 0.36);
    spheres.forEach((s, i) => {
      const a = [0.08, 3.28, 1.8][i] + Math.sin(t * 0.37) * 0.255 + angle * 2;
      const u = Math.cos(a) * 2.88,
        v = Math.sin(a) * 1.08;
      s.position.set(
        0.875 * u - 0.485 * v,
        -0.21 + 0.485 * u + 0.875 * v,
        -0.4,
      );
    });
  };
}

export function createRobot(canvas) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(24, 1, 0.1, 60);
  camera.position.z = 13.5;
  camera.updateMatrixWorld();
  const orbit = satellites(scene),
    root = node(scene),
    { head, body, left, right, legL, legR, antenna } = model(root);
  function resize(size) {
    renderer.setPixelRatio(Math.min(devicePixelRatio * 1.25, 2, 1550 / size));
    renderer.setSize(size, size, false);
  }
  const defaults = {
    x: 0,
    y: 0,
    turn: 0,
    pitch: 0,
    roll: 0,
    fly: 0,
    point: 0,
    spin: 0,
    cheer: 0,
  };
  function draw(t, state = {}) {
    let { x, y, turn, pitch, roll, fly, point, spin, cheer } = {
      ...defaults,
      ...state,
    };
    shared.night.value =
      document.documentElement.dataset.theme === "dark" ? 1 : 0;
    const night=shared.night.value
    antenna.visible=!night
    let bob = Math.sin(t * 1.84),
      wave = Math.sin(t * 5.8),
      greet = Math.pow(0.5 + 0.5 * Math.cos(t * 1.3), 3);
    root.rotation.set(
      pitch,
      turn + spin,
      roll - 0.09 + 0.038 * Math.sin(t * 1.41),
      "YXZ",
    );
    root.position.y = 0.03 + (night?.05:.087)*bob;
    head.rotation.set(
      0.03 + y * 0.145 + 0.045 * Math.sin(t * 1.83 + 0.8) - fly * 0.23,
      -0.244 + x * 0.21 + 0.049 * Math.sin(t * 1.34) + point * 0.56,
      (night?.105:.247) + 0.042 * Math.cos(t * 1.63) - 0.27 * point,
    );
    body.rotation.set(
      0.001 + 0.065 * bob + fly * 0.85,
      -0.33 + 0.04 * Math.sin(t * 1.7) + point * 0.58,
      -0.05,
    );
    antenna.rotation.z = -0.36 + 0.06 * Math.sin(3.8 * t);
    right.arm.rotation.set(
      0,
      -0.18,
      0.035 + 0.06 * bob - fly * 1.52 - 0.72 * point,
    );
    right.lower.rotation.set(0, -0.21, 0.686 - fly * 0.56 - 0.24 * point);
    right.palm.rotation.set(
      -0.16,
      0.12,
      0.37 + (night?.52:1)*wave * (0.065 + 0.235 * greet + 0.185 * cheer) - point * 0.18,
    );
    left.arm.rotation.set(
      0,
      0.26,
      0.72 + 0.143 * bob - fly * 0.35 - cheer * 0.7,
    );
    left.lower.rotation.set(0, 0.41, -0.39 - 0.15 * bob - cheer * 0.67);
    left.palm.rotation.set(-0.53, 0.14, 0.08 + 0.145 * Math.cos(t * 1.83));
    legL.joint.rotation.set(-0.49 - 0.19 * bob + fly, 0.08, -0.29);
    legR.joint.rotation.set(0.4 + 0.215 * bob + fly * 0.56, 0.05, 0.28);
    legL.foot.rotation.x = 0.62 + 0.2 * bob;
    legR.foot.rotation.x = 0.6 - 0.19 * bob;
    let blinkTime = (t + 1.53) % 4.31;
    shared.blink.value = 1 - 0.96 * Math.exp(-(((blinkTime - 2.81) * 14) ** 2));
    shared.joy.value = cheer;
    shared.look.value.set(x * 0.063, -y * 0.046);
    root.updateMatrixWorld();
    head
      .getWorldPosition(shared.hc.value)
      .applyMatrix4(camera.matrixWorldInverse);
    body
      .getWorldPosition(shared.bc.value)
      .applyMatrix4(camera.matrixWorldInverse);
    orbit(t, turn, pitch, spin, point, x, y);
    renderer.render(scene, camera);
  }
  return { draw, resize };
}
