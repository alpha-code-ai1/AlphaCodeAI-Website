# AlphaCodeAI

Open site/index.html in a current browser. Light is the default on first visit. You can start directly with site/light.html or site/dark.html. The header lets visitors change themes on every page. Hosted pages remember the selection in local storage. Local file links pass it along in the URL.

## Explore

The blue robot waves against a daylight sky. In Dark, a graphite robot with teal accents waves against the particle field. Both wear the original yellow alpha. Click the mascot to spin it, move through the particles, then scroll down to follow the character. Try the homepage service accordion and solution tabs. Sound is optional and starts off. With reduced motion enabled, the page limits its animations. Browsers without WebGL 2 can use the illustrated mascots and a canvas particle wave.

The 27 pages cover the homepage, services, interactive solution examples, case studies, about and contact. The three dedicated landing pages are linked from the homepage and Services. The 12 service pages describe a sample project, deliverables and how to test a pilot. The six case studies describe client work. The examples in Solutions illustrate workflows using sample inputs.

Selecting a service can prefill the project brief. Visitors can review the draft in their email app or WhatsApp and send it themselves, or copy the text. There is no server inbox or database. The original contact destinations are in build.cjs.

## Edit and publish

From this folder with Node.js 22 or later, run npm ci and then npm run build. Keep site/assets in place. It contains the original logo, fonts, client marks, project imagery, mascot portraits and licenses. The build writes HTML, sitemap, CSS and bundled JavaScript into site/.

- build.cjs contains the shared navigation, homepage, contact details and metadata.
- interiors.cjs contains the other page templates and the form.
- library.cjs contains service descriptions, examples and project stories.
- content.json contains routes, FAQs, client links and image references. Keep the services and cases in the same order as the catalogue and work lists in library.cjs.
- site.js and actions.js handle page motion, navigation, filters, optional audio and the contact draft.
- flight.js, robot.js and particles.js control the 3D scene and character movement.
- style.css, studio.css, core.css, studio-new.css and interiors.css contain styles in build order.

Publish only the contents of site/ at the web root. Canonical links and the sitemap use https://www.alphacodeai.com. Review project descriptions, contact details and sample service scopes before publication. The bundle omits the original advertising scripts and uses the shared brief for service enquiries.

## Campaigns

See FUNNEL-ANALYSIS.md for the three destinations, handoff and measurement plan. Edit campaigns.cjs for offers, examples and planner copy, campaigns.css for styling and campaigns.js for interactions. Captured website layouts use the matching studio files in site/assets. The public sites are linked on the case pages. The interface concepts in the reels are illustrative. The Maldives supplier scene and the pump RFQ are generated illustrations. Case descriptions and outcomes follow the studio’s account. The week-long RFQ example describes the prior manual workflow.

The three MP4 files and their posters are included. To change them, edit films/stage.html. With Chrome and FFmpeg on PATH and Node dependencies installed, run npm install --no-save playwright sharp followed by node films/render.cjs from the project root. This step is optional. Reels play inline, muted and looped, while visible. They start paused with reduced motion. Keep the web host configured with the video/mp4 MIME type and byte-range support.

The production domains load the original Google Analytics and Ads tags. The local preview and review deployments leave them disabled. organization.json contains the business metadata. Client logos include light and dark variants from the Ohh My Dog project.
