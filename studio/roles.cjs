// Each entry generates a listing, a permanent job page and an application prompt.
module.exports = [
  {
    slug: "ui-ux-developer", title: "UI/UX Developer", team: "Design",
    intro: "Take a client workflow from a rough sketch to a responsive interface. You’ll design in Figma and write the front-end code that brings the design to life.",
    work: [
      "Watch how someone completes a task, map the steps and prototype a shorter path.",
      "Design and build reusable components with loading, empty, error and success states.",
      "Test layouts on real screens, check keyboard navigation and refine interactions with developers."
    ],
    skills: [
      "A portfolio that shows your design decisions and a working interface you helped build.",
      "Fluency in Figma, semantic HTML, CSS and JavaScript, including component-based development.",
      "An eye for typography and spacing, and the ability to test accessibility and explain trade-offs."
    ],
    prompt: "Share a before-and-after example of a flow you improved. What changed for the user?"
  },
  {
    slug: "full-stack-developer", title: "Full-Stack Developer", team: "Engineering",
    intro: "Build the web apps behind client operations, from the forms people use each day to the APIs and databases that keep their records consistent.",
    work: [
      "Turn a workflow such as quote approval into a data model, API and responsive user interface.",
      "Integrate third-party systems, enforce access rules and handle retries without creating duplicate records.",
      "Write automated tests, review pull requests and trace production problems from browser to database."
    ],
    skills: [
      "Experience shipping a web application using React or a similar framework and a server-side language.",
      "Working knowledge of SQL, HTTP, authentication and version control.",
      "Confidence debugging across layers and explaining deployment and rollback decisions."
    ],
    prompt: "Walk us through a feature you owned end to end. Where did it break, and how did you fix it?"
  },
  {
    slug: "ai-developer", title: "AI Developer", team: "Engineering",
    intro: "Build AI features that work with a client’s documents and tools. Help users find reliable answers, check the evidence and take action with appropriate oversight.",
    work: [
      "Build retrieval pipelines and tool integrations for tasks such as searching manuals and drafting replies.",
      "Define when the application should ask for clarification, cite a source or hand off to a person.",
      "Run repeatable evaluations for answer quality, latency and cost before releasing changes."
    ],
    skills: [
      "Practical Python or TypeScript experience with model APIs, structured outputs and asynchronous jobs.",
      "Experience with embeddings, search, retrieval quality and prompt evaluation.",
      "Sound judgment about permissions, sensitive data and failure modes in AI applications."
    ],
    prompt: "Describe an AI feature that gave unreliable results. How did you measure and improve it?"
  },
  {
    slug: "ml-specialist", title: "Machine Learning Specialist", team: "Engineering",
    intro: "Turn historical data into useful predictions. You’ll work with clients to choose a measurable outcome and own the experiments, validation and monitoring behind it.",
    work: [
      "Audit datasets for missing values, label quality and leakage before defining a baseline.",
      "Build reproducible training pipelines and compare models against the real cost of different errors.",
      "Partner with engineers to deploy inference, detect drift and decide when retraining is warranted."
    ],
    skills: [
      "Hands-on experience with Python, SQL and a machine learning toolkit such as scikit-learn or PyTorch.",
      "A solid grasp of statistics, validation strategies, calibration and error analysis.",
      "Ability to document experiments and explain model limitations to people making business decisions."
    ],
    prompt: "Describe a model you evaluated. Which metric did you choose and what did it miss?"
  },
  {
    slug: "product-manager", title: "Product Manager", team: "Product",
    intro: "Work with clients, designers and engineers to decide what to build first. Follow the product from the first interview through launch and measure whether it solved the original problem.",
    work: [
      "Interview people doing the work and document where time, information or decisions get lost.",
      "Set priorities, write acceptance criteria and agree on a release plan with the delivery team.",
      "Run demos, communicate scope changes and use feedback and adoption data to plan the next iteration."
    ],
    skills: [
      "Experience taking a digital product or major feature from discovery to launch.",
      "Clear writing and facilitation skills, including the ability to resolve competing priorities.",
      "Comfort interpreting usage data and discussing technical constraints with engineers."
    ],
    prompt: "Tell us about a feature you cut or postponed. What evidence shaped your decision?"
  },
  {
    slug: "sales-expert", title: "Sales Expert", team: "Sales",
    intro: "Find businesses that could benefit from custom software or AI. Lead the conversation from first contact to a signed scope and a clear handover to the delivery team.",
    work: [
      "Research potential clients, identify operational problems and write relevant outreach.",
      "Run discovery calls, qualify budget and timing, and bring in technical teammates to validate feasibility.",
      "Prepare proposals, handle objections and keep opportunity notes, forecasts and next steps up to date."
    ],
    skills: [
      "Experience in consultative B2B sales for software, technical services or a digital studio.",
      "Ability to explain technical work in business terms and discuss scope without overpromising.",
      "A disciplined approach to follow-ups, pipeline management and CRM records."
    ],
    prompt: "Describe a sale where discovery changed your proposal. How did the conversation turn out?"
  },
  {
    slug: "qa-engineer", title: "QA Engineer", team: "Engineering",
    intro: "Make releases safer across our websites, web apps and AI tools. Focus testing on the journeys that matter most to users and help the team catch regressions early.",
    work: [
      "Turn acceptance criteria into test cases covering common journeys, invalid inputs and recovery paths.",
      "Build automated browser and API checks for the most important flows and run them in CI.",
      "Reproduce issues across devices, document clear steps and verify fixes with the engineers responsible."
    ],
    skills: [
      "Experience testing responsive web apps with browser developer tools and an API client.",
      "Ability to write and maintain automated tests in Playwright, Cypress or a comparable framework.",
      "Judgment about release risk and a habit of writing precise, reproducible bug reports."
    ],
    prompt: "Describe a subtle bug you found. How did you reproduce it and prevent it from returning?"
  }
];
