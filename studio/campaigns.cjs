const offers = [
{
 slug:"ai-automations", name:"AI automations",headline:"Give your team<br><em>time back.</em>",
 value:"We build AI workflows that draft inspection reports, compare supplier offers and turn long tenders into responses your team can review.",
 cta:"Plan my automation", short:"Plan a workflow",movie:"Automation demo · Enquiries and pump RFQs",
 transcript:"A viewing request goes to sales. In a pump tender, AI extracts requirements, compares motor suppliers and drafts a response for review.",
 ask:"Which task keeps coming back?",prompt:"What happens today?",hint:"We copy website leads to a sheet and assign them on WhatsApp.",
 request:"an automation plan",choices:[
 ["Lead follow-up","Capture enquiries, ask for missing details and give sales a clear next step.","Start with one channel. Map the fields your team needs and decide when a person should reply."],
 ["RFQs and supplier quotes","Extract buyer requirements, compare offers and draft a response with references.","Choose a past tender. Check whether the draft covers every requirement and points to the right source."],
 ["Report generation","Turn inspection findings into a first draft for your team to check.","Start with a blank report template and a sample set of findings. Decide which sections the team must review before sending."]],
 proof:"Automation at <em>work.</em>",projects:[2,3,4],
 faqs:[
 ["Can we keep our current tools?","Tell us where work starts and where it should end. We check the available integrations and permissions before recommending a connection or a manual handover."],
 ["What if the AI gets something wrong?","We define what it can act on, when to stop and who can approve an exception. For sensitive tasks we can start in draft-only mode and compare the output with a human decision."],
 ["How do we tell whether it pays off?","Record the current handling time, volume and correction rate. Compare those with a pilot, including human review time and ongoing software costs."],
 ["What affects the quote?","The number of tools, document formats, approval steps and data requirements set the build scope. We can separate the initial pilot from ongoing hosting and model usage."]]
},
{
 slug:"applications",name:"Application development",headline:"Turn your idea<br>into an <em>app.</em>",
 value:"We design and build web and mobile apps, from your first clickable prototype to a release your customers can use.",
 cta:"Scope my app",short:"Scope my app",movie:"App concepts · Travel, audio and procurement",
 transcript:"A mobile booking flow, an audio player and a supplier comparison dashboard.",
 ask:"Who’s the first user?",prompt:"What should they be able to do?",hint:"A customer should be able to book a visit and reschedule it from their phone.",
 request:"an app scope",choices:[
 ["Customers","Let people book a service, place an order or manage their account from a phone.","Prototype one complete customer journey, including what happens when someone needs to change a booking or order."],
 ["Your team","Give staff one place to create quotes, review work and approve changes.","Pick one recurring task and two roles. Map who creates the record, who approves it and how changes are tracked."],
 ["Paying subscribers","Test a product idea with early users before committing to a bigger release.","Start with the action that gives subscribers a reason to return. Test the flow with a small group before adding plans and billing."]],
 proof:"Apps built for <em>real work.</em>",projects:[0,3,4],
 faqs:[
 ["Can we start with just an idea?","Yes. Tell us who needs the app and what they should finish in their first session. We can turn that into a clickable flow for feedback before development."],
 ["Do we need a native app?","A responsive web app may suit a shared link or an internal tool. We look at device features, offline needs and how customers will find the product before choosing a platform."],
 ["Can you take over an existing build?","We can review the code, current user journey and release process, then recommend what to keep and where to start."],
 ["How do you price the first release?","We list the essential screens, user roles, integrations and launch platforms. Those decisions give us a basis for a staged estimate and a clear list of what can wait."]]
},
{
 slug:"web-design",name:"Web design & development",headline:"Turn visitors<br>into <em>customers.</em>",
 value:"We design and build websites that show what makes you different and give visitors a clear path to enquire, book or buy.",
 cta:"Plan my website",short:"Plan my website",movie:"Original web concepts · Hospitality, retail and design",
 transcript:"A mountain lodge website, an audio shop, a travel journal and a design studio homepage.",
 ask:"What should your site do?",prompt:"What do you sell, and to whom?",hint:"We build modular homes. Visitors need to compare models and book a viewing.",
 request:"a website plan",choices:[
 ["Generate enquiries","Give buyers the proof they need before they ask for a quote or a call.","Start with your strongest offer, a relevant client story and a short enquiry form. Measure how many qualified conversations follow."],
 ["Show a product","Let visitors explore a product in 3D, compare models or see it in use.","Choose the feature buyers ask about most. Show it in motion, provide a fast mobile alternative and lead into a tailored enquiry."],
 ["Sell or take bookings","Move from product discovery to a purchase or appointment in fewer steps.","Map one path from a product page to confirmation. Check price, availability and form friction on a phone first."]],
 proof:"Sites you can <em>explore.</em>",projects:[1,5],
 faqs:[
 ["Can you help people find us in AI search?","Yes. For NHB Ball & Roller we worked on SEO, visibility in generative AI answers and SSL certificate issues. We can review how people find your products today and which information is hard to discover."],
 ["Can you redesign our current website?","Yes. Include your URL in the brief. We’ll look at what visitors do today, which pages should stay and where someone trying to enquire might get stuck."],
 ["Will the 3D effects work on phones?","We plan lighter scenes for small screens, compress assets and supply a still alternative for devices without WebGL. We also respect reduced-motion settings."],
 ["Can our team edit the site?","If your team publishes often, we can include a content management system and a handover session. Tell us which pages you need to change."],
 ["How much will it cost?","The estimate depends on unique layouts, content, 3D assets, booking tools and integrations. Share the most important action and any existing website so we can scope the first release."]]
}]
const links=link=>'<div class="modeLinks">'+offers.map(o=>'<a href="'+link(o.slug)+'">'+o.name+' ↗</a>').join('')+'</div>'
function campaigns({page,tag,btn,link,arrow,project,accordion,cases,mail,wa,tape}){
for(const o of offers)page(o.slug,o.name,'campaign',()=>`
<section class="pitch" id="pitch"><canvas aria-hidden="true"></canvas>
<div class="pitchText">${tag(o.name)}<h1>${o.headline}</h1><p>${o.value}</p>
<div class="pitchActions">${btn(o.cta,'#plan')}${btn("See client work","#work","inline")}</div></div>
<div class="theatre">
<div class="preview"><video autoplay loop muted playsinline preload="metadata" width="1280" height="720" aria-label="${o.transcript}" poster="../assets/${o.slug}.webp" src="../assets/${o.slug}.mp4"></video>
<div class="filmBar"><button type="button" class="reelToggle" aria-label="Pause reel"><svg aria-hidden="true" viewBox="0 0 20 20"><path d="M4 3h4v14H4zM12 3h4v14h-4z"/></svg></button><div class="filmTrack"><i></i></div></div></div>
<p>${o.movie}</p></div></section>
<section class="proofBlock pad" id="work"><div>${tag("Selected client work")}<h2>${o.proof}</h2></div>
<div class="proofGrid ${o.projects.length===1?'single':''}">${o.projects.map(i=>project(cases[i])).join('')}${o.caseText?'<div class="proofText"><p>'+o.caseText+'</p>'+btn("Read the case study",link(cases[2].slug),"inline")+'</div>':''}</div></section>
<section class="chooseProject pad" id="plan"><div>${tag("Your project")}<h2>${o.ask}</h2>
<div class="choices" role="group" aria-label="${o.ask}">${o.choices.map(([name,desc,plan],i)=>`<button type="button" data-advice="${plan}" aria-pressed="${!i}"><b>${name}</b><span>${desc}</span>${arrow("up")}</button>`).join("")}</div></div>
<form class="lead" data-request="${o.request}" data-mail="${mail}" data-wa="${wa}">
<h3>A starting point</h3><p class="advice" aria-live="polite">${o.choices[0][2]}</p>
<label for="goal">${o.prompt} <small>Optional</small></label><textarea id="goal" rows="3" maxlength="650" placeholder="${o.hint}"></textarea>
<p class="expect">Ask us for a scope, timing and estimate. You can review your message before sending.</p>
<div class="pitchActions"><button class="btn" value="whatsapp">Open WhatsApp ${arrow("up")}</button><button class="inline" value="email">Draft email ${arrow("up")}</button></div>
<div class="backup" hidden><label for="draftBody">Your draft</label><textarea id="draftBody" rows="4" readonly></textarea><button class="inline" type="button">Copy draft</button> <a href="mailto:${mail}">${mail}</a></div></form></section>
<section class="faqBlock pad" id="questions"><h2>Before we <em>start.</em></h2>${accordion(o.faqs)}</section>
<div class="repeatCTA">${btn(o.cta,"#plan")}</div>
`,o.value)
}
module.exports={campaigns,offers,links}
