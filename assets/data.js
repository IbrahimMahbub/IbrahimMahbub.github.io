/* Site content: blog posts, projects and service pages.
   Edit here, then run:  node _build/build.mjs
   Draft/demo copy — replace with your real projects and experience. */
window.IM_DATA = {
  "posts": [
    {
      "id": "what-is-agentic-software-development",
      "title": "What is agentic software development? A service designer’s guide",
      "cat": "Agentic AI",
      "date": "2026-11-18",
      "read": 9,
      "featured": true,
      "cover": [
        "flow",
        [
          "#120F22",
          "#2A1F5C",
          "#D4FF3A"
        ]
      ],
      "excerpt": "Agentic software development uses AI agents that plan, act and check their own work. Here is what it means, where it helps, and why designing the service around the agent matters as much as the model.",
      "body": [
        [
          "p",
          "<b>Agentic software development</b> is a way of building software where AI agents do more than autocomplete code. An agent is given a goal, plans the steps, uses tools — a code editor, a terminal, a test runner, an API — checks the result and adjusts until the goal is met or it needs a human."
        ],
        [
          "h",
          "Agentic vs. AI-assisted development"
        ],
        [
          "ul",
          [
            "<b>AI-assisted:</b> a developer asks for a snippet, reviews it and pastes it in. The human drives every step.",
            "<b>Agentic:</b> the developer describes an outcome (“add CSV export with tests”), and the agent breaks it down, edits files, runs tests and reports back for review.",
            "<b>Autonomous pipelines:</b> agents triggered by events — a failing build, a new issue — that open a pull request for a human to approve."
          ]
        ],
        [
          "h",
          "Why it is a service design problem"
        ],
        [
          "p",
          "An agent is a new actor inside your delivery process. Like any actor in a service blueprint it needs clear inputs, permissions, hand-offs and a way to escalate. Teams that treat agents as “faster autocomplete” get messy diffs; teams that design the workflow around them get reliable throughput."
        ],
        [
          "q",
          "Design the job, the guardrails and the hand-off — then pick the model."
        ],
        [
          "h",
          "A practical starting blueprint"
        ],
        [
          "ul",
          [
            "Start with well-bounded, testable tasks: tests, refactors, documentation, small features.",
            "Give agents the same context a new teammate would get: conventions, architecture notes, a definition of done.",
            "Keep a human approval step on anything that ships, and log what the agent did and why.",
            "Measure lead time, review effort and defect rate before and after — not just lines of code."
          ]
        ],
        [
          "note",
          "<b>In short:</b> agentic software development works best when it is designed as a service — with clear roles, checkpoints and feedback loops — not bolted on as a tool."
        ]
      ]
    },
    {
      "id": "designing-an-ai-driven-development-pipeline",
      "title": "Designing an AI-driven development pipeline, step by step",
      "cat": "AI pipelines",
      "date": "2026-11-05",
      "read": 8,
      "cover": [
        "bars",
        [
          "#0E1420",
          "#1B2B4A",
          "#D4FF3A"
        ]
      ],
      "excerpt": "From issue to production: where AI agents fit into a modern development pipeline, where humans must stay in the loop, and how to measure whether it actually helps.",
      "body": [
        [
          "p",
          "An <b>AI-driven development pipeline</b> connects AI models and agents to each stage of software delivery — planning, coding, testing, review, release and monitoring — so that routine work flows automatically and people focus on decisions."
        ],
        [
          "h",
          "Map the pipeline before you automate it"
        ],
        [
          "p",
          "I start with a simple service blueprint of the current delivery process: who does what, which tools they use, where work waits. The waits and the repeated manual steps are the best candidates for AI support."
        ],
        [
          "ul",
          [
            "<b>Plan:</b> AI drafts user stories and acceptance criteria from research notes.",
            "<b>Build:</b> coding agents implement well-scoped tickets on a branch.",
            "<b>Verify:</b> generated tests, static analysis and AI review comments run in CI.",
            "<b>Release:</b> human approval, then automated deployment.",
            "<b>Learn:</b> AI summarises errors, feedback and usage to feed the next plan."
          ]
        ],
        [
          "q",
          "Automate the waiting, not the deciding."
        ],
        [
          "h",
          "Guardrails that make it trustworthy"
        ],
        [
          "ul",
          [
            "Least-privilege access for agents, separate from human credentials.",
            "Every AI change goes through the same review and tests as human code.",
            "Clear ownership: a named person approves each merge.",
            "Explainability: the pipeline records why an agent made a change."
          ]
        ],
        [
          "h",
          "Measuring success"
        ],
        [
          "p",
          "Track DORA-style metrics — lead time, deployment frequency, change-failure rate, time to restore — plus review time per pull request. If review time balloons, the pipeline is shifting work, not removing it."
        ]
      ]
    },
    {
      "id": "process-design-vs-service-design",
      "title": "Process design vs. service design: what is the difference?",
      "cat": "Process design",
      "date": "2026-10-12",
      "read": 6,
      "cover": [
        "blueprint",
        [
          "#0F110C",
          "#1A1E12",
          "#8B7CFF"
        ]
      ],
      "excerpt": "Process design optimises how work gets done inside an organisation. Service design shapes the whole experience a customer has. You usually need both — here is how they fit together.",
      "body": [
        [
          "p",
          "<b>Process design</b> defines the sequence of activities, roles, rules and systems that produce an outcome inside an organisation. <b>Service design</b> looks at the whole service from the customer’s point of view — every touchpoint, channel and the backstage processes that support them."
        ],
        [
          "h",
          "Different questions"
        ],
        [
          "ul",
          [
            "<b>Process design asks:</b> how do we do this efficiently, consistently and with fewer errors?",
            "<b>Service design asks:</b> what does the person need, and how does every part of the organisation help deliver it?"
          ]
        ],
        [
          "p",
          "In a service blueprint, process design lives mostly below the line of visibility. Optimising a backstage process without looking at the customer journey can make the service worse — faster for staff, more confusing for customers."
        ],
        [
          "q",
          "A great process behind a confusing journey is still a bad service."
        ],
        [
          "h",
          "How I combine them"
        ],
        [
          "ul",
          [
            "Start with the journey and the moments that matter.",
            "Blueprint the backstage processes that support those moments.",
            "Redesign and automate processes where they block the journey — increasingly with AI agents.",
            "Measure both sides: customer outcomes and process efficiency."
          ]
        ]
      ]
    },
    {
      "id": "explainable-ai-is-a-ux-problem",
      "title": "Explainable AI is a UX problem, not just a model problem",
      "cat": "AI & UX",
      "date": "2026-10-28",
      "read": 8,
      "featured": false,
      "cover": [
        "net",
        [
          "#120F22",
          "#33268A",
          "#D4FF3A"
        ]
      ],
      "excerpt": "What I learned from my master’s thesis: users don’t want the maths behind a prediction — they want to know whether they can trust it, and what to do next.",
      "body": [
        [
          "p",
          "When I started my thesis on explainable AI at LUT University, I assumed the hard part would be technical: picking the right explanation method, computing feature importance, visualising it. It turned out that was the easy part. The hard part was figuring out what an explanation is <em>for</em>."
        ],
        [
          "h",
          "People ask three questions, not one"
        ],
        [
          "p",
          "Across interviews and usability sessions, participants rarely asked “how did the model calculate this?”. Instead, their questions clustered into three groups:"
        ],
        [
          "ul",
          [
            "<b>Should I trust this?</b> — confidence, track record, and whether a human has checked it.",
            "<b>Why me?</b> — which of <em>my</em> inputs mattered most, in plain language.",
            "<b>What can I change?</b> — actionable, counterfactual guidance: “if X were different, the outcome would be Y.”"
          ]
        ],
        [
          "q",
          "An explanation that can’t be acted on is just a more complicated “no”."
        ],
        [
          "h",
          "Design patterns that worked"
        ],
        [
          "p",
          "Progressive disclosure beat dashboards. A short, human sentence first; a ranked list of the top three factors second; the full model detail only on request. Showing confidence as a range rather than a single percentage reduced over-trust, and pairing every negative factor with one realistic next step made the experience feel fair rather than final."
        ],
        [
          "note",
          "<b>Try this:</b> before designing an AI feature, write the three questions above on a sticky note and check every screen against them."
        ],
        [
          "h",
          "Why this belongs to designers"
        ],
        [
          "p",
          "Explainability is usually treated as a model property. In practice it is a service property — it lives in copy, timing, layout, escalation paths and support scripts. That makes it squarely a service design problem, and one where designers who understand a bit of the underlying ML can have a huge impact."
        ]
      ]
    },
    {
      "id": "service-blueprints-for-developers",
      "title": "Service blueprints for developers: a practical starter",
      "cat": "Service design",
      "date": "2026-09-14",
      "read": 6,
      "cover": [
        "blueprint",
        [
          "#0F110C",
          "#1A1E12",
          "#D4FF3A"
        ]
      ],
      "excerpt": "Blueprints are often seen as a workshop artefact. Here’s how to make them the most useful technical document on your team.",
      "body": [
        [
          "p",
          "A service blueprint maps what the customer does, what they see, what happens behind the scenes and which systems support it. Developers often meet blueprints late — as a pretty poster from a workshop. That’s a missed opportunity."
        ],
        [
          "h",
          "Read it as a sequence diagram with feelings"
        ],
        [
          "p",
          "The backstage and support lanes are, essentially, your API calls, queues and admin tools. The line of visibility tells you which failures customers will notice. The customer lane tells you when latency actually matters."
        ],
        [
          "ul",
          [
            "Mark every arrow that crosses the line of visibility — those are your user-facing error states.",
            "Annotate support-lane steps with the system or endpoint that owns them.",
            "Highlight manual steps: they are tomorrow’s automation backlog."
          ]
        ],
        [
          "q",
          "If a step has no owner on the blueprint, it has no owner in production."
        ],
        [
          "h",
          "Keep it alive"
        ],
        [
          "p",
          "Store the blueprint next to the code, version it, and update it in the same pull request that changes the flow. A living blueprint becomes the onboarding document new team members actually read."
        ]
      ],
      "featured": false
    },
    {
      "id": "journey-map-to-react-component",
      "title": "From journey map to React component: closing the hand-off gap",
      "cat": "Development",
      "date": "2026-08-02",
      "read": 7,
      "cover": [
        "flow",
        [
          "#0E1420",
          "#1B2B4A",
          "#8B7CFF"
        ]
      ],
      "excerpt": "Designing and building the same product taught me where research insights get lost — and a few habits that keep them alive in code.",
      "body": [
        [
          "p",
          "As someone who designs and develops, I’ve sat on both sides of the hand-off. The biggest losses aren’t pixels — they’re the reasons behind decisions."
        ],
        [
          "h",
          "Name components after moments, not shapes"
        ],
        [
          "p",
          "<code>&lt;ReassuranceBanner&gt;</code> tells the next developer far more than <code>&lt;InfoBox&gt;</code>. When the name carries the journey moment, the intent survives refactors."
        ],
        [
          "ul",
          [
            "Link each epic to the journey stage it serves.",
            "Put research quotes in Storybook docs, next to the component.",
            "Encode states the research uncovered (empty, error, waiting) as first-class props."
          ]
        ],
        [
          "h",
          "Tokens are a contract"
        ],
        [
          "p",
          "Design tokens shared between Figma and Tailwind config remove a whole category of “close enough” bugs, and free up review time for what matters: does this still solve the user’s problem?"
        ]
      ],
      "featured": false
    },
    {
      "id": "remote-co-design-workshops",
      "title": "Running a remote co-design workshop people actually enjoy",
      "cat": "Research",
      "date": "2026-06-19",
      "read": 5,
      "cover": [
        "rings",
        [
          "#1A0F14",
          "#4A1530",
          "#FF6B3D"
        ]
      ],
      "excerpt": "Energy, structure and a great Miro board. My checklist after facilitating workshops across three countries and many time zones.",
      "body": [
        [
          "p",
          "Remote workshops fail for predictable reasons: too long, too abstract, too many tools. Here is the structure I keep coming back to."
        ],
        [
          "ul",
          [
            "90 minutes maximum, with a break at 45.",
            "One board, pre-built, with clear zones and example stickies.",
            "Silent individual work first, discussion second — it levels the playing field across cultures and seniority.",
            "Close with one concrete decision and an owner."
          ]
        ],
        [
          "q",
          "The best workshop output is a decision, not a board."
        ],
        [
          "p",
          "Working across Bangladeshi, Chinese and Finnish teams taught me that silence means different things in different places. Designing for asynchronous input before the call means quieter voices still shape the outcome."
        ]
      ],
      "featured": false
    },
    {
      "id": "design-tokens-in-practice",
      "title": "Design tokens in practice: lessons from freelance design systems",
      "cat": "Design systems",
      "date": "2026-04-30",
      "read": 6,
      "cover": [
        "ui",
        [
          "#ECEAE3",
          "#DCD9CF",
          "#D4FF3A"
        ],
        {
          "light": true
        }
      ],
      "excerpt": "Small teams need design systems too — just smaller ones. What I ship to freelance clients and why I start with tokens, not components.",
      "body": [
        [
          "p",
          "Over years of freelance work I’ve built many small design systems. The ones that survived after hand-off all had one thing in common: a tiny, well-named token layer."
        ],
        [
          "h",
          "Start with three layers"
        ],
        [
          "ul",
          [
            "<b>Primitives</b> — raw values: lime-400, space-4.",
            "<b>Semantic</b> — intent: color/accent, space/section.",
            "<b>Component</b> — only when truly needed: button/primary/bg."
          ]
        ],
        [
          "p",
          "Clients can rebrand by touching primitives, and developers rarely need to know they exist. Components come later, once real screens prove they repeat."
        ],
        [
          "note",
          "<b>Rule of thumb:</b> if a value appears three times, it becomes a token. If a pattern appears three times, it becomes a component."
        ]
      ],
      "featured": false
    },
    {
      "id": "designer-in-three-countries",
      "title": "Designing across Bangladesh, China and Finland",
      "cat": "Life",
      "date": "2026-02-11",
      "read": 4,
      "cover": [
        "waves",
        [
          "#0B1A1C",
          "#0F3A3F",
          "#D4FF3A"
        ]
      ],
      "excerpt": "Three education systems, three design cultures and one lesson: good services feel calm. Notes on what each place taught me.",
      "body": [
        [
          "p",
          "I studied graphic design in Dhaka, digital media technology in Chengdu and digital systems and service development in Lappeenranta and Lahti. Each place shaped how I design."
        ],
        [
          "ul",
          [
            "<b>Bangladesh</b> taught me craft and resourcefulness — doing a lot with very little.",
            "<b>China</b> taught me speed and the power of super-apps that bundle whole services together.",
            "<b>Finland</b> taught me calm: trustworthy public services, plain language and accessibility as a default."
          ]
        ],
        [
          "q",
          "The best services feel calm — even when the system behind them is complex."
        ],
        [
          "p",
          "That idea now sits at the centre of my work: absorb the complexity in the system so the person using it doesn’t have to."
        ]
      ],
      "featured": false
    }
  ],
  "works": [
    {
      "id": "explainable-ai",
      "title": "Explainable AI × UX",
      "cat": "research",
      "year": "2025",
      "role": "Researcher & designer",
      "client": "MSc thesis · LUT University",
      "dur": "6 months",
      "big": true,
      "cover": [
        "net",
        [
          "#120F22",
          "#33268A",
          "#D4FF3A"
        ]
      ],
      "summary": "How explanations shape trust: research on making AI decisions understandable to everyday users.",
      "challenge": "AI systems increasingly make decisions about people, but explanations are usually built for data scientists. The goal was to understand what everyday users need in order to trust — or appropriately question — an automated decision.",
      "approach": [
        "Literature review of XAI methods and trust in automation",
        "Semi-structured interviews and think-aloud usability sessions",
        "Prototyped three explanation patterns: textual, feature-ranking and counterfactual",
        "Compared perceived understanding, trust and actionability"
      ],
      "outcome": "Layered explanations — a plain-language summary first, ranked factors second, details on demand — were the most understood and the most trusted, and counterfactual “what can I change” guidance made decisions feel fairer.",
      "impact": [
        [
          "3",
          "explanation patterns tested"
        ],
        [
          "L1→L3",
          "progressive disclosure model"
        ],
        [
          "1",
          "design framework for XAI UX"
        ]
      ]
    },
    {
      "id": "service-blueprint",
      "title": "Service blueprint & journey system",
      "cat": "service",
      "year": "2024",
      "role": "Service designer",
      "client": "MSc studio project",
      "dur": "10 weeks",
      "cover": [
        "blueprint",
        [
          "#0F110C",
          "#1A1E12",
          "#D4FF3A"
        ]
      ],
      "summary": "Mapping customer lifecycles, frontstage and backstage actions to redesign a digital service end to end.",
      "challenge": "A digital service had grown touchpoint by touchpoint, with no shared picture of how the pieces connected — leading to drop-offs and repeated support contacts.",
      "approach": [
        "Stakeholder mapping and interviews across front-line and back-office roles",
        "Current-state journey map and service blueprint",
        "Co-design workshop to prioritise pain points",
        "Future-state blueprint with clear ownership per step"
      ],
      "outcome": "A shared, living blueprint that aligned design, development and support, plus a prioritised roadmap of fixes ordered by customer impact.",
      "impact": [
        [
          "4",
          "swimlanes mapped"
        ],
        [
          "12",
          "pain points prioritised"
        ],
        [
          "1",
          "future-state blueprint"
        ]
      ]
    },
    {
      "id": "design-systems",
      "title": "Design systems for global clients",
      "cat": "product",
      "year": "2018 — now",
      "role": "Product designer",
      "client": "Freelance · Fiverr",
      "dur": "Ongoing",
      "cover": [
        "ui",
        [
          "#ECEAE3",
          "#DCD9CF",
          "#D4FF3A"
        ],
        {
          "light": true
        }
      ],
      "summary": "Scalable component libraries and tokens that let small teams ship consistent web and mobile products.",
      "challenge": "Small teams often ship inconsistent UI because they lack a system — but a full enterprise design system is overkill.",
      "approach": [
        "Audit of existing screens and patterns",
        "Lean token layer: primitives → semantic → component",
        "Core component library in Figma with variants and documentation",
        "Developer hand-off with naming that matches code"
      ],
      "outcome": "Right-sized systems that teams could actually maintain, speeding up delivery and making rebrands a token change rather than a redesign.",
      "impact": [
        [
          "6+",
          "years of client work"
        ],
        [
          "3",
          "token layers"
        ],
        [
          "1",
          "source of truth for design + code"
        ]
      ]
    },
    {
      "id": "esports-identity",
      "title": "Esports stream identity & motion",
      "cat": "visual",
      "year": "2019 — 2023",
      "role": "Visual & motion designer",
      "client": "Streamers & esports teams",
      "dur": "Multiple projects",
      "cover": [
        "hex",
        [
          "#FF5A36",
          "#3B0E78",
          "#D4FF3A"
        ]
      ],
      "summary": "Overlays, mascot logos and motion graphics for streamers and esports teams worldwide.",
      "challenge": "Streamers need bold, recognisable identities that work at tiny sizes, move well on screen and stay readable over chaotic gameplay.",
      "approach": [
        "Mascot and logo exploration with strong silhouettes",
        "Overlay systems: alerts, panels, scenes and transitions",
        "Motion design in After Effects with lightweight exports",
        "Brand packs for social and merch"
      ],
      "outcome": "Cohesive stream identities that clients reused across platforms, with motion kits they could update themselves.",
      "impact": [
        [
          "100+",
          "graphics delivered"
        ],
        [
          "L2",
          "Fiverr seller level"
        ],
        [
          "4",
          "continents of clients"
        ]
      ]
    },
    {
      "id": "student-onboarding",
      "title": "International student onboarding journey",
      "cat": "service",
      "year": "2024",
      "role": "Service designer",
      "client": "University course project",
      "dur": "8 weeks",
      "big": true,
      "cover": [
        "waves",
        [
          "#0B1A1C",
          "#0F3A3F",
          "#D4FF3A"
        ]
      ],
      "summary": "Redesigning the first 30 days for international students — from residence permit to first lecture.",
      "challenge": "New international students juggle permits, housing, banking and enrolment across many disconnected services, often before they even arrive.",
      "approach": [
        "Diary study with recently arrived students",
        "Journey map of the first 30 days",
        "Touchpoint analysis across university and city services",
        "Prototype of a single “arrival checklist” service"
      ],
      "outcome": "A concept for one personalised checklist that sequences tasks and explains why each matters — tested with students and praised for reducing anxiety.",
      "impact": [
        [
          "30",
          "days mapped"
        ],
        [
          "9",
          "services connected"
        ],
        [
          "1",
          "arrival checklist concept"
        ]
      ]
    },
    {
      "id": "checkout-usability",
      "title": "E-commerce checkout usability study",
      "cat": "research",
      "year": "2023",
      "role": "UX researcher",
      "client": "Freelance client",
      "dur": "4 weeks",
      "cover": [
        "bars",
        [
          "#16161A",
          "#24242B",
          "#D4FF3A"
        ]
      ],
      "summary": "Finding why shoppers abandoned at payment — and fixing it with small, testable changes.",
      "challenge": "Cart abandonment was high at the final payment step, but analytics alone couldn’t say why.",
      "approach": [
        "Funnel analysis to locate drop-off",
        "Moderated usability tests with target customers",
        "Heuristic review of the checkout flow",
        "Rapid prototypes of fixes for re-testing"
      ],
      "outcome": "Surprise costs and a forced account creation were the main blockers. Guest checkout and upfront shipping costs were recommended and validated in follow-up tests.",
      "impact": [
        [
          "5",
          "usability sessions"
        ],
        [
          "2",
          "critical blockers found"
        ],
        [
          "3",
          "validated fixes"
        ]
      ]
    },
    {
      "id": "fitness-app",
      "title": "Habit & fitness mobile app UI",
      "cat": "product",
      "year": "2022",
      "role": "UI/UX designer",
      "client": "Startup client",
      "dur": "6 weeks",
      "cover": [
        "rings",
        [
          "#101418",
          "#1D2A33",
          "#D4FF3A"
        ]
      ],
      "summary": "A calm, motivating mobile experience for building small daily habits.",
      "challenge": "Most fitness apps overwhelm beginners with data. The client wanted something encouraging rather than judgemental.",
      "approach": [
        "User interviews with fitness beginners",
        "Information architecture and user flows",
        "High-fidelity UI and interactive prototype",
        "Micro-interactions for streaks and progress"
      ],
      "outcome": "A friendly, ring-based progress model and a lightweight design system handed off to the client’s developers.",
      "impact": [
        [
          "40+",
          "screens designed"
        ],
        [
          "1",
          "interactive prototype"
        ],
        [
          "iOS + Android",
          "cross-platform"
        ]
      ]
    },
    {
      "id": "task-flow-app",
      "title": "Task-flow web app — React & Node",
      "cat": "dev",
      "year": "2024",
      "role": "Full-stack developer",
      "client": "MSc course project",
      "dur": "12 weeks",
      "cover": [
        "flow",
        [
          "#0E1420",
          "#1B2B4A",
          "#8B7CFF"
        ]
      ],
      "summary": "Designed and built a team task manager end to end — from user flows to a deployed React and Express app.",
      "challenge": "Build a usable, accessible task manager as a small team, under agile sprints, with real users testing each iteration.",
      "approach": [
        "User flows and wireframes in Figma",
        "React front end with Tailwind CSS",
        "Node/Express REST API with MongoDB",
        "Sprint reviews with usability testing"
      ],
      "outcome": "A working, responsive web app delivered on schedule, with design tokens shared between Figma and Tailwind.",
      "impact": [
        [
          "6",
          "sprints"
        ],
        [
          "React · Node",
          "full stack"
        ],
        [
          "WCAG",
          "accessibility checks"
        ]
      ]
    },
    {
      "id": "ml-dashboard",
      "title": "Data-intensive systems dashboard",
      "cat": "dev",
      "year": "2025",
      "role": "Designer & developer",
      "client": "MSc course project",
      "dur": "8 weeks",
      "cover": [
        "bars",
        [
          "#120F22",
          "#2A1F5C",
          "#8B7CFF"
        ]
      ],
      "summary": "Making a machine-learning pipeline understandable to non-technical stakeholders.",
      "challenge": "Stakeholders could not see what the ML pipeline was doing, so they did not trust its results.",
      "approach": [
        "Stakeholder interviews about decisions they need to make",
        "Python data processing and model metrics",
        "Dashboard prototype with plain-language summaries",
        "Iteration with stakeholders"
      ],
      "outcome": "A dashboard that leads with decisions and confidence, not raw metrics — applying lessons from my explainable-AI research.",
      "impact": [
        [
          "Python",
          "data pipeline"
        ],
        [
          "3",
          "stakeholder groups"
        ],
        [
          "1",
          "decision-first dashboard"
        ]
      ]
    },
    {
      "id": "cream-fudge-brand",
      "title": "Café brand & social campaigns",
      "cat": "visual",
      "year": "2017 — 2018",
      "role": "Graphic designer",
      "client": "Cream & Fudge, Dhaka",
      "dur": "1 year",
      "cover": [
        "type",
        [
          "#F2E6D8",
          "#E8D2BC",
          "#FF6B3D"
        ],
        {
          "light": true,
          "word": "Cf"
        }
      ],
      "summary": "Branding materials, promotions and social media content for a growing café brand.",
      "challenge": "Grow brand awareness and footfall with a small budget and a fast-moving social calendar.",
      "approach": [
        "Brand materials: menus, packaging and in-store print",
        "Social content calendar and campaign design",
        "Customer surveys to guide promotions",
        "Performance tracking of online campaigns"
      ],
      "outcome": "A consistent visual identity across print and social, and campaigns informed by real customer feedback.",
      "impact": [
        [
          "1",
          "year in-house"
        ],
        [
          "50+",
          "campaign assets"
        ],
        [
          "Print + social",
          "one identity"
        ]
      ]
    },
    {
      "id": "stream-overlay-kit",
      "title": "Animated stream overlay kit",
      "cat": "visual",
      "year": "2021",
      "role": "Motion designer",
      "client": "Freelance",
      "dur": "3 weeks",
      "cover": [
        "hex",
        [
          "#0E2A1E",
          "#0A0A0B",
          "#D4FF3A"
        ],
        {
          "glyph": "star"
        }
      ],
      "summary": "A modular, animated overlay kit — alerts, scene transitions and panels — designed to be edited without After Effects.",
      "challenge": "Streamers wanted premium animations without needing motion design skills to update them.",
      "approach": [
        "Modular layout system for scenes",
        "Lottie and WebM exports for lightweight playback",
        "Editable text layers and colour presets",
        "Setup guide for OBS and Streamlabs"
      ],
      "outcome": "A reusable kit the client could re-theme in minutes.",
      "impact": [
        [
          "12",
          "animated elements"
        ],
        [
          "Lottie",
          "lightweight motion"
        ],
        [
          "5 min",
          "to re-theme"
        ]
      ]
    },
    {
      "id": "healthcare-booking",
      "title": "Healthcare appointment service concept",
      "cat": "service",
      "year": "2025",
      "role": "Service & UX designer",
      "client": "Concept project",
      "dur": "6 weeks",
      "big": true,
      "cover": [
        "blueprint",
        [
          "#0A1622",
          "#123049",
          "#8B7CFF"
        ]
      ],
      "summary": "Simplifying booking and rebooking for patients, while reducing manual work for clinic staff.",
      "challenge": "Patients phoned to book or change appointments, creating queues — and staff re-entered the same data in multiple systems.",
      "approach": [
        "Shadowing and interviews with clinic staff",
        "Patient journey map and service blueprint",
        "Accessible booking flow prototype",
        "Backstage automation opportunities"
      ],
      "outcome": "A concept that makes self-service booking the easy path while keeping a human fallback, and removes duplicate data entry backstage.",
      "impact": [
        [
          "2",
          "user groups served"
        ],
        [
          "4",
          "manual steps removed"
        ],
        [
          "AA",
          "accessibility target"
        ]
      ]
    }
  ],
  "workCats": {
    "all": "All work",
    "service": "Service design",
    "research": "UX research",
    "product": "Product & UI",
    "dev": "Development",
    "visual": "Visual & motion"
  },
  "services": [
    {
      "id": "service-design",
      "icon": "i-journey",
      "short": "Service design",
      "title": "Service Design Consultant in Finland",
      "metaTitle": "Service Design Consultant in Finland | Ibrahim Mahbub",
      "metaDesc": "Service design in Finland: journey mapping, service blueprints, co-design workshops and research that connect customer experience with the processes behind it.",
      "h1": "Service design that connects <span class=\"serif\">people and systems.</span>",
      "lede": "I help organisations in Finland and beyond understand their customers end to end and redesign services across every touchpoint — front stage and backstage.",
      "what": "Service design is the practice of planning and organising people, processes, technology and touchpoints so a service is useful, usable and efficient for the people who use it and the people who deliver it. With an MSc in Digital Systems and Service Development from LUT University, I combine research and blueprinting with the technical understanding to make the result buildable.",
      "deliverables": [
        [
          "Customer journey maps",
          "Evidence-based maps of what people do, think and feel across channels."
        ],
        [
          "Service blueprints",
          "Front stage, backstage and support processes on one page, with owners."
        ],
        [
          "Co-design workshops",
          "Facilitated sessions that turn stakeholder knowledge into decisions."
        ],
        [
          "Service concepts & prototypes",
          "Testable prototypes of the future service, not just slides."
        ]
      ],
      "steps": [
        [
          "Discover",
          "Interviews, observation and stakeholder mapping."
        ],
        [
          "Define",
          "Journey maps, blueprints and prioritised opportunities."
        ],
        [
          "Design",
          "Co-created concepts and prototypes, tested with users."
        ],
        [
          "Deliver",
          "Hand-off to development with clear ownership and metrics."
        ]
      ],
      "faqs": [
        [
          "What does a service designer do?",
          "A service designer researches how a service really works for customers and staff, maps it end to end, and redesigns it so the experience and the underlying processes work together."
        ],
        [
          "How is service design different from UX design?",
          "UX design usually focuses on a single digital product. Service design covers the whole service — every channel, touchpoint and the backstage processes and systems behind them."
        ],
        [
          "Do you work with organisations outside Finland?",
          "Yes. I am based in Lahti, Finland and work remotely with international teams, as I have done with clients since 2018."
        ]
      ],
      "related": [
        "service-blueprints-for-developers",
        "process-design-vs-service-design"
      ],
      "relatedWork": [
        "service-blueprint",
        "student-onboarding"
      ]
    },
    {
      "id": "service-development",
      "icon": "i-code",
      "short": "Service development",
      "title": "Digital Service Development",
      "metaTitle": "Digital Service Development — Design to Code | Ibrahim Mahbub",
      "metaDesc": "Digital service development from research to a working product: service design, UX and full-stack React and Node development delivered by one designer-developer.",
      "h1": "Service development, from <span class=\"serif\">insight to production.</span>",
      "lede": "Most service projects stall between the blueprint and the build. I design and develop digital services end to end, so research insights survive all the way to working software.",
      "what": "Digital service development is the process of turning a service concept into a working digital product — and continuously improving it. I bring service design, UX and full-stack development (React, Node/Express, Tailwind, MySQL and MongoDB) together, so the same person who understands the customer also writes the code.",
      "deliverables": [
        [
          "Service roadmap",
          "A prioritised plan linking customer outcomes to features and releases."
        ],
        [
          "Design system",
          "Tokens and components shared between Figma and code."
        ],
        [
          "Working software",
          "Responsive, accessible web applications in React and Node."
        ],
        [
          "Measurement plan",
          "Metrics and feedback loops so the service keeps improving."
        ]
      ],
      "steps": [
        [
          "Frame",
          "Define the service outcome, users and constraints."
        ],
        [
          "Prototype",
          "Validate the riskiest assumptions with users first."
        ],
        [
          "Build",
          "Develop in short agile iterations with real feedback."
        ],
        [
          "Improve",
          "Measure, learn and iterate after launch."
        ]
      ],
      "faqs": [
        [
          "What is service development?",
          "Service development is the end-to-end process of creating and improving a service — from understanding needs and designing the concept to building, launching and iterating on it."
        ],
        [
          "Which technologies do you use?",
          "Mainly React, Node.js/Express, Tailwind CSS, Python, MySQL and MongoDB, with Figma for design and design systems."
        ],
        [
          "Can you join an existing team?",
          "Yes. I can work as the bridge between design and development inside an existing product team."
        ]
      ],
      "related": [
        "journey-map-to-react-component",
        "design-tokens-in-practice"
      ],
      "relatedWork": [
        "task-flow-app",
        "design-systems"
      ]
    },
    {
      "id": "agentic-software-development",
      "icon": "i-agent",
      "short": "Agentic software development",
      "title": "Agentic Software Development",
      "metaTitle": "Agentic Software Development & AI Agents | Ibrahim Mahbub",
      "metaDesc": "Agentic software development: designing and building AI agent workflows that plan, code, test and hand off safely — with human oversight, guardrails and explainability.",
      "h1": "Agentic software development, <span class=\"serif\">designed to be trusted.</span>",
      "lede": "AI agents can plan, write and test code — but only when the workflow around them is designed well. I design and build agentic development workflows with clear roles, guardrails and human checkpoints.",
      "what": "Agentic software development uses AI agents that take a goal, break it into steps, use tools such as editors, terminals and test runners, and verify their own results. My background in service design and explainable AI means I focus on what makes agents useful in practice: well-scoped tasks, the right context, transparent decisions and a clean hand-off to people.",
      "deliverables": [
        [
          "Agent workflow blueprint",
          "Where agents fit in your delivery process, what they may do and who approves."
        ],
        [
          "Agent context & guardrails",
          "Conventions, permissions and definitions of done that agents follow."
        ],
        [
          "Prototype agents",
          "Working agents for well-bounded tasks such as tests, refactors and docs."
        ],
        [
          "Evaluation",
          "Metrics for quality, review effort and lead time before and after."
        ]
      ],
      "steps": [
        [
          "Assess",
          "Find repetitive, testable work suited to agents."
        ],
        [
          "Design",
          "Blueprint the human–agent workflow and guardrails."
        ],
        [
          "Pilot",
          "Run agents on real tasks with full review."
        ],
        [
          "Scale",
          "Expand to more tasks once metrics prove the value."
        ]
      ],
      "faqs": [
        [
          "What is agentic software development?",
          "It is a way of building software where AI agents plan and carry out multi-step development tasks — editing code, running tests and reporting results — while humans set goals and approve changes."
        ],
        [
          "Is agentic development safe for production code?",
          "It can be, with guardrails: limited permissions, the same tests and code review as human changes, logged actions and a named person approving each merge."
        ],
        [
          "Where should a team start?",
          "Start with bounded, testable tasks — writing tests, refactoring, documentation or small features — and measure review effort and defects before expanding."
        ]
      ],
      "related": [
        "what-is-agentic-software-development",
        "designing-an-ai-driven-development-pipeline"
      ],
      "relatedWork": [
        "ml-dashboard",
        "task-flow-app"
      ]
    },
    {
      "id": "ai-driven-development-pipelines",
      "icon": "i-pipeline",
      "short": "AI-driven development pipelines",
      "title": "AI-Driven Development Pipelines",
      "metaTitle": "AI-Driven Development Pipeline Design | Ibrahim Mahbub",
      "metaDesc": "Design an AI-driven development pipeline: AI agents across planning, coding, testing, review and release — with human approval, explainability and measurable delivery gains.",
      "h1": "AI-driven development pipelines that <span class=\"serif\">ship faster, safely.</span>",
      "lede": "I map your delivery process and design where AI should help — from planning and coding to testing, review and release — so work flows faster without losing control or quality.",
      "what": "An AI-driven development pipeline connects AI models and agents to each stage of the software lifecycle. Instead of adding AI tools at random, I blueprint the whole pipeline first, automate the waiting and the repetitive work, and keep people in charge of decisions. The result is a pipeline that is faster, explainable and measurable.",
      "deliverables": [
        [
          "Pipeline blueprint",
          "Current and future-state map of your delivery process with AI touchpoints."
        ],
        [
          "CI/CD integration plan",
          "Where AI review, test generation and summaries plug into your tooling."
        ],
        [
          "Governance model",
          "Permissions, approvals and audit trails for AI-made changes."
        ],
        [
          "Metrics dashboard",
          "Lead time, deployment frequency, change-failure rate and review effort."
        ]
      ],
      "steps": [
        [
          "Map",
          "Blueprint the current pipeline and find bottlenecks."
        ],
        [
          "Prioritise",
          "Pick the stages where AI adds the most value."
        ],
        [
          "Integrate",
          "Connect agents and AI checks to CI/CD with guardrails."
        ],
        [
          "Measure",
          "Compare delivery metrics and tune the pipeline."
        ]
      ],
      "faqs": [
        [
          "What is an AI-driven development pipeline?",
          "It is a software delivery pipeline in which AI models and agents support planning, coding, testing, review, release and monitoring, while humans approve key decisions."
        ],
        [
          "Will AI replace code review?",
          "No. AI review is a first pass that catches routine issues. A named person still reviews and approves what ships."
        ],
        [
          "How do you measure whether it works?",
          "With delivery metrics such as lead time, deployment frequency, change-failure rate and time to restore, plus review time per pull request."
        ]
      ],
      "related": [
        "designing-an-ai-driven-development-pipeline",
        "what-is-agentic-software-development"
      ],
      "relatedWork": [
        "ml-dashboard",
        "explainable-ai"
      ]
    },
    {
      "id": "process-design",
      "icon": "i-process",
      "short": "Process design",
      "title": "Process Design & Automation",
      "metaTitle": "Process Design & Business Process Automation | Ibrahim Mahbub",
      "metaDesc": "Process design and automation that start from the customer journey: map, simplify and automate backstage processes — including with AI — without breaking the service.",
      "h1": "Process design that makes the <span class=\"serif\">whole service</span> work.",
      "lede": "I map how work really happens behind your service, remove the friction and automate what should be automated — always checked against the customer journey it supports.",
      "what": "Process design defines the activities, roles, rules and systems that produce an outcome. I approach it through service design: start from the customer journey, blueprint the backstage processes that support it, then simplify, standardise and automate — increasingly with AI agents — where it improves both the customer experience and the work of staff.",
      "deliverables": [
        [
          "Process maps",
          "Clear current and future-state maps with owners, inputs and outputs."
        ],
        [
          "Automation opportunities",
          "Prioritised list of manual steps to remove or automate."
        ],
        [
          "Future-state blueprint",
          "How redesigned processes support each customer touchpoint."
        ],
        [
          "Implementation support",
          "Prototypes, tooling and hand-off so changes actually land."
        ]
      ],
      "steps": [
        [
          "Observe",
          "Shadow staff and trace real cases end to end."
        ],
        [
          "Map",
          "Document the process and its pain points."
        ],
        [
          "Redesign",
          "Simplify, then automate where it helps."
        ],
        [
          "Embed",
          "Roll out with training, ownership and metrics."
        ]
      ],
      "faqs": [
        [
          "What is process design?",
          "Process design is the work of defining how a set of activities, roles and systems produce an outcome — and improving it so it is efficient, consistent and easy to follow."
        ],
        [
          "How is process design different from service design?",
          "Process design optimises how work is done inside an organisation; service design looks at the whole service from the customer’s perspective. I use both together."
        ],
        [
          "Can AI automate business processes?",
          "Yes, for many repetitive, rule-based or document-heavy steps. The key is designing the hand-offs and approvals so people stay in control of decisions."
        ]
      ],
      "related": [
        "process-design-vs-service-design",
        "service-blueprints-for-developers"
      ],
      "relatedWork": [
        "healthcare-booking",
        "service-blueprint"
      ]
    }
  ]
};
