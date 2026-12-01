export const SITE_CONTENT = {
  brand: {
    name: 'PrathamBridge',
    shortTagline: 'Campus to Industry Engineering',
    isLogoPlaceholder: true,
    copyrightYear: new Date().getFullYear(),
  },

  // Sample contact info supplied temporarily until final client details are provided.
  contact: {
    isSample: true,
    sampleNotice: 'Sample contact details shown while official details are finalized.',
    email: 'admissions@prathambridge.example',
    phone: '+91 98000 00000',
    address: 'Sample Innovation Hub, Tech Corridor',
    officeHours: 'Mon – Sat · 10:00 AM – 6:30 PM IST (Sample)',
    socials: [
      { label: 'LinkedIn', href: '#social-placeholder-linkedin', isPlaceholder: true },
      { label: 'GitHub', href: '#social-placeholder-github', isPlaceholder: true },
      { label: 'YouTube', href: '#social-placeholder-youtube', isPlaceholder: true },
    ],
  },

  navigation: [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Courses', path: '/courses' },
    { label: 'Placements', path: '/placements' },
    { label: 'Contact', path: '/contact' },
  ],

  hero: {
    eyebrow: 'Campus to Industry Tech Training',
    headline: 'From Campus Theory to Industry Skills.',
    subheadline:
      'Practical courses, real-world projects, and interview prep built to make college students job-ready.',
    primaryCta: { label: 'Explore Courses', to: '/courses' },
    secondaryCta: { label: 'Apply Now', to: '/contact' },
    corePillars: ['22 Tech Tracks', 'Hands-On Projects', 'Career Readiness'],
  },

  trustIntro: {
    eyebrow: 'Why PrathamBridge',
    title: 'Bridging Campus Learning & Industry Requirements.',
    lead: 'Degrees teach theory. Industry hires for execution. We turn classroom foundations into production engineering confidence.',
    highlights: [
      {
        label: 'Who It Helps',
        text: 'College students and graduates stepping into tech careers.',
      },
      {
        label: 'How You Learn',
        text: 'Structured labs, real projects, and clean engineering workflows.',
      },
      {
        label: 'Career Focus',
        text: 'Portfolio builds, DSA reasoning, and interview practice.',
      },
    ],
  },

  learningJourney: {
    eyebrow: 'How It Works',
    title: 'Learn → Build → Practice → Industry Ready',
    subtitle: 'Four clear stages from core concepts to confident execution.',
    stages: [
      {
        step: '01',
        name: 'Learn',
        headline: 'Core Concepts First',
        description:
          'Master language fundamentals and clean architecture without skipping the why.',
        outcome: 'Strong technical fundamentals',
      },
      {
        step: '02',
        name: 'Build',
        headline: 'Real Stack Projects',
        description:
          'Apply each module immediately by building APIs, UIs, databases, and apps.',
        outcome: 'Verified GitHub repositories',
      },
      {
        step: '03',
        name: 'Practice',
        headline: 'DSA & Debugging Drills',
        description:
          'Sharpen algorithmic thinking, SQL fluency, and problem solving under pressure.',
        outcome: 'Technical assessment fluency',
      },
      {
        step: '04',
        name: 'Industry Ready',
        headline: 'Portfolio & Interviews',
        description:
          'Polish your capstone, resume, and project walkthroughs for real interviews.',
        outcome: 'Job-ready engineering confidence',
      },
    ],
  },

  whyChooseUs: {
    eyebrow: 'Why Choose Us',
    title: 'Built for Real Engineering Expectations',
    subtitle: 'Focused training built around practical output.',
    items: [
      {
        id: 'curriculum',
        title: 'Industry-Aligned Stacks',
        description: 'Courses map directly to Java, MERN, Python, Data, Cloud & Core CS.',
        tag: 'Relevance',
      },
      {
        id: 'projects',
        title: 'Project-First Learning',
        description: 'Graduate with real builds and assignments—not just certificates.',
        tag: 'Execution',
      },
      {
        id: 'hands-on',
        title: 'Hands-On Labs',
        description: 'Write, debug, query, and connect live services across every module.',
        tag: 'Practice',
      },
      {
        id: 'pathways',
        title: 'Clear Pathways',
        description: 'Start from Basic CS & DSA or jump straight into FullStack & Specialized tracks.',
        tag: 'Structure',
      },
      {
        id: 'career',
        title: 'Career Preparation',
        description: 'Resume reviews, portfolio guidance, and mock interview practice.',
        tag: 'Readiness',
      },
    ],
  },

  placementPreview: {
    eyebrow: 'Placement Support',
    title: 'Turn Technical Skill Into Interview Confidence',
    description:
      'Focused technical interview prep, portfolio coaching, and honest career guidance—with zero inflated claims.',
    points: [
      'DSA & core engineering interview drills',
      'GitHub & capstone portfolio coaching',
      'Mock technical interviews & feedback',
      'Guided role & career pathway clarity',
    ],
    ctaLabel: 'Explore Placement Support',
    ctaTo: '/placements',
  },

  about: {
    eyebrow: 'About PrathamBridge',
    title: 'Closing the Gap Between Campus & Industry.',
    intro:
      'Practical technical education designed to turn college students into confident, project-ready engineers.',
    story: {
      isPlaceholder: true,
      heading: 'Our Story',
      badge: 'Story Placeholder — Pending Founder Narrative',
      paragraphs: [
        '[Placeholder] PrathamBridge started with one clear insight: capable students learn degree theory but rarely get guided practice building real software systems.',
        '[Placeholder] We unify CS fundamentals, modern development stacks, and career prep into clear, hands-on learning tracks.',
      ],
    },
    mission: {
      label: 'Our Mission',
      text: 'Equip students with practical engineering habits, real projects, and career confidence.',
    },
    vision: {
      label: 'Our Vision',
      text: 'Make industry-standard technical training accessible to motivated students across every campus.',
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
          industry: 'Connected UI, APIs, databases & deployment',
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
      {
        step: '01',
        title: 'Core Lectures',
        detail: 'Clear sessions focused on practical foundations.',
      },
      {
        step: '02',
        title: 'Guided Labs',
        detail: 'Hands-on coding tasks after every topic.',
      },
      {
        step: '03',
        title: 'Capstone Builds',
        detail: 'End-to-end projects mirroring real workflows.',
      },
      {
        step: '04',
        title: 'Career Reviews',
        detail: 'Project walkthroughs and mock interview Q&A.',
      },
    ],
    team: {
      showPlaceholderNote: true,
      members: [],
    },
  },

  finalCta: {
    eyebrow: 'Get Started',
    title: 'Ready to Build Industry-Ready Skills?',
    description:
      'Browse our 22 technical programs or send an enquiry for upcoming batch guidance.',
    primaryCta: { label: 'Browse All Courses', to: '/courses' },
    secondaryCta: { label: 'Apply Now', to: '/contact' },
  },

  footer: {
    companySummary:
      'Helping college students turn academic knowledge into practical engineering skills and career readiness.',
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
      { label: 'Data Science, AI & DevOps', path: '/courses?category=Other+Specialized+Courses' },
    ],
  },
}
