import type zhTW from './zh-TW'

// English catalog. Keep message keys aligned with zh-TW.ts.
export default {
  "common": {
    "labelSeparator": ":",
    "language": { "label": "Website language" },
    "skipToContent": "Skip to main content",
    "opensInNewTab": "(opens in a new tab)",
    "footer": "© {year} Fay Chung. Built with Vue 3 and TypeScript.",
    "backHome": "Back to home",
    "nav": {
      "home": "Home",
      "projects": "Projects",
      "experience": "Experience",
      "skills": "Skills",
      "contact": "Contact"
    },
    "navbar": {
      "mainNavigation": "Main navigation",
      "mobileNavigation": "Mobile navigation",
      "downloadResume": "Download Resume PDF",
      "downloadResumePdf": "Download resume PDF",
      "mobileDownloadResume": "Download resume (PDF)",
      "preparing": "Preparing…",
      "preparingResume": "Preparing resume…",
      "printFrameTitle": "Full resume print preview",
      "closeMenu": "Close menu",
      "openMenu": "Open menu"
    },
    "contact": {
      "label": "Copy email",
      "copyEmail": "Copy email address: {email}",
      "emailCopied": "Email address copied"
    },
    "theme": {
      "switchToLight": "Switch to light theme",
      "switchToDark": "Switch to dark theme"
    },
    "metadata": {
      "description": "Fay Chung — Senior Frontend Engineer with 4+ years of Vue 3, React, TypeScript, and Node.js product experience.",
      "homeTitle": "Fay Chung {'|'} Senior Frontend Engineer",
      "resumeTitle": "Full resume {'|'} Fay Chung",
      "notFoundTitle": "404 Page not found {'|'} Fay Chung"
    }
  },
  "hero": {
    "role": "Senior Frontend Engineer · Taipei Hybrid",
    "summary": "Over four years building modern frontend architecture (Vue 3 / React / TypeScript) with Node.js backend fundamentals—turning clear specifications and design systems into visible user outcomes.",
    "viewResume": "View full resume page",
    "spec": {
      "tenureLabel": "Tenure",
      "tenureValue": "2021–2026 · Senior FE",
      "stackLabel": "Core Stack",
      "stackValue": "Vue 3 · React · TypeScript · Node.js",
      "emailLabel": "Email",
      "modeLabel": "Work Mode",
      "modeValue": "Taipei Hybrid · Remote-ready"
    }
  },
  "projects": {
    "heading": "Selected Work & Projects",
    "switcherLabel": "Inspect featured work",
    "scratchTicketBoard": {
      "title": "Scratch Ticket Board",
      "badge": "Personal project · npm & GitHub",
      "shortMeta": "React · TypeScript · Node.js · Published on npm",
      "summary": "A read-only board for coding agent workflows that brings together series progress, dependencies, and decision tickets with satisfied prerequisites from local Markdown files.",
      "labels": {
        "features": "Features:",
        "stack": "Stack:",
        "outcome": "Delivery:",
        "npm": "npm package:",
        "github": "GitHub source:"
      },
      "features": "Supports search, status filters, and Traditional Chinese / English switching. Copy document paths or open tickets in VS Code; the tool never edits tickets, changes their state, or launches an agent.",
      "stack": "React, TypeScript, Node.js, Vite; tests built with Vitest and Playwright.",
      "outcome": "Published to npm with a CLI, ticket format documentation, and usage instructions.",
      "previewAlt": "Scratch Ticket Board in English: search and status filters, closed-ticket counts for each series, and document path copying.",
      "previewCaption": "Actual Scratch Ticket Board interface (English UI)",
      "openPreview": "View full-size screenshot"
    },
    "mountainDog": {
      "title": "Mountain Dog",
      "badge": "Personal project · Android",
      "shortMeta": "TypeScript · Vite · Capacitor · 4 days / 12 ADRs",
      "summary": "A solo-built Android game: type any text as food and feed a Bernese Mountain Dog until it grows as big as a mountain.",
      "period": "Nov 2026–present · In Google Play closed testing",
      "labels": {
        "approach": "Approach:",
        "stack": "Stack:",
        "outcome": "Outcome:",
        "link": "Game website:"
      },
      "approach": "I owned product definition, architecture decisions, and acceptance, and guided an AI coding agent with specs, tickets, and architecture decision records (ADRs).",
      "stack": "TypeScript, Vite, Capacitor (Android)",
      "outcome": "Went from first commit to a Google Play closed-test submission in 4 days; documented 12 architecture decisions.",
      "livePrompt": "Presented as a specification summary here; visit the game website to see live gameplay screens and full details.",
      "visitSite": "Visit Mountain Dog website for live screens"
    },
    "vue3Rebuild": {
      "title": "Vue 2 → Vue 3 Product Rebuild",
      "badge": "Production product · 3-FE team",
      "shortMeta": "Vue 3 · Pinia · RxJS · WebSocket · 2021–2026",
      "summary": "Contributed as one of three frontend engineers to rebuilding an existing Vue 2 website in Vue 3, implementing updated brand visuals and interactions and launching on schedule.",
      "readFull": "Read full work experience and collaboration breakdown"
    }
  },
  "experience": {
    "heading": "Experience",
    "employer": "Previous employer (name withheld)",
    "period": "Dec 2021–May 2026",
    "roles": "Frontend Engineer → Senior Frontend Engineer",
    "promotion": "Promoted during tenure",
    "projectTitle": "Product upgrade and Vue 3 rebuild",
    "projectSummary": "Contributed as one of three frontend engineers to rebuilding an existing Vue 2 website in Vue 3, retaining the established product architecture and implementing the design team’s updated brand visuals and interactions.",
    "outcome": "The new version launched on schedule.",
    "labels": {
      "delivery": "Feature delivery:",
      "requirements": "Requirements clarification:",
      "api": "API collaboration:",
      "verification": "Delivery verification:"
    },
    "delivery": "Built modular pages organized by feature, combining UI, user flows, and API integration for use in the site’s routing, and maintained shared components across pages. Used Pinia for state management, RxJS to handle asynchronous backend data updates, and WebSocket to receive real-time interaction messages.",
    "requirements": "Identified discrepancies between existing documentation, live product behavior, and updated designs. Agreed on the new flows and required components and APIs with the PM and designers, and updated outdated specifications.",
    "api": "Defined frontend data requirements and expected response structures, confirmed them with backend engineers, and integrated the APIs they implemented.",
    "verification": "Checked the implementation against Figma designs and verified cross-browser behavior, then handed it over to designers and QA for acceptance testing. Unit tests were defined jointly by the frontend team."
  },
  "skills": {
    "heading": "Skills in Practice",
    "subtitle": "Core technologies grounded in production delivery and shipped personal tools, supported by design-system collaboration.",
    "categories": {
      "frontend": {
        "title": "Core frontend ecosystem",
        "typescript": "TypeScript (strong type safety)",
        "browserCompatibility": "Handling browser differences"
      },
      "backend": {
        "title": "Backend and data",
        "websocket": "WebSocket real-time communication"
      },
      "design": {
        "title": "UI/UX and QA",
        "figma": "Figma collaboration",
        "responsive": "Responsive layouts (RWD)"
      }
    },
    "proof": {
      "heading": "Where each stack ships",
      "vueTitle": "Vue 2 → Vue 3 Product Rebuild",
      "vueDetail": "Built feature-based Vue 3 routes and shared components with Pinia state management, RxJS async streams, and WebSocket real-time updates.",
      "vueLink": "Read work experience",
      "toolTitle": "Scratch Ticket Board",
      "toolDetail": "Built a read-only local Markdown ticket board in React and TypeScript, paired with a Node.js CLI and HTTP server published on npm.",
      "toolLink": "Inspect project & screenshot",
      "appTitle": "Mountain Dog (Android)",
      "appDetail": "Shipped an Android text-feeding game with TypeScript, Vite, and Capacitor, guided by specs and 12 ADRs through Google Play closed testing.",
      "appLink": "Visit game website"
    },
    "beyond": {
      "heading": "Ongoing learning & additional experience",
      "uxCourse": "Google UX Design Certificate: in progress, studying UI/UX design to improve collaboration with designers.",
      "tauri": "Tauri: currently using it for a personal project in development.",
      "flutter": "Flutter: used on a project in my previous role.",
      "capacitor": "Capacitor: used for my personal project Mountain Dog (Android).",
      "python": "Python: my main language at university; used less in recent years."
    }
  },
  "contact": {
    "heading": "Contact & Availability",
    "lead": "Open to Senior Frontend Engineer opportunities—reach out directly by email or download the printable A4 resume.",
    "copyButton": "Copy email",
    "resumeLink": "Open full resume page (/resume)",
    "links": {
      "github": "Personal projects and code",
      "linkedin": "Professional experience and connections.",
      "cake": "Online resume and contact"
    },
    "conditions": {
      "locationLabel": "Location",
      "locationValue": "Taipei, Taiwan (no near-term relocation plans)",
      "modeLabel": "Work style",
      "modeValue": "Prefer hybrid work",
      "commuteLabel": "Commuting range",
      "commuteValue": "Locations in Greater Taipei accessible by public transport and bicycle",
      "remoteLabel": "Remote collaboration",
      "remoteValue": "Experienced in remote collaboration across locations and time zones"
    }
  },
  "resume": {
    "toolbar": {
      "print": "Print / Save as PDF"
    },
    "profile": {
      "title": "Senior Frontend Engineer",
      "summary": "Focused on modern frontend architecture (Vue 3 / React / TypeScript), with over four years of product development and cross-disciplinary collaboration experience. I value clear code architecture, user experience, and efficient communication."
    },
    "concise": {
      "location": "Taipei, Taiwan",
      "projectTitle": "Personal projects",
      "developmentTitle": "Learning and additional experience",
      "uxCourse": "Google UX Design Certificate: in progress, studying UI/UX design to improve collaboration with designers.",
      "tauri": "Currently using it for a personal project in development.",
      "flutter": "Used on a project in my previous role.",
      "workTitle": "Work preferences",
      "work": "No near-term relocation plans. I prefer hybrid work, with a commuting range covering locations in Greater Taipei accessible by public transport and bicycle.",
      "remoteExperience": "Experienced in remote collaboration with colleagues across locations and time zones."
    },
    "project": {
      "delivery": "Built feature-based pages combining UI, user flows, and API integration for use in the site’s routing, and maintained shared components. Used Pinia for state management, RxJS for asynchronous backend data updates, and WebSocket for real-time interaction messages.",
      "requirements": "Clarified discrepancies between documentation, live behavior, and updated designs with the PM and designers, agreed on the new flows, and updated outdated specifications.",
      "api": "Defined frontend data requirements and expected response structures, confirmed them with backend engineers, and integrated the APIs they implemented.",
      "verification": "Checked the UI against Figma designs and verified cross-browser behavior, then handed it over to designers and QA for acceptance testing."
    }
  },
  "notFound": {
    "title": "Page not found",
    "description": "Sorry, the page you're looking for doesn't exist or has moved. Check the URL or use the button below to return home."
  }
} satisfies typeof zhTW
