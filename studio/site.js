import "./campaigns.js"
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
const $ = (s) => document.querySelector(s),
  all = (s) => gsap.utils.toArray(s),
  head = $("header");
const state = (window.motion = {
  x: 0,
  y: 0,
  turn: 0,
  roll: 0,
  pitch: 0,
  fly: 0,
  point: 0,
  spin: 0,
  service: 0,
  cheer: 0,
  pause: false,
});
const reduced = matchMedia("(prefers-reduced-motion:reduce)");
const toggle = $(".themeToggle"),
  root = document.documentElement;
function applyTheme(theme) {
  const dark = theme === "dark";
  const anchor =
    root.dataset.theme !== theme &&
    $(".launch") &&
    [".outro", ".selected", ".systems", ".cap", ".clients"]
      .map($)
      .find((el) => el.getBoundingClientRect().top < innerHeight * 0.62);
  const anchorY = anchor && anchor.getBoundingClientRect().top;
  const reset = !anchor && root.dataset.theme !== theme && $(".launch");
  root.dataset.theme = theme;
  toggle
    .querySelectorAll("button")
    .forEach((b) => b.setAttribute("aria-pressed", b.dataset.mode === theme));
  $("meta[name=theme-color]").content = dark ? "#040917" : "#ecf5ff";
  if (location.protocol === "file:" || location.search.includes("theme=")) {
    // File previews can have isolated storage for each page.
    all("a[href]").forEach((a) => {
      const url = new URL(a.href);
      if (url.protocol !== location.protocol || url.origin!==location.origin || a.getAttribute("href").startsWith("#"))
        return;
      url.searchParams.set("theme", theme);
      a.href = url.href;
    });
  }
  window.dispatchEvent(new Event("theme-change"));
  if (anchor)
    window.scrollBy({
      top: anchor.getBoundingClientRect().top - anchorY,
      behavior: "instant",
    });
  else if (reset) window.scrollTo({ top: 0, behavior: "instant" });
}
applyTheme(root.dataset.theme);
addEventListener("storage", (e) => {
  if (e.key === "alpha-theme") applyTheme(window.readTheme());
});
let changing = false;
toggle.onclick = async (event) => {
  const target = event.target.closest("button");
  if (!target || changing) return;
  const theme = target.dataset.mode;
  if (theme === root.dataset.theme) return;
  const set = () => {
    try {
      localStorage.setItem("alpha-theme", theme);
    } catch {}
    if (location.search.includes("theme=")) {
      const url = new URL(location.href);
      url.searchParams.set("theme", theme);
      try {
        history.replaceState(null, "", url.href);
      } catch {}
    }
    applyTheme(theme);
  };
  if (reduced.matches || !document.startViewTransition) {
    set();
    return;
  }
  changing = true;
  const box = target.getBoundingClientRect(),
    x = box.left + box.width / 2,
    y = box.top + box.height / 2;
  const radius = Math.hypot(
    Math.max(x, innerWidth - x),
    Math.max(y, innerHeight - y),
  );
  root.classList.add("themeSwitch");
  try {
    const vt = document.startViewTransition(set);
    await vt.ready;
    root.animate(
      {
        clipPath: [
          "circle(0px at " + x + "px " + y + "px)",
          "circle(" + radius + "px at " + x + "px " + y + "px)",
        ],
      },
      {
        duration: 690,
        easing: "cubic-bezier(.49,.04,.21,1)",
        pseudoElement: "::view-transition-new(root)",
      },
    );
    await vt.finished;
  } catch {
    if (root.dataset.theme !== theme) set();
  } finally {
    root.classList.remove("themeSwitch");
    changing = false;
  }
};

const sync = () => head.classList.toggle("small", scrollY > 32);
sync();
addEventListener("scroll", sync, { passive: true });
function menu(flag) {
  head.classList.toggle("open", flag);
  $(".menu").setAttribute("aria-expanded", flag);
}
$(".menu").onclick = () => menu(!head.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!head.contains(e.target) || e.target.closest("nav a")) menu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && head.classList.contains("open")) {
    menu(false);
    $(".menu").focus();
  }
});
all("details").forEach((d) =>
  d.addEventListener("toggle", () => ScrollTrigger.refresh()),
);
const mm = gsap.matchMedia();
mm.add("(prefers-reduced-motion:no-preference)", () => {
  const intro = $(".heroCopy") || $(".intro");
  if (intro && scrollY < 15)
    gsap.from(
      intro.querySelectorAll(".tag,.heroCopy h1>span,.intro h1,.heroCopy p,.intro p,.actions"),
      {
        y: 32,
        rotationX: -16,
        transformPerspective: 700,
        autoAlpha: 0,
        duration: 0.85,
        stagger: 0.072,
        ease: "power3.out",
      },
    );
  all(".reveal, .chapter .copy").forEach((el) =>
    gsap.from(el, {
      y: 55,
      autoAlpha: 0,
      duration: 0.85,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 94%",
        toggleActions: "play none none reverse",
      },
    }),
  );
  all(".client").forEach((el, i) =>
    gsap.from(el, {
      y: 36,
      rotationX: -16,
      transformPerspective: 750,
      duration: 0.74,
      delay: (i % 5) * 0.044,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 97%",
        toggleActions: "play none none reverse",
      },
    }),
  );
  all(".solutions li,.feature li,.cap summary").forEach((el, i) => {
    gsap.from(el, {
      x: 38,
      autoAlpha: 0,
      rotationY: -16,
      transformPerspective: 500,
      duration: 0.62,
      delay: (i % 4) * 0.065,
      scrollTrigger: {
        trigger: el,
        start: "top 96%",
        toggleActions: "play none none reverse",
      },
    });
  });
  all(".gallery .pic,.projects .pic,.proofGrid .pic,.portfolio .pic").forEach((frame, i) => {
    if(!frame.querySelector(".showroom")) gsap.fromTo(
      frame.querySelector("img"),
      { scale: 1.18, yPercent: -7 },
      {
        yPercent: 7,
        ease: "none",
        scrollTrigger: {
          trigger: frame,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
    const turn = gsap.quickTo(frame, "rotationY", {
      duration: 0.52,
      ease: "power2.out",
    });
    const lift = gsap.quickTo(frame, "rotationX", {
      duration: 0.52,
      ease: "power2.out",
    });
    frame.onpointermove = (e) => {
      if (e.pointerType !== "mouse" || reduced.matches) return;
      const r = frame.getBoundingClientRect();
      turn(((e.clientX - r.left) / r.width - 0.5) * 10);
      lift((0.5 - (e.clientY - r.top) / r.height) * 10);
    };
    frame.onpointerleave = () => {
      turn(0);
      lift(0);
    };
  });
  if ($(".banner"))
    gsap.fromTo(
      ".banner img",
      { scale: 1.2, yPercent: -8 },
      {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: ".banner",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
  if ($(".outro"))
    gsap.fromTo(
      ".outro",
      { backgroundPosition: "50% 20%" },
      {
        backgroundPosition: "50% 88%",
        scrollTrigger: {
          trigger: ".outro",
          start: "top bottom",
          end: "bottom bottom",
          scrub: true,
        },
        ease: "none",
      },
    );
});
window.addEventListener("theme-change", () =>
  requestAnimationFrame(() => ScrollTrigger.refresh()),
);
addEventListener("core-mounted", () =>
  requestAnimationFrame(() => ScrollTrigger.refresh()),
);
document.fonts.ready.then(() => ScrollTrigger.refresh());
if ($(".hero")) {
  const hero = $(".hero");
  if (!reduced.matches) {
    const light = gsap.quickTo(".sky", "xPercent", {
      duration: 1,
      ease: "power2.out",
    });
    hero.addEventListener("pointermove", (event) => {
      if (event.pointerType === "mouse")
        light((event.clientX / innerWidth - 0.5) * 1.5);
    });
    hero.addEventListener("pointerleave", () => light(0));
  }
  const flight = $(".flight");
  let ctx, gain;
  function tone(freq, start, duration, volume) {
    if (!ctx || ctx.state !== "running") return;
    let osc = ctx.createOscillator(),
      env = ctx.createGain(),
      time = ctx.currentTime + start;
    osc.frequency.value = freq;
    osc.connect(env);
    env.connect(gain);
    env.gain.setValueAtTime(0, time);
    env.gain.linearRampToValueAtTime(volume, time + duration * 0.2);
    env.gain.exponentialRampToValueAtTime(0.0001, time + duration);
    osc.start(time);
    osc.stop(time + duration);
  }
  function melody() {
    let notes = [146.83, 220, 277.18, 329.63, 440, 369.99, 277.18, 220];
    notes.forEach((f, i) => {
      tone(f, i * 0.95, 4, 0.045);
      tone(f * 0.5, i * 0.95, 3.9, 0.034);
    });
  }
  let interval;
  $(".sound").onclick = async () => {
    if (!ctx) {
      ctx = new AudioContext();
      gain = ctx.createGain();
      gain.connect(ctx.destination);
    }
    let on = $(".sound").getAttribute("aria-pressed") !== "true";
    if (on) {
      await ctx.resume();
      melody();
      interval = setInterval(melody, 7600);
    } else {
      clearInterval(interval);
      await ctx.suspend();
    }
    $(".sound").setAttribute("aria-pressed", on);
    $(".sound-label").textContent = on ? "Sound on" : "Sound off";
  };
  function spin() {
    if (reduced.matches || state.spin > 0) return;
    tone(660, 0, 0.38, 0.07);
    tone(990, 0.095, 0.38, 0.05);
    if (!flight.classList.contains("live"))
      gsap.fromTo(
        ".flight canvas",
        { rotationY: 0 },
        { rotationY: 360, duration: 1.12, ease: "power2.inOut" },
      );
    gsap
      .timeline()
      .to(state, { cheer: 1, duration: 0.16 })
      .to(state, { spin: Math.PI * 2, duration: 1.2, ease: "power2.inOut" }, 0)
      .to(state, { cheer: 0, duration: 0.16 }, 1.46)
      .set(state, { spin: 0 });
  }
  $(".play").onclick = spin;
  all(".cap details").forEach((item, i) =>
    item.addEventListener("toggle", () => {
      if (!item.open || reduced.matches)
        return;
      gsap.fromTo(state,{cheer:1},{cheer:0,duration:1.1,ease:"power2.inOut"});gsap.to(state, {
        service: i,
        duration: 0.8,
        ease: "power3.inOut",
        overwrite: "auto",
      });
    }),
  );
  all(".tabs button").forEach(
    (button, i) =>
      (button.onclick = () => {
        all(".tabs button").forEach((b) =>
          b.setAttribute("aria-pressed", b === button),
        );
        all(".readout article").forEach((a, j) => (a.hidden = j !== i));
        tone([440, 554, 660, 880][i], 0, 0.4, 0.06);
        if (!reduced.matches)
          gsap.fromTo(
            state,
            { spin: 0 },
            {
              spin: Math.PI * 2,
              duration: 1.05,
              ease: "power2.inOut",
              onComplete: () => (state.spin = 0),
            },
          );
        ScrollTrigger.refresh();
      }),
  );
  mm.add(
    {
      phone: "(max-width:760px),(max-aspect-ratio:4/5)",
      desktop: "(min-width:761px)",
      reduce: "(prefers-reduced-motion:reduce)",
    },
    (context) => {
      const { phone, reduce } = context.conditions;
      state.pause = reduce;
      $(".play").hidden = reduce;
      if (reduce) return;
      const cap = $(".cap"),
        systems = $(".systems");
      const sky = $(".sky");
      gsap.to(sky, {
        scale: 1.26,
        yPercent: 14,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".heroCopy", {
        rotationX: 14,
        transformPerspective: 900,
        yPercent: -25,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom 25%",
          scrub: true,
        },
      });
      // Resolve all poses from one scroll offset so refreshes and fast jumps are reversible.
      const orbit = $(".orbit"),
        selected = $(".selected"),
        outro = $(".outro");
      const clamp = (n) => Math.min(1, Math.max(0, n));
      const ease = (x) => {
        const n = clamp(x);
        return n * n * (3 - 2 * n);
      };
      const mix = (a, b, t) => a + (b - a) * t;
      const arc = (x) => Math.sin(Math.PI * x);
      let frame,
        prev = -1,
        at = scrollY;
      function measure() {
        const w = innerWidth,
          h = innerHeight,
          size = flight.offsetWidth;
        frame = {
          w,
          h,
          size,
          ox: flight.offsetLeft + size / 2,
          oy: flight.offsetTop + size / 2,
          capTop: cap.offsetTop,
          capH: cap.offsetHeight,
          sysTop: systems.offsetTop,
          workTop: selected.offsetTop,
          outroTop: outro.offsetTop,
          landingY: h - $("footer").offsetHeight - outro.offsetHeight / 2,
          end: document.documentElement.scrollHeight - h,
        };
        prev = -1;
      }
      function tauExit(at,h){return Math.PI*2*ease(at/(h*.54))}
      function animate(_, delta) {
        const {
          w,
          h,
          ox,
          oy,
          size,
          capTop,
          capH,
          sysTop,
          workTop,
          outroTop,
          landingY,
          end,
        } = frame;
        const s = Math.max(0, scrollY);
        if (prev === s) return;
        at =
          Math.abs(s - at) < 0.4 || Math.abs(s - at) > h * 1.35
            ? s
            : mix(at, s, 1 - Math.exp(-delta / 72));
        if (at === s) prev = s;
        else prev = -1;
        const a = ease((at - capTop + h) / (h * (phone ? 0.55 : 1)));
        const b = ease((at - sysTop + h) / (h * (phone ? 0.56 : 1)));
        const c = ease((at - workTop + h) / (h * 0.88));
        const d = phone
          ? 0
          : ease((at - outroTop + h) / Math.max(1, end - outroTop + h));
        let x,
          y,
          r,
          opacity = 1;
        if (phone) {
          const first = ease(at / Math.min(210, h * 0.28));
          const land = ease((at - capTop + h * 0.85) / (h * 0.42));
          const next = ease((at - sysTop + h * 0.95) / (h * 0.5));
          const initial = first < 1;
          x = initial
            ? ox + w * 0.93 * first
            : next > 0
              ? w * (0.5 + 0.88 * (1 - next))
              : w * (0.5 - 0.93 * (1 - land));
          y = initial
            ? oy - 50 * first
            : next > 0
              ? sysTop + 240
              : capTop + 225;
          r = initial
            ? size * (1 - 0.77 * first)
            : next > 0
              ? mix(94, Math.min(w*.92,h*.45), next)
              : mix(92, Math.min(w*.92,h*.45), land);
          opacity = 1 - c;
        } else {
          x =
            mix(mix(ox, w * 0.27, a), w * 0.74, b) +
            w * 0.31 * arc(c * 0.5) * (1 - d);
          y =
            mix(mix(oy, Math.min(capH * 0.407, h * 0.46), a), h * 0.5, b) -
            h * (0.115 * arc(a) + 0.11 * arc(b));
          r = mix(
            mix(size, Math.min(w * 0.44, h * 0.65), a),
            Math.min(w * 0.48, h * 0.77),
            b,
          );
          r *= 1 - 0.86 * c - 0.09 * arc(a) - 0.12 * arc(b);
          y -= h * 0.77 * c;
          opacity = 1 - ease((c - 0.43) / 0.57);
          if (d > 0) {
            x = mix(x, w * 0.75, d);
            y = mix(h + 170, landingY, d);
            r = mix(r, Math.min(w * 0.41, h * 0.65), d);
            opacity = d;
          }
        }
        if (!phone && at < capTop - h * 0.5) {
          const exit = ease(at / (h * 0.62));
          opacity *= 1 - exit;
          if (!phone) {
            y -= h * 0.45 * exit;
            r *= 1 - 0.5 * exit;
          }
        } else if (!phone) opacity *= ease((at - capTop + h * 0.5) / (h * 0.4));
        state.roll =
          0.68 * arc(a) + 0.09 * a - 0.26 * b - 0.81 * arc(b) + 0.32 * d;
        state.pitch = -0.33 * arc(a) - Math.PI * 2 * b - 0.617 * (c - d);
        state.fly = arc(a) + arc(b) + c - d;
        state.turn =
          (2 * Math.PI + 0.08) * a + 4.632389 * c + Math.PI * 0.5 * d + tauExit(at,h);
        state.point = a - b;
        flight.style.transform =
          "translate3d(" +
          (x - ox) +
          "px," +
          (y - oy) +
          "px,0) scale(" +
          r / size +
          ")";
        flight.style.opacity = opacity;
        orbit.style.transform =
          "rotate(" + (145 * a + 135 * b + 80 * d) + "deg)";
        orbit.style.opacity = 1 - 0.75 * a + 0.65 * d;
      }
      measure();
      ScrollTrigger.addEventListener("refresh", measure);
      gsap.ticker.add(animate);
      const observer = new IntersectionObserver(
        ([v]) => (state.pause = !v.isIntersecting),
        { rootMargin: "120px" },
      );
      observer.observe(flight);
      return () => {
        ScrollTrigger.removeEventListener("refresh", measure);
        gsap.ticker.remove(animate);
        observer.disconnect();
        flight.removeAttribute("style");
        orbit.removeAttribute("style");
        Object.assign(state, { turn: 0, roll: 0, pitch: 0, fly: 0, point: 0 });
      };
    },
  );
}

import "./actions.js"

// Preserve existing analytics with fixed labels. Never send enquiry contents.
if(typeof window.gtag==='function'){
 const send=(name,data)=>window.gtag('event',name,{send_to:'G-2D235NHGT3',landing_page:location.pathname,...data})
 const intent=(contact_channel,contact_placement)=>send('contact_intent',{contact_channel,contact_placement})
 document.addEventListener('click',e=>{
   const a=e.target.closest('a[href]')
   if(!a)return
   if(a.protocol==='mailto:')intent('email','website')
   if(a.protocol==='tel:')intent('phone','website')
   if(['wa.me','api.whatsapp.com'].includes(a.hostname))intent('whatsapp','website')
   if(a.getAttribute('href')==='#plan')send('funnel_progress',{funnel_stage:'project_plan'})
 })
 document.addEventListener('submit',e=>{
   if(!e.target.matches('.brief,.lead')||!e.target.checkValidity())return
   intent(e.submitter?.value==='whatsapp'?'whatsapp':'email',e.target.matches('.lead')?'project_plan':'contact_form')
 })
}
