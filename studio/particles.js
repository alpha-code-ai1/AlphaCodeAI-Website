import * as T from "three";

// One continuous field of points. Roll the billowing surface into an orbital
// shell and unwind it along the camera's path as the lens opens.
const vertexShader = `
attribute vec3 seed;
uniform vec2 pointer,center;
uniform float aspect,scale,time,orbit,spin,dive,day,mobile;
varying vec4 ink;
const float tau=6.2831853;
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
void main(){
 float u=position.x, v=position.y, s=v*2.-1., x=u*2.42-1.21;
 float n=seed.x, m=seed.y, j=seed.z;
 float mist=step(.5,position.z);
 float t=time*.52;
 float phase=x*5.1+.9*sin(2.1*s+t*.63)+t*.83;
 float depth=s*.64+.18*sin(phase+1.3*s);
 float lift=smoothstep(-.26,.86,x);
 float y=-.78+.56*lift+.27*smoothstep(.67,1.2,abs(x));
 y+=.12*sin(x*4.2+t*.7)+.115*sin(phase-s*1.42)+s*(.14+.15*lift);
 y+=(.085+.19*lift)*sin(phase+s*3.4)*cos(x*1.1+t*.4+s*1.18);
 y+=mist*(.16+.46*lift)*sin(n*tau)*m*m;
 y=mix(y,y*.59+.43,mobile);
 y+=day*.07;
 vec2 p=vec2(x,y)/(1.-depth*.083);
 p+=pointer*depth*vec2(.036,.067);
 vec2 dir=(p-pointer)*vec2(aspect,1.);
 float dist=length(dir);
 float brush=exp(-dist*dist*8.);
 p.y+=brush*(.145+.036*cos(19.*dist-t*4.));
 p.x+=dir.x*brush*.17;
 float star=step(.988,n);
 float phase2=t*.79+u*7.5+s*4.;
 float weave=pow(.5+.5*cos(v*85.+t*.6),8.);
 float luminosity=(.13+1.15*pow(j,4.))*(.6+.29*sin(phase2)+.83*weave);
 luminosity*=mix(1.,.44,mist);
 // Each row traces a different latitude in the moving halo.
 float theta=tau*u+spin+t*.38;
 float lat=s*1.32+.18*sin(theta*3.+time);
 vec3 q=vec3(cos(theta)*cos(lat),sin(lat),sin(theta)*cos(lat));
 q*=.89+.09*sin(4.*theta+s*5.+time)+.17*mist*(m-.5);
 q.xy=rot(.52+spin*.33)*q.xy;
 q.yz=rot(.7+.35*cos(t)-spin*.34)*q.yz;
 float lens=1./(1.-q.z*.25);
 vec2 halo=center+q.xy*vec2(1./aspect,1.)*min(aspect,.97)*lens;
 vec2 pos=mix(p,halo,orbit);
 float fly=sin(orbit*3.14159);
 pos+=vec2(n-.5,j-.5)*(.64+.38*mist)*fly;
 pos=center+(pos-center)*(1.+dive*(2.5+4.*m));
 float legible=mix(smoothstep(.0,.35,p.x)+.83*smoothstep(.45,.82,-p.y),smoothstep(.01,.22,p.y),mobile);
 float intensity=mix(.15+.85*clamp(legible,0.,1.),.64+q.z*.29,orbit);
 // Keep the scroll cue, mobile copy, and the area beside the halo clear.
 float edge=1.-smoothstep(-.6,-.29,pos.x);
 float cue=edge*(1.-smoothstep(-.9,-.73,pos.y));
 float side=mix(1.,1.-smoothstep(.39,.57,abs(pos.x-center.x)),smoothstep(.24,.46,abs(center.x)));
 intensity*=mix(1.-.89*cue,side,orbit);
 intensity*=1.-mobile*.93*(1.-smoothstep(-.01,.13,pos.y))*(1.-orbit);
 float pulse=.75+.25*sin(3.*time+u*31.+m*15.);
 float b=(luminosity+star*.62)*pulse*intensity*(1.-dive);
 vec3 blue=mix(vec3(.115,.24,1.),vec3(.035,.85,1.),.54+.46*cos(phase+3.*s));
 blue=mix(blue,vec3(.28,1.,.82),.72*weave);
 blue=mix(blue,vec3(.74,.97,1.),star*.68);
 vec3 daylight=mix(vec3(.065,.28,.99),vec3(.02,.68,.82),.47+.47*sin(phase+2.*s));
 ink=vec4(mix(blue,daylight,day),b*mix(1.48,1.34,day));
 float radius=(1.34+1.73*j+.47*depth+star*(2.+4.*j))*mix(1.,.75,mobile);
 gl_PointSize=clamp(radius*scale*(1.+.7*dive),1.,17.);
 gl_Position=vec4(pos,.99998,1.);
}`;
const fragmentShader = `
varying vec4 ink;
void main(){
 vec2 uv=gl_PointCoord*2.-1.;
 float r=dot(uv,uv);
 if(r>1.)discard;
 float a=(exp(-r*6.)+.17*exp(-r*2.))*ink.a;
 gl_FragColor=vec4(ink.rgb,min(1.,a));
}`;
export function particles(scene, day = false) {
  const values = {
    pointer: { value: new T.Vector2(0, 0) },
    center: { value: new T.Vector2() },
    day: { value: +day },
  };
  for (const k of [
    "aspect",
    "scale",
    "time",
    "orbit",
    "spin",
    "dive",
    "mobile",
  ])
    values[k] = { value: 0 };
  let seed = 1245;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const dims = innerWidth < 740 ? [342, 102] : [636, 130];
  const points = [],
    random = [];
  for (let i = 0; i < dims[0] * dims[1]; i++) {
    const mist = i >= dims[0] * dims[1] * 0.73;
    points.push(
      mist ? rand() : ((i % dims[0]) + 0.19 * rand()) / dims[0],
      mist
        ? rand()
        : (Math.floor(i / dims[0]) + 0.1 * rand()) / (dims[1] * 0.73),
      +mist,
    );
    random.push(rand(), rand(), rand());
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(points, 3));
  geo.setAttribute("seed", new T.Float32BufferAttribute(random, 3));
  const mat = new T.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: values,
    transparent: true,
    depthWrite: false,
    blending: day ? T.NormalBlending : T.AdditiveBlending,
  });
  const layer = new T.Points(geo, mat),
    target = new T.Vector2();
  layer.frustumCulled = false;
  layer.renderOrder = -5;
  scene.add(layer);
  return (time, w, h, ratio, phone, px, py, cx, cy, orbit, spin, dive) => {
    layer.visible = dive < 0.99;
    if (!layer.visible) return;
    values.pointer.value.lerp(target.set(px * 2, -py * 2), 0.1);
    values.center.value.set(cx * 2 - 1, 1 - 2 * cy);
    values.aspect.value = w / h;
    values.scale.value = ratio * Math.max(0.94, Math.min(1.6, w / 1360));
    values.mobile.value = +phone;
    values.time.value = time;
    values.orbit.value = orbit;
    values.spin.value = spin;
    values.dive.value = dive;
  };
}
export function lightWaves(canvas, day=true) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: false,
  });
  const scene = new T.Scene(),
    camera = new T.Camera();
  const update = particles(scene, day);
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const small = matchMedia("(max-width:760px),(max-aspect-ratio:4/5)");
  let w = 0,
    h = 0,
    visible = false,
    x = 0,
    y = 0,
    dirty = true;
  function resize() {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(1.6, devicePixelRatio, 2140 / w));
    renderer.setSize(w, h, false);
    dirty = true;
  }
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    dirty = true;
  }).observe(canvas);
  addEventListener("pointermove", (e) => {
    x = e.clientX / innerWidth - 0.5;
    y = e.clientY / innerHeight - 0.5;
  });
  calm.addEventListener("change", () => (dirty = true));
  function render(now) {
    requestAnimationFrame(render);
    if (!visible || !w || document.hidden || (calm.matches && !dirty)) return;
    const p = calm.matches ? 0 : Math.min(scrollY/h,1);
    const side=window.motion.point||0
    update(
      calm.matches ? 1.8 : now * 0.001,
      w,
      h,
      renderer.getPixelRatio(),
      small.matches,
      calm.matches ? 0 : x,
      calm.matches ? 0 : y,
      day?.73:.73-side*.46,
      0.47,
      p * 0.92,
      p * 5+window.motion.spin+window.motion.turn*.7,
      0,
    );
    renderer.render(scene, camera);
    dirty = false;
  }
  resize();
  requestAnimationFrame(render);
}

// A small independent renderer keeps the wave moving without a GPU context.
export function canvasWave(day) {
  const parent = document.querySelector(day ? ".hero" : ".field");
  const canvas = document.createElement("canvas");
  canvas.className = "canvasWave" + (day ? " day" : "");
  canvas.setAttribute("aria-hidden", "true");
  parent.append(canvas);
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const calm = matchMedia("(prefers-reduced-motion:reduce)");
  const small = matchMedia("(max-width:760px),(max-aspect-ratio:4/5)");
  const dots = Array.from({ length: 6400 }, (_, i) => [
    Math.random(),
    Math.random() * 2 - 1,
    Math.random() ** 4,
    i % 3,
  ]);
  let shown = false,
    last = -1000,
    dirty = true,
    x = 0.5,
    y = 0.5;
  new IntersectionObserver(([e]) => {
    shown = e.isIntersecting;
    dirty = true;
  }).observe(canvas);
  new ResizeObserver(() => (dirty = true)).observe(canvas);
  addEventListener("pointermove", (e) => {
    x = e.clientX / innerWidth;
    y = e.clientY / innerHeight;
  });
  calm.addEventListener("change", () => (dirty = true));
  function paint(now) {
    requestAnimationFrame(paint);
    if (
      !shown ||
      document.hidden ||
      (!dirty && (calm.matches || now - last < 42))
    )
      return;
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    last = now;
    dirty = false;
    const scale = Math.min(devicePixelRatio, 1.4);
    if (
      canvas.width !== Math.round(w * scale) ||
      canvas.height !== Math.round(h * scale)
    ) {
      canvas.width = Math.round(w * scale);
      canvas.height = Math.round(h * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
    }
    ctx.clearRect(0, 0, w, h);
    const t = calm.matches ? 1 : now * 0.00054;
    ctx.globalCompositeOperation = day ? "source-over" : "lighter";
    const shades = day
      ? ["#235dfc", "#118ae2", "#326bfc"]
      : ["#1955ff", "#3affea", "#37aaff"];
    for (const [u, s, n, k] of dots) {
      const v =
        (small.matches ? 0.37 : 0.864) -
        0.24 * u +
        0.078 * Math.sin(u * 8 + t + s) +
        0.05 * Math.cos(t * 0.68 - u * 11 + s * 2.8) +
        0.136 * s * (0.66 + 0.31 * Math.cos(u * 13 + t));
      const brush = calm.matches
        ? 0
        : 0.08 * Math.exp(-((u - x) ** 2 + (v - y) ** 2) * 28);
      const r = (0.77 + n * 1.65) * (small.matches ? 0.64 : 1);
      ctx.fillStyle = shades[k];
      ctx.globalAlpha =
        (0.14 + n * 0.63) * (u < 0.46 && !small.matches && v < 0.78 ? 0.24 : 1);
      ctx.fillRect(w * u, h * (v - brush), r, r);
    }
  }
  requestAnimationFrame(paint);
}
