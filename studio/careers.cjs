const roles = require("./roles.cjs");

module.exports = function careers({page, link, tag, btn, arrow, image, mail}) {
  const teams = [...new Set(roles.map(job => job.team))];
  const list = items => "<ul>" + items.map(item => `<li>${item}</li>`).join("") + "</ul>";
  page("careers", "Careers", "careers", () => `
    <section class="hiring">
      <div>${tag("Careers at AlphaCodeAI")}
        <h1>Join the <em>studio.</em></h1>
        <p>We’re a Mumbai studio building software and AI tools for teams around the world. Help us turn everyday work, from quoting a job to reviewing an inspection report, into products people enjoy using.</p>
        ${btn("Explore open roles", "#openings")}
      </div>
      ${image("bot.webp","",false)}
    </section>
    <section class="vacancies" id="openings">
      <div class="jobHeading"><h2>Open roles <sup aria-live="polite">${roles.length}</sup></h2>
        <label hidden>Team <select id="jobTeam">${["All teams", ...teams].map(t=>`<option>${t}</option>`).join("")}</select></label>
      </div>
      ${roles.map(job => `<a class="jobRow" data-team="${job.team}" href="${link("careers/"+job.slug)}">
        <span>${job.title}</span><small>${job.team}</small>${arrow("up")}</a>`).join("")}
    </section>`, "Explore open roles in design, engineering, product and sales at AlphaCodeAI. Read the job descriptions and apply directly by email.");

  for (const job of roles) {
    const subject = "Application – " + job.title;
    const draft = ["Hello AlphaCodeAI,", "I’m applying for the " + job.title + " role.",
      "Name\n[Your name]", "Relevant experience\n[What you worked on and your contribution]",
      job.prompt + "\n[Your answer]", "CV or portfolio\n[Include a link or attach your CV]",
      "Availability\n[When you could start]"].join("\n\n");
    const href = "mailto:" + mail + "?subject=" + encodeURIComponent(subject) + "&amp;body=" + encodeURIComponent(draft);
    page("careers/"+job.slug, job.title+" – Careers", "careers", () => `
      <article class="jobDetail">
        <a class="jobBack" href="${link("careers")}#openings">${arrow()} All open roles</a>
        <div class="jobLayout">
          <div>${tag(job.team)}<h1>${job.title}</h1>
            <p>${job.intro}</p>
            <h2>What you’ll do</h2>${list(job.work)}
            <h2>What you’ll bring</h2>${list(job.skills)}
          </div>
          <aside>
            <h2>Apply for this role</h2>
            <p>Send your CV or a link to your work, your availability and a short answer to this question.</p>
            <strong>${job.prompt}</strong>
            ${btn("Apply by email", href)}
            <p>This opens a draft in your email app. Replace the prompts, attach your CV if needed and press Send to apply.</p>
            <details><summary>Using webmail?</summary>
              <p>Send your application to <b>${mail}</b> with the subject <b>${subject}</b>.</p>
              <textarea aria-label="Application template" readonly rows="8">${draft}</textarea>
              <button type="button" hidden>Copy template</button>
            </details>
          </aside>
        </div>
      </article>`, job.intro);
  }
};
