export const SITE_CONTENT = {
  brand: {
    name: 'PrathamBridge',
    shortTagline: 'Campus to Industry Engineering',
    isLogoPlaceholder: true,
    copyrightYear: new Date().getFullYear(),
  },

  // Populate official contact details here when finalized.
  contact: {
    email: '',
    phone: '',
    address: '',
    officeHours: '',
    socials: [],
  },

  navigation: [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Courses', path: '/courses' },
    { label: 'Placements', path: '/placements' },
    { label: 'Contact', path: '/contact' },
  ],

  hero: {
    eyebrow: 'Campus to Industry · Technical Training',
    headline: 'Practical Engineering Skills for College Students.',
    subheadline:
      'PrathamBridge bridges classroom computer science and real software roles through structured tracks in AI & ML, AI Agents, Software Development, Data Science, and Robotics.',
    primaryCta: { label: 'Explore All 22 Courses', to: '/courses' },
    secondaryCta: { label: 'Request Track Guidance', to: '#apply' },
    facts: [
      { label: 'Programs', value: '22 Structured Courses' },
      { label: 'Training Format', value: 'Live Labs & Capstones' },
      { label: 'Outcome Focus', value: 'GitHub Portfolio & Interview Prep' },
    ],
  },

  trustIntro: {
    eyebrow: 'Why PrathamBridge',
    title: 'Degree exams test syntax retention. Industry engineering demands working systems.',
    lead: 'Most students graduate knowing isolated textbook definitions without practice debugging APIs, structuring relational schemas, deploying ML models, or defending code in technical interviews.',
    bridgeRows: [
      {
        stage: 'Academic Classroom',
        focus: 'Memorized algorithms on paper & disconnected lab assignments',
        prathamApproach: 'Guided production builds with Git workflows, modular architecture, and testing.',
      },
      {
        stage: 'Applied Engineering',
        focus: 'Single-file scripts without error handling or database design',
        prathamApproach: 'Full-stack backends, SQL schemas, ML evaluation pipelines, and agent tooling.',
      },
      {
        stage: 'Technical Hiring',
        focus: 'Generic resumes with unverified project bullet points',
        prathamApproach: 'Documented repositories, DSA screening drills, and structured mock interviews.',
      },
    ],
  },

  platformShowcase: {
    eyebrow: 'Curriculum Workbench',
    title: 'What Students Learn, Code, and Build',
    description:
      'Inspect the hands-on tools, lecture structure, and engineering deliverables across each core focus area.',
    tabs: [
      {
        id: 'ai-ml',
        label: 'AI & ML',
        lectureFormat: 'Concept Briefing → Data Lab → Evaluation Review → Capstone',
        focusLabel: 'Applied Machine Learning & Evaluation',
        summary:
          'Students write Python data pipelines cleanly, compare supervised models, measure precision/recall tradeoffs, and expose inference endpoints.',
        activeBuild: 'Trained Classification Service + Validation Report',
        deliverables: [
          'Exploratory feature pipeline using NumPy and Pandas',
          'Cross-validated regression and classification models in Scikit-Learn',
          'Error analysis & confusion-matrix evaluation notebook',
        ],
        stack: ['Python', 'NumPy & Pandas', 'Scikit-Learn', 'FastAPI / REST', 'Git'],
      },
      {
        id: 'ai-agents',
        label: 'AI Agents',
        lectureFormat: 'Prompt Architecture → Tool Integration → Guardrails → Agent Build',
        focusLabel: 'Workflow Automation & Structured Tool Calling',
        summary:
          'Design deterministic multi-step AI workflows that validate inputs, invoke structured JSON APIs safely, handle retries, and log outputs.',
        activeBuild: 'Multi-Step Retrieval & API Automation Agent',
        deliverables: [
          'Structured schema validation for reliable tool execution',
          'Document chunking, retrieval pipeline, and citation checks',
          'Automated task runner with explicit error & fallback states',
        ],
        stack: ['Python / JS', 'JSON Schema', 'Tool APIs', 'Retrieval Logic', 'Automation'],
      },
      {
        id: 'software',
        label: 'Software Dev',
        lectureFormat: 'System Design → Guided Sprint → Code Review → Deployment',
        focusLabel: 'Full-Stack APIs, Databases & Accessible UIs',
        summary:
          'Connect clean browser components with backend REST APIs, input validation, authentication, and relational/NoSQL databases.',
        activeBuild: 'Java / MERN / Python Full-Stack Web Application',
        deliverables: [
          'Normalized database schema and parameterized queries',
          'Versioned REST endpoints with validation & status codes',
          'Responsive React or Angular UI with clean state flows',
        ],
        stack: ['Java / Spring', 'React & Node.js', 'Python / Django', 'SQL / MongoDB', 'Git'],
      },
      {
        id: 'data-science',
        label: 'Data Science',
        lectureFormat: 'SQL Drills → Cleaning Lab → Visual Analysis → Executive Brief',
        focusLabel: 'Analytical SQL, Data Hygiene & BI Reporting',
        summary:
          'Transform inconsistent raw datasets into clean analytical tables, write complex SQL aggregations, and communicate clear metric findings.',
        activeBuild: 'SQL Analytical Schema + Decision Dashboard',
        deliverables: [
          'Multi-table SQL joins, CTEs, and window-function queries',
          'Missing-value handling and anomaly audit scripts',
          'Interactive KPI report answering real operational questions',
        ],
        stack: ['SQL / RDBMS', 'Python & Pandas', 'Excel / Spreadsheets', 'Visualization', 'Statistics'],
      },
      {
        id: 'robotics',
        label: 'Robotics',
        lectureFormat: 'Logic Foundations → Control Loops → Hardware Simulation → System Test',
        focusLabel: 'Embedded Logic, Control Systems & Sensor Integration',
        summary:
          'Apply strong C programming and algorithmic thinking to real-time control logic, sensor state machines, and automated actuation sequences.',
        activeBuild: 'Deterministic Sensor-to-Control Simulation Loop',
        deliverables: [
          'Memory-safe state machine implemented cleanly in C',
          'Debounced sensor polling & fault-handling routines',
          'Structured system timing diagram and hardware test plan',
        ],
        stack: ['C Programming', 'Control State Machines', 'Sensor I/O', 'Debugging', 'System Design'],
      },
    ],
  },

  impactShowcase: {
    eyebrow: 'Program Structure & Cadence',
    title: 'Consistent Structure Across Every Cohort',
    description:
      'Every track follows a transparent, practice-first cadence rather than passive video playlists.',
    metrics: [
      {
        value: 22,
        suffix: '',
        label: 'Technical Courses',
        detail: 'FullStack, Frontend, Mobile, Basic CS, AI, Data & Specialized tracks',
      },
      {
        value: 5,
        suffix: '',
        label: 'Core Skill Pillars',
        detail: 'AI/ML, AI Agents, Software Dev, Data Science & Robotics',
      },
      {
        value: 4,
        suffix: '',
        label: 'Learning Phases',
        detail: 'Learn concepts → Build code → Practice DSA → Career Prep',
      },
      {
        value: 100,
        suffix: '%',
        label: 'Project-Driven Tracks',
        detail: 'Practical assignments and capstone deliverables in every track',
      },
    ],
    cadence: [
      {
        phase: 'Session Flow',
        text: 'Concise concept walkthroughs followed immediately by live code implementation rather than multi-hour slide decks.',
      },
      {
        phase: 'Code Review Standards',
        text: 'Assignments focus on readable naming, clean folder layouts, input validation, and Git commit discipline.',
      },
      {
        phase: 'Schedule & Batch Fit',
        text: 'Timings and track pacing are aligned with college semester schedules—shared clearly upon enquiry.',
      },
    ],
  },

  skillsShowcase: {
    eyebrow: 'Technical Disciplines',
    title: 'Five Core Engineering Domains',
    subtitle: 'Focused capabilities employers evaluate across internships and entry-level technical roles.',
    domains: [
      {
        id: 'ai-ml',
        tag: '01 · Machine Learning',
        title: 'Artificial Intelligence & ML',
        description:
          'Train, evaluate, and validate machine learning models cleanly using Python, NumPy, Pandas, and Scikit-Learn with disciplined metric interpretation.',
        tools: ['Python', 'NumPy & Pandas', 'Scikit-Learn', 'Evaluation'],
      },
      {
        id: 'ai-agents',
        tag: '02 · Automation Systems',
        title: 'AI Automation & AI Agents',
        description:
          'Architect reliable multi-step workflows that combine structured prompts, tool-calling APIs, validation schemas, and fallback error recovery.',
        tools: ['Agent Workflows', 'JSON Schemas', 'APIs & Webhooks', 'Guardrails'],
      },
      {
        id: 'software',
        tag: '03 · Production Engineering',
        title: 'Software Development',
        description:
          'Build end-to-end FullStack, Frontend, Mobile, and core CS applications across Java, Python, MERN/MEAN, React, Flutter, DSA, and RDBMS.',
        tools: ['Java / Python', 'MERN & MEAN', 'React & Flutter', 'DSA & RDBMS'],
      },
      {
        id: 'data',
        tag: '04 · Analytical Systems',
        title: 'Data Science & Analytics',
        description:
          'Turn unorganized datasets into normalized SQL queries, reproducible exploratory analyses, and legible visual business insights.',
        tools: ['Analytical SQL', 'Data Cleaning', 'Visualization', 'BI Reporting'],
      },
      {
        id: 'robotics',
        tag: '05 · Embedded & Control',
        title: 'Robotics & Automation',
        description:
          'Strengthen low-level C memory intuition, sensor state machines, deterministic control loops, and structured hardware-software interfacing.',
        tools: ['C Programming', 'State Machines', 'Control Loops', 'Debugging'],
      },
    ],
  },

  learningJourney: {
    eyebrow: 'Learning Methodology',
    title: 'Learn → Build → Practice → Industry Ready',
    subtitle: 'A four-stage progression connecting university concepts to independent software execution.',
    stages: [
      {
        step: '01',
        name: 'Learn',
        headline: 'Core Concepts Without Gaps',
        description:
          'Master computer science fundamentals, relational thinking, and engineering architecture before reaching for shortcuts.',
        outcome: 'Clear technical mental models',
      },
      {
        step: '02',
        name: 'Build',
        headline: 'Real Stack Implementation',
        description:
          'Convert every concept into working APIs, UIs, database schemas, and AI pipelines in organized Git repositories.',
        outcome: 'Documented codebase portfolio',
      },
      {
        step: '03',
        name: 'Practice',
        headline: 'DSA, SQL & Live Debugging',
        description:
          'Build speed and accuracy on data structures, SQL queries, edge cases, and root-cause bug fixing.',
        outcome: 'Technical assessment fluency',
      },
      {
        step: '04',
        name: 'Industry Ready',
        headline: 'Portfolio & Interview Defense',
        description:
          'Refine architecture READMEs, concise engineering resumes, and structured project explanations for technical rounds.',
        outcome: 'Confident interview communication',
      },
    ],
  },

  whyChooseUs: {
    eyebrow: 'Career & Industry Readiness',
    title: 'Real Preparation — Never Fake Guarantees',
    subtitle: 'Practical coaching grounded in what technical hiring managers actually inspect.',
    items: [
      {
        id: 'curriculum',
        title: '22 Structured Programs',
        description: 'Clear foundations in C, Core Java, DSA, and RDBMS leading into specialized FullStack, AI, Data, Mobile, and Cloud tracks.',
      },
      {
        id: 'projects',
        title: 'GitHub-Worthy Capstones',
        description: 'Replace toy calculator snippets with structured multi-file applications and clear README documentation.',
      },
      {
        id: 'career',
        title: 'Technical Interview Drills',
        description: 'Mock technical walkthroughs, DSA complexity reasoning, and project defense practice before campus or off-campus hiring.',
      },
    ],
  },

  placementPreview: {
    eyebrow: 'Career Support',
    title: 'Portfolio Coaching, Mock Interviews & Role Alignment',
    description:
      'We avoid inflated placement claims and focus strictly on verifiable coding fluency, clean project presentation, and structured interview practice.',
    points: [
      'DSA & SQL technical screening drills',
      'GitHub repository & README structure reviews',
      '1-on-1 project architecture mock Q&A',
      'Role-fit counselling across engineering tracks',
    ],
    ctaLabel: 'Explore Career Support',
    ctaTo: '/placements',
  },

  // Strictly non-fabricated: leave empty until verified student testimonials are supplied.
  testimonials: [],

  about: {
    eyebrow: 'About PrathamBridge',
    title: 'Bridging Academic Theory & Engineering Execution.',
    intro:
      'Structured technical education built to help college students transition into practical software, AI, and engineering careers.',
    story: {
      isPlaceholder: true,
      heading: 'Our Purpose',
      badge: 'DEV Placeholder — Pending Founder Story',
      paragraphs: [
        'PrathamBridge focuses on closing a practical gap in higher education: students learn degree fundamentals but need guided experience building real software and AI systems.',
        'We bring computer science foundations, full-stack web & mobile engineering, AI & automation, data workflows, and career preparation together in structured project tracks.',
      ],
    },
    mission: {
      label: 'Our Mission',
      text: 'Equip students with practical engineering habits, real projects, and career confidence.',
    },
    vision: {
      label: 'Our Vision',
      text: 'Make industry-standard technical training accessible to motivated students across campuses.',
    },
    philosophy: {
      heading: 'Educational Philosophy',
      principles: [
        {
          title: 'Depth Over Memorization',
          description: 'Understand how systems, queries, and algorithms work from first principles.',
        },
        {
          title: 'Learn by Building',
          description: 'Turn every concept into working code, APIs, and applied mini-projects.',
        },
        {
          title: 'Honest Guidance',
          description: 'Real hiring readiness built on skill and execution—never shortcuts.',
        },
      ],
    },
    bridgeComparison: {
      heading: 'Campus Theory vs. Industry Standard',
      rows: [
        {
          dimension: 'Code Quality',
          campus: 'Isolated lab snippets for exams',
          industry: 'Modular apps with Git, validation & clean structure',
        },
        {
          dimension: 'Tech Stack',
          campus: 'Disconnected theory subjects',
          industry: 'Connected UI, APIs, databases, AI & deployment',
        },
        {
          dimension: 'Problem Solving',
          campus: 'Rote memorization of answers',
          industry: 'Algorithmic reasoning & live debugging',
        },
        {
          dimension: 'Career Readiness',
          campus: 'Generic academic resumes',
          industry: 'Documented portfolios & interview fluency',
        },
      ],
    },
    methodology: [
      { step: '01', title: 'Core Lectures', detail: 'Clear sessions focused on practical foundations.' },
      { step: '02', title: 'Guided Labs', detail: 'Hands-on coding tasks after every topic.' },
      { step: '03', title: 'Capstone Builds', detail: 'End-to-end projects mirroring real workflows.' },
      { step: '04', title: 'Career Reviews', detail: 'Project walkthroughs and mock interview Q&A.' },
    ],
    team: {
      showPlaceholderNote: true,
      members: [],
    },
  },

  finalCta: {
    eyebrow: 'Next Step',
    title: 'Ready to Choose Your Engineering Track?',
    description:
      'Browse all 22 programs or submit an enquiry for honest guidance on prerequisites and upcoming batch schedules.',
    primaryCta: { label: 'Browse All Courses', to: '/courses' },
    secondaryCta: { label: 'Submit Enquiry', to: '/contact' },
  },

  footer: {
    companySummary:
      'Helping college students convert academic knowledge into verifiable projects, engineering habits, and career readiness.',
    quickLinks: [
      { label: 'Home', path: '/' },
      { label: 'About Us', path: '/about' },
      { label: 'Courses', path: '/courses' },
      { label: 'Placements', path: '/placements' },
      { label: 'Contact Us', path: '/contact' },
      { label: 'Privacy Policy', path: '/privacy-policy' },
    ],
    featuredTracks: [
      { label: 'FullStack Development', path: '/courses?category=FullStack+Development' },
      { label: 'Frontend Development', path: '/courses?category=Frontend+Development' },
      { label: 'Mobile Application', path: '/courses?category=Mobile+Application' },
      { label: 'Basic Courses & DSA', path: '/courses?category=Basic+Courses' },
      { label: 'AI, Data Science & DevOps', path: '/courses?category=Other+Specialized+Courses' },
    ],
  },
}
