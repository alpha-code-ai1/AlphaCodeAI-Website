const fs = require("fs"),
  esbuild = require("esbuild");
const {campaigns,offers,links}=require('./campaigns.cjs')
const {cases,services,partners}=require('./content.json')
const {work,scenarios}=require('./library.cjs')
const solutions=scenarios.map(([name,title,description,steps])=>({name,title,description,steps}))
const arrow = (c = "") =>
  `<svg class="arrow ${c}" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12H20M13 5l7 7-7 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const mark =
  '<svg viewBox="135 135 242 242" xmlns="http://www.w3.org/2000/svg"><image width="512" height="512" href="data:image/png;base64,' +
  fs.readFileSync("site/assets/alpha.png").toString("base64") +
  '"/></svg>';
const themeButton =
  '<div class="themeToggle" role="group" aria-label="Color theme"><button data-mode="light"><svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>Light</button><button data-mode="dark"><svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.3A9 9 0 019.7 3.5a9 9 0 1010.8 10.8Z"/></svg>Dark</button></div>';
const mail = "aryanchandwani@gmail.com",
  wa = "https://wa.me/918850313109",
  linkedin = "https://www.linkedin.com/in/aryanchandwani/";
const num = (n) => String(n + 1).padStart(2, "0");
let base;
const link = (slug) =>
  slug === "clients"
    ? base
      ? base + "index.html#clients"
      : "#clients"
    : base + (slug ? slug + "/" : "") + "index.html";
const image = (name, alt = "", lazy = true) =>
  `<img ${lazy ? 'loading="lazy"' : ""} src="${base}assets/${name}" alt="${alt}">`;
const btn = (label, href, type = "btn") =>
  `<a class="${type}" href="${href}">${label} ${arrow("up")}</a>`;
const tag = (t) => `<div class="tag"><i></i>${t}</div>`;
const cta = () => btn("Start a project", link("contact"));
const logo = () =>
  `<a class="brand" href="${link("")}"><span class="alpha">${image("alpha.png", "", false)}</span>AlphaCodeAI</a>`;
const nav = [
  ["services", "Services"],
  ["solutions", "Solutions"],
  ["case-studies", "Case studies"],
  ["clients", "Clients"],
  ["about", "About"],
  ["careers", "Careers"],
];
function page(slug, title, active, content, desc) {
  base = "../".repeat(slug ? slug.split("/").length : 0);
  const root = "site/" + (slug ? slug + "/" : "");
  fs.mkdirSync(root, { recursive: true });
  let home = !slug;
  const mode=offers.find(o=>o.slug===slug), story=cases.find(c=>c.slug===slug);
  const share=story ? (story.capture ? story.capture+"-wide.webp" : story.asset) : (mode?slug:"share")+".webp";
  fs.writeFileSync(
    root + "index.html",
    `<!doctype html>
<html lang="en" data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} | AlphaCodeAI</title><meta name="description" content="${desc || "AlphaCodeAI is an AI product studio in Mumbai building custom software, AI agents, chatbots and knowledge systems for teams worldwide."}"><link rel="canonical" href="https://www.alphacodeai.com/${slug ? slug + "/" : ""}">
<meta property="og:title" content="${title} | AlphaCodeAI"><meta property="og:type" content="website"><meta property="og:image" content="https://www.alphacodeai.com/assets/${share}">
<meta name="theme-color" content="#ecf5ff">
${home?'<script type="application/ld+json">'+JSON.stringify(require('./organization.json'))+'</script>':''}
<script>
if(['www.alphacodeai.com','alphacodeai.com'].includes(location.hostname)){
 window.dataLayer=window.dataLayer||[];
 window.gtag=function(){window.dataLayer.push(arguments)};
 window.gtag('js',new Date());
 window.gtag('config','AW-18501587599');
 window.gtag('config','G-2D235NHGT3');
 const analytics=document.createElement('script');
 analytics.async=true;
 analytics.src='https://www.googletagmanager.com/gtag/js?id=AW-18501587599';
 document.head.appendChild(analytics);
}
</script>
<script>
window.readTheme=()=>{const query=new URLSearchParams(location.search).get("theme");let saved;try{saved=localStorage.getItem("alpha-theme")}catch{}return (query||saved)==="dark"?"dark":"light"};
document.documentElement.dataset.theme=readTheme();
if(location.protocol.startsWith('http')){const t=document.createElement('style');t.textContent='@view-transition{navigation:auto}';document.head.append(t)}</script>
<link rel="icon" href="${base}assets/mark.svg"><link rel="stylesheet" href="${base}assets/style.css">
<script defer src="${base}assets/site.js"></script>${home ? '<script defer src="assets/flight.js"></script>' : ""}</head>
<body data-mode-page="${mode?slug:""}" data-section="${active}" class="${home ? "home" : "inside"}">
<a href="#main" class="skip">Skip to content</a>
<header><div class="bar">${logo()}<nav id="nav">${mode?'<a href="#work">Client work</a><a href="#plan">Project planner</a><a href="#questions">FAQs</a>':nav.map(([path, text]) => `<a href="${link(path)}" ${path === active ? 'aria-current="page"' : ""}>${text}</a>`).join("")}</nav><div class="tools">${themeButton}${mode?btn('<span class="longLabel">'+mode.short+'</span><span class="compactLabel">Start</span>',"#plan","btn ink"):btn("Let’s talk", link("contact"), "btn ink")}</div><button class="menu" aria-expanded="false" aria-label="Toggle navigation" aria-controls="nav"><i></i><i></i></button></div></header>
<main id="main">${content()}</main>
${slug !== "contact" && active !== "careers" && !mode ? `<section class="outro" id="contact"><div class="reveal">${tag("Start a conversation")}<h2>What can we <em>build together?</em></h2>${cta()}</div></section>` : ""}
<footer>${logo()}<div>${nav
      .slice(0)
      .map(([s, t]) => `<a href="${link(s)}">${t}</a>`)
      .join(
        "",
      )}</div><div><a href="mailto:${mail}">Email</a><a href="${wa}">WhatsApp</a><a href="${linkedin}">LinkedIn</a></div><span>© 2026 AlphaCodeAI</span><a aria-label="Back to top" href="#main">${arrow("top")}</a></footer></body></html>`,
  );
}
const tape = () =>
  `<section class="clients" id="clients"><div class="clientInner"><h2>Our clients</h2><div class="roster">${partners.map(([n, u, asset]) => `<a class="client" data-brand="${asset.split(".")[0]}" href="${u}" target="_blank" rel="noopener noreferrer"><div class="wordmark">${image("clients/" + asset, "", false)}${asset==="ohh-my-dog.png"?image("clients/ohh-my-dog-night.png","",false):""}</div><span>${n}</span>${arrow("up")}</a>`).join("")}</div><div class="moreClients">and more</div></div></section>`;
const features=[
["AI assistants","Give staff and customers answers drawn from your policies, product pages and other approved sources."],
["Workflow automation","Turn incoming documents and messages into checked records, with a review queue for exceptions."],
["Custom software","Replace a spreadsheet or a chain of emails with a tool your team can use together."],
["Interactive websites","Let buyers compare product ranges or explore a home in 3D before they get in touch."]]
const accordion = (rows, opened = false) =>
  `<div class="accordion">${rows.map(([label, description], i) => `<details ${opened ? 'name="caps"' : ""} ${opened && !i ? "open" : ""}><summary>${opened ? "<small>" + num(i) + "</small>" : ""}${label}<i></i></summary><p>${description}</p></details>`).join("")}</div>`;
function showcase(c) {
  if (!c.capture) return image(c.asset,c.alt);
  return `<div class="showroom ${c.capture}"><div class="wide">${image(c.capture+"-wide.webp",c.alt)}</div><div class="mini">${image(c.capture+"-mobile.webp",c.name+" on mobile")}</div></div>`
}
function project(c) {
  return `<a class="project reveal" href="${link(c.slug)}"><div class="pic">${showcase(c)}<span>${arrow("up")}</span></div><div class="projectTitle"><h3>${c.name}</h3><span>${work[cases.indexOf(c)][0]}</span></div></a>`;
}
const deck = () =>
  `<div class="deck"><div class="tabs">${solutions.map((s, i) => `<button aria-pressed="${!i}" data-index="${i}">${s.name}</button>`).join("")}</div><div class="readout" aria-live="polite">${solutions.map((s, i) => `<article ${i ? "hidden" : ""}><h3>${s.title}</h3><p>${s.description}</p><ol>${s.steps.map((step) => `<li>${step}</li>`).join("")}</ol></article>`).join("")}</div></div>`;
page(
  "",
  "AI Product Studio in Mumbai",
  "",
  () => `
<div class="field" aria-hidden="true"><canvas></canvas></div><div class="journey">
<div class="launch"><section class="hero" id="home">
<div class="sky"></div><canvas class="dayParticles" aria-hidden="true"></canvas>
<div class="heroCopy">
${tag("AI Product Studio <span></span> Mumbai, India")}
<h1><span class="dayHeading">Software with<br><em>intelligence</em><br>built in<span class="dot">.</span></span><span class="newHeading">AI that helps<br>your team<span class="stop">.</span></span></h1>
<p>We build websites, apps and AI tools that help buyers find you and help your team handle everything from inspection reports to supplier quotes.</p>
<div class="actions">${cta()}<a class="inline" href="#case-studies">Explore our work ${arrow("down")}</a></div></div>
<div class="bottom"><a class="scroll mono" href="#clients"><span>${arrow("down")}</span> Scroll to explore</a>
<button class="sound mono" aria-pressed="false"><span class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><span class="sound-label">Sound off</span></button></div>
</section>
</div><div class="flight" aria-hidden="true"><div class="orbit"><svg viewBox="0 0 600 600" fill="none"><ellipse cx="300" cy="322" rx="318" ry="114" transform="rotate(-29 300 322)" stroke="white" stroke-width="1" stroke-opacity=".7"/></svg></div><div class="stars">${[
    [14, 28],
    [76, 82],
    [87, 26],
    [26, 72],
    [94, 51],
    [32, 10],
    [7, 47],
    [66, 7],
    [53, 93],
    [81, 66],
    [4, 79],
  ]
    .map(
      ([x, y], i) =>
        `<i style="left:${x}%;top:${y}%;--s:${i % 3 === 0 ? 18 : 6}px;animation-delay:-${i / 3}s"></i>`,
    )
    .join("")}</div><canvas></canvas></div>
<button class="play" aria-label="Make the robot spin"></button>
${tape()}<section id="services" class="cap chapter"><div class="capLeft"></div><div class="copy">${tag("Services")}<h2>What we <em>build.</em></h2>${accordion(features, true)}${btn("All services", link("services"), "inline")}</div></section>
<section id="solutions" class="systems chapter"><div class="copy">${tag("Solutions")}<h2>How it <em>works.</em></h2>${deck()}${btn("Try the examples", link("solutions")+"#examples", "inline")}</div><div class="radar"><i></i><i></i><i></i></div></section>
</div>
<section id="case-studies" class="selected pad"><div class="heading reveal"><div>${tag("Case studies")}<h2>Client <em>stories.</em></h2></div>${btn("All case studies", link("case-studies"), "inline")}</div>
<div class="gallery">${[1,0,5,2,3,4].map(i=>project(cases[i])).join("")}</div></section>
${links(link)}<section class="homeStudio pad"><div>${tag("The studio")}<h2>Based in Mumbai.<br><em>Working worldwide.</em></h2><p>We work with founders and teams in India and abroad. Our designers and engineers follow the same project from the first conversation through launch.</p>${btn("About AlphaCodeAI",link("about"),"inline")}</div>
<div>${accordion([
["Where do we start?","Pick one task that takes more time than it should. Show us what arrives, what you do with it and what a good result looks like."],
["Can you build on our existing software?","Yes. We check how your current systems exchange data and where people need control. Then we agree which parts to connect, keep or rebuild."],
["How much will the first version cost?","The estimate depends on the number of integrations, the quality of your data and how much review each task needs. We outline the build and ongoing costs separately."],
["What happens after launch?","We review usage and mistakes with your team, agree on improvements and document how to run the product. Ongoing support depends on the scope you choose."]],false)}</div></section>`,
);
function top(tagline, heading, p = "") {
  return `<div class="intro">${tag(tagline)}<h1>${heading}</h1>${p ? `<p>${p}</p>` : ""}</div>`;
}
campaigns({page,tag,btn,link,arrow,project,accordion,cases,mail,wa,tape})
require("./interiors.cjs")({showcase,links,
  top,
  page,
  partners,
  services,
  cases,
  solutions,
  link,
  arrow,
  num,
  btn,
  project,
  tape,
  tag,

  image,
  accordion,
  mail,
  wa,
  linkedin,
  cta,
});
require("./careers.cjs")({page,link,tag,btn,arrow,image,mail});
fs.writeFileSync("site/assets/mark.svg", mark);
// Direct local previews share a single canonical homepage.
for (const mode of ["light", "dark"]) {
  fs.writeFileSync(
    "site/" + mode + ".html",
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>AlphaCodeAI · ${mode}</title><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=index.html?theme=${mode}"></head><body><a href="index.html?theme=${mode}">Open AlphaCodeAI</a></body></html>`,
  );
}
const urls = [
  "careers",
  ...require("./roles.cjs").map(role => "careers/" + role.slug),
  ...offers.map(o=>o.slug),
  "",
  "services",
  "solutions",
  "about",
  "contact",
  "case-studies",
  ...[...cases, ...services].map((d) => d.slug),
];
fs.writeFileSync(
  "site/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    urls
      .map(
        (u) =>
          "<url><loc>https://www.alphacodeai.com/" +
          (u ? u + "/" : "") +
          "</loc></url>",
      )
      .join("\n") +
    "</urlset>",
);
fs.writeFileSync(
  "site/robots.txt",
  "User-agent: *\nAllow: /\nSitemap: https://www.alphacodeai.com/sitemap.xml\n",
);
fs.writeFileSync(
  "site/assets/style.css",
  fs.readFileSync("style.css", "utf8") +
    "\n" + fs.readFileSync("careers.css", "utf8") +
    "\n" +
    fs.readFileSync("studio.css", "utf8") +
    "\n" +
    fs.readFileSync("core.css", "utf8")+"\n"+fs.readFileSync("studio-new.css","utf8")+"\n"+fs.readFileSync("interiors.css","utf8")+"\n"+fs.readFileSync("campaigns.css","utf8"),
);
for (let name of ["site", "flight"])
  esbuild.buildSync({
    entryPoints: [name + ".js"],
    outfile: "site/assets/" + name + ".js",
    minify: true,
    bundle: true,
    loader: { ".png": "dataurl" },
    legalComments: "eof",
  });

fs.copyFileSync("site/assets/alpha.png","site/alpha.png");
