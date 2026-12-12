
import { lightWaves, canvasWave } from "./particles";
import { createRobot } from "./robot";
const flight = document.querySelector(".flight"),
  canvas = flight.querySelector("canvas");
const isDark = () => document.documentElement.dataset.theme === "dark";
function runRobot() {
  const robot = createRobot(canvas);
  const resize = () => {
    if (flight.offsetWidth) robot.resize(flight.offsetWidth);
  };
  resize();
  let t = 0.28,
    last = performance.now(),
    mx = 0,
    my = 0;
  const state = window.motion;
  function render(now) {
    let dt = Math.min(0.055, (now - last) / 1000);
    last = now;
    if (!state.pause && !document.hidden && flight.style.opacity!=="0") {
      t += dt;
      state.x += (mx - state.x) * dt * 5;
      state.y += (my - state.y) * dt * 5;
      robot.draw(t, state);
    }
    requestAnimationFrame(render);
  }
  robot.draw(0.3, state);
  for (const event of ["badge-ready", "theme-change"])
    window.addEventListener(event, () => robot.draw(t, state));
  flight.classList.add("live");
  canvas.addEventListener("webglcontextlost", () =>
    flight.classList.remove("live"),
  );
  canvas.addEventListener("webglcontextrestored", () =>
    flight.classList.add("live"),
  );
  window.addEventListener("pointermove", (e) => {
    mx = (e.clientX / innerWidth) * 2 - 1;
    my = (e.clientY / innerHeight) * 2 - 1;
  });
  window.addEventListener("theme-change", () => {
    {
      resize();
      robot.draw(t, state);
    }
  });
  window.addEventListener("resize", () => {
    resize();
    robot.draw(t, state);
  });
  requestAnimationFrame(render);
}
try{runRobot()}catch(err){console.warn("Using mascot poster",err.message)}
for(const day of [true,false]){
 try{lightWaves(document.querySelector(day?".dayParticles":".field canvas"),day)}
 catch{canvasWave(day)}
}