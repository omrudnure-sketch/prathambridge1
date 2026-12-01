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
    sampleNotice:
      'Sample contact details shown while official details are being finalized. Use the enquiry form anytime for program questions.',
    email: 'admissions@prathambridge.example',
    phone: '+91 98000 00000',
    address: 'Sample Innovation Hub, Tech Corridor (Official address updating soon)',
    officeHours: 'Mon – Sat · 10:00 AM – 6:30 PM IST (Sample hours)',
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
    eyebrow: 'Industry-Oriented Technical Education',
    headline: 'From Campus Theory to Industry-Ready Engineering.',
    subheadline:
      'PrathamBridge helps college students close the gap between university syllabi and real software expectations through structured training, hands-on projects, and career preparation.',
    primaryCta: { label: 'Explore Courses', to: '/courses' },
    secondaryCta: { label: 'Apply Now', to: '/contact' },
    corePillars: [
      '22 Structured Tracks across 5 Core Domains',
      'Project-First Engineering Curriculum',
      'Interview & Portfolio Preparation',
    ],
  },

  trustIntro: {
    eyebrow: 'Why PrathamBridge Exists',
    title: 'Bridging the Gap Between Campus Learning and Industry Requirements.',
    lead: 'Most students graduate knowing definitions and exam patterns—yet struggle when asked to build production features, debug real systems, or explain architectural tradeoffs in interviews.',
    paragraphs: [
      'PrathamBridge is built specifically for college students and fresh graduates who want structured, practical competence across Full Stack Development, Frontend Engineering, Mobile Apps, Core CS & DSA, and Specialized Tracks like Data Science & AI, DevOps, and Cyber Security.',
      'Instead of passive video marathons, every program focuses on turning foundational theory into verifiable code, guided practical assignments, and portfolio projects aligned with what technology teams actually hire for.',
    ],
    highlights: [
      {
        label: 'Who It Helps',
        text: 'Undergraduate students, final-year learners, and recent graduates transitioning into engineering roles.',
      },
      {
        label: 'What We Focus On',
        text: 'Applied technical depth, clean architecture, structured problem-solving, and workplace readiness.',
      },
      {
        label: 'Broader Technical Scope',
        text: 'Covering software, data, cloud/DevOps, and emerging engineering disciplines aligned with evolving industry roles.',
      },
    ],
  },

  learningJourney: {
    eyebrow: 'Structured Progression',
    title: 'Learn → Build → Practice → Become Industry Ready',
    subtitle:
      'A disciplined four-stage pathway engineered to move learners steadily from concept clarity to confident execution.',
    stages: [
      {
        step: '01',
        name: 'Learn',
        headline: 'Concept Clarity First',
        description:
          'Structured lectures break down core computer science principles, language mechanics, and architectural reasoning without skipping fundamentals.',
        outcome: 'Clear mental models you can explain and adapt',
      },
      {
        step: '02',
        name: 'Build',
        headline: 'Guided Practical Projects',
        description:
          'Apply each module immediately through hands-on assignments and real application builds instead of isolated toy snippets.',
        outcome: 'Working repositories demonstrating engineering craft',
      },
      {
        step: '03',
        name: 'Practice',
        headline: 'Problem Solving & Reviews',
        description:
          'Strengthen debugging confidence, DSA problem-solving fluency, and clean coding habits through repeated structured practice.',
        outcome: 'Fluency under real technical constraints',
      },
      {
        step: '04',
        name: 'Industry Ready',
        headline: 'Portfolio & Career Readiness',
        description:
          'Consolidate capstone work, refine resumes and technical portfolios, and practice explaining engineering decisions in mock interviews.',
        outcome: 'Confident transition from campus to engineering teams',
      },
    ],
  },

  whyChooseUs: {
    eyebrow: 'The Educational Advantage',
    title: 'Designed Around What Engineering Teams Actually Expect',
    subtitle:
      'No inflated shortcuts—just structured curriculum pathways, consistent hands-on output, and focused career readiness.',
    items: [
      {
        id: 'curriculum',
        title: 'Industry-Aligned Curriculum Structure',
        description:
          'Tracks map directly to modern stacks—from Core CS & DSA fundamentals to FullStack, Mobile, Data Science & AI, and DevOps.',
        tag: 'Relevance',
      },
      {
        id: 'projects',
        title: 'Practical Project Experience',
        description:
          'Students graduate with concrete assignments and capstone builds that demonstrate implementation skill rather than certificates alone.',
        tag: 'Execution',
      },
      {
        id: 'hands-on',
        title: 'Hands-On Technical Training',
        description:
          'Every concept is reinforced by writing, debugging, structuring databases, and integrating APIs in realistic workflows.',
        tag: 'Practice',
      },
      {
        id: 'pathways',
        title: 'Clear Learning Pathways',
        description:
          'Start with foundational Basic Courses (C, Core Java, DSA, RDBMS) or step straight into specialized FullStack, Frontend, Mobile, or Cloud tracks.',
        tag: 'Progression',
      },
      {
        id: 'career',
        title: 'Dedicated Career Preparation',
        description:
          'Integrated guidance on technical interviews, resume clarity, and engineering portfolio presentation alongside core coursework.',
        tag: 'Readiness',
      },
    ],
  },

  placementPreview: {
    eyebrow: 'Career & Placement Support',
    title: 'Preparation That Turns Technical Skill Into Interview Confidence',
    description:
      'Becoming industry-ready requires more than completing modules. Our career support focuses on structured technical interview preparation, portfolio storytelling, and readiness reviews—without making fabricated placement claims.',
    points: [
      'DSA & core engineering interview preparation',
      'Portfolio, GitHub & project walkthrough coaching',
      'Structured mock interview & feedback sessions',
      'Honest career pathway guidance across roles',
    ],
    ctaLabel: 'Explore Placement Support',
    ctaTo: '/placements',
  },

  about: {
    eyebrow: 'About PrathamBridge',
    title: 'Closing the Distance Between College Classrooms and Engineering Teams.',
    intro:
      'PrathamBridge is an educational technology initiative focused on helping college students transform academic awareness into practical software and technical readiness.',
    story: {
      isPlaceholder: true,
      heading: 'Our Story',
      badge: 'Story Placeholder — Pending Founder Narrative',
      paragraphs: [
        '[Placeholder for Startup Story] PrathamBridge began with a straightforward observation across campuses: capable students were investing years into degree coursework yet encountering a steep wall when entering technical interviews and real development environments.',
        '[Placeholder — Expand with verified founding milestones] Rather than adding another passive content library, the initiative is structured around guided technical pathways that unite computer science fundamentals, full-stack & specialized engineering stacks, and disciplined career preparation.',
      ],
    },
    mission: {
      label: 'Our Mission',
      text: 'To equip college students across technical disciplines with practical engineering habits, real project experience, and the confidence to step directly into modern technology roles.',
    },
    vision: {
      label: 'Our Vision',
      text: 'A higher-education ecosystem where every motivated student—regardless of campus tier—has clear, structured access to industry-standard technical training and honest career guidance.',
    },
    philosophy: {
      heading: 'Educational Philosophy',
      principles: [
        {
          title: 'Depth Over Memorization',
          description:
            'Understanding why architectures, queries, and algorithms work beats copying boilerplate patterns.',
        },
        {
          title: 'Learning by Shipping',
          description:
            'Students internalize engineering trade-offs fastest when building structured assignments and real multi-part applications.',
        },
        {
          title: 'Honest Expectations',
          description:
            'Real career readiness comes from consistent skill execution, debugging resilience, and clear communication—never shortcuts.',
        },
      ],
    },
    bridgeComparison: {
      heading: 'How We Bridge Campus & Industry',
      rows: [
        {
          dimension: 'Code Execution',
          campus: 'Isolated lab programs written to pass semester exams',
          industry: 'Modular, readable applications with Git history, validation, and testing',
        },
        {
          dimension: 'Technology Scope',
          campus: 'Disconnected theory across separate subjects',
          industry: 'Unified stacks connecting UI, APIs, databases, and deployment workflows',
        },
        {
          dimension: 'Problem Solving',
          campus: 'Memorized solutions without complexity reasoning',
          industry: 'Structured DSA thinking and debugging under constraints',
        },
        {
          dimension: 'Career Readiness',
          campus: 'Generic resumes with academic mini-projects only',
          industry: 'Verified portfolios, documented projects, and interview fluency',
        },
      ],
    },
    methodology: [
      {
        step: '01',
        title: 'Structured Core Lectures',
        detail: 'Clear conceptual sessions mapped directly to foundational and modern tech requirements.',
      },
      {
        step: '02',
        title: 'Practical Assignments',
        detail: 'Incremental coding tasks designed to reinforce every topic with hands-on implementation.',
      },
      {
        step: '03',
        title: 'Applied Capstone Builds',
        detail: 'Realistic applications combining frontend, backend, database, or analytical workflows.',
      },
      {
        step: '04',
        title: 'Readiness & Career Reviews',
        detail: 'Technical Q&A practice, project walkthroughs, and structured interview preparation.',
      },
    ],
    // Leave team members empty until verified leadership/faculty profiles are supplied.
    team: {
      showPlaceholderNote: true,
      members: [],
    },
  },

  finalCta: {
    eyebrow: 'Start Your Transition',
    title: 'Ready to Move Beyond Classroom Theory?',
    description:
      'Explore our structured programs across Full Stack, Frontend, Mobile, Basic CS, and Specialized Tracks—or submit an enquiry to discuss the right pathway for your goals.',
    primaryCta: { label: 'Browse All 22 Courses', to: '/courses' },
    secondaryCta: { label: 'Submit an Enquiry', to: '/contact' },
  },

  footer: {
    companySummary:
      'Industry-oriented technology training helping college students build practical skills, real engineering projects, and structured career readiness.',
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
