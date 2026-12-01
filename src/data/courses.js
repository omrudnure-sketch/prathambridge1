export const COURSE_CATEGORIES = [
  'All Programs',
  'FullStack Development',
  'Frontend Development',
  'Mobile Application',
  'Basic Courses',
  'Other Specialized Courses',
]

function buildPlaceholderCurriculum(courseTitle, technologies, focusArea) {
  return [
    {
      id: 'mod-1',
      code: '01',
      title: `${courseTitle} Foundations & Core Syntax`,
      isPlaceholder: true,
      topics: [
        `Environment setup, version control (Git), and ${technologies[0] || focusArea} fundamentals`,
        'Core programming logic, problem decomposition, and clean code conventions',
        'Debugging workflows and foundational lab exercises',
      ],
      assignment: `[Placeholder] Hands-on lab set covering foundational ${focusArea} exercises`,
      project: `[Placeholder] Guided starter mini-project applying Module 01 concepts`,
    },
    {
      id: 'mod-2',
      code: '02',
      title: `Applied ${focusArea} Architecture & Workflows`,
      isPlaceholder: true,
      topics: [
        `Working deeply with ${technologies.slice(0, 3).join(', ')}`,
        'Designing modular components, data flows, and structured error handling',
        'Translating real-world specifications into working code',
      ],
      assignment: `[Placeholder] Practical implementation task with mentor review criteria`,
      project: `[Placeholder] Multi-feature intermediate application build`,
    },
    {
      id: 'mod-3',
      code: '03',
      title: 'Integration, Best Practices & Production Standards',
      isPlaceholder: true,
      topics: [
        `Connecting ${technologies.slice(1, 4).join(', ') || 'industry tooling'} into cohesive workflows`,
        'Testing, security basics, performance awareness, and peer code reviews',
        'Documentation and collaborative engineering habits',
      ],
      assignment: `[Placeholder] Integration & testing lab with structured checklist`,
      project: `[Placeholder] Team-ready module integration exercise`,
    },
    {
      id: 'mod-4',
      code: '04',
      title: 'Capstone Project & Career Readiness Review',
      isPlaceholder: true,
      topics: [
        'End-to-end capstone build reviewed against industry engineering standards',
        'Repository presentation, README documentation, and architecture walkthroughs',
        'Technical interview Q&A mapped directly to project decisions',
      ],
      assignment: '[Placeholder] Capstone code review & technical defense prep',
      project: `[Placeholder] Industry-style ${courseTitle} Capstone Project`,
    },
  ]
}

const RAW_COURSES = [
  // 1. FullStack Development (6)
  {
    slug: 'java-fullstack-development',
    title: 'Java FullStack Development',
    category: 'FullStack Development',
    featured: true,
    shortDescription:
      'Build end-to-end enterprise web applications combining robust Java backend services with modern relational databases and responsive frontend interfaces.',
    overview:
      'Designed for college students aiming for enterprise software engineering roles, this track connects Core & Advanced Java principles with backend service design, database integration, and modern frontend architecture.',
    technologies: ['Core Java', 'Spring Boot', 'REST APIs', 'SQL / RDBMS', 'HTML / CSS / JS', 'Git'],
    learningObjectives: [
      'Architect multi-layered Java web backends with clean separation of concerns.',
      'Design normalized relational schemas and query them reliably from application code.',
      'Integrate responsive frontend views with backend REST endpoints.',
      'Build and document a portfolio-ready full-stack engineering capstone.',
    ],
    skillsGained: [
      'Object-Oriented Backend Design',
      'RESTful API Engineering',
      'Database Modeling & Integration',
      'Full-Stack Debugging & Deployment Readiness',
    ],
  },
  {
    slug: 'php-fullstack-development',
    title: 'PHP FullStack Development',
    category: 'FullStack Development',
    featured: false,
    shortDescription:
      'Develop dynamic server-driven web applications using modern PHP practices, relational databases, and structured frontend workflows.',
    overview:
      'A practical pathway into server-side web engineering with PHP, covering request lifecycle, MVC structure, relational database operations, and full-stack application delivery.',
    technologies: ['PHP', 'MVC Architecture', 'MySQL / RDBMS', 'HTML5 & CSS3', 'JavaScript', 'Git'],
    learningObjectives: [
      'Understand server-side routing, session management, and form validation cleanly.',
      'Build structured database-backed web applications using MVC patterns.',
      'Apply secure input handling and authentication fundamentals.',
    ],
    skillsGained: [
      'Server-Side Web Engineering',
      'Relational Data Handling',
      'MVC Application Structure',
      'Responsive UI Integration',
    ],
  },
  {
    slug: 'python-fullstack-development',
    title: 'Python FullStack Development',
    category: 'FullStack Development',
    featured: true,
    shortDescription:
      'Master Python web engineering from clean backend APIs and database modeling to interactive frontend interfaces and project deployment.',
    overview:
      'Bridges Python scripting knowledge to full-stack product engineering—helping students write maintainable backend logic, interact with databases, and ship complete web applications.',
    technologies: ['Python', 'Django / FastAPI Concepts', 'REST APIs', 'PostgreSQL / SQL', 'JavaScript', 'Git'],
    learningObjectives: [
      'Structure scalable Python backend projects following clean engineering conventions.',
      'Implement REST endpoints, ORM data models, and validation workflows.',
      'Connect modern frontend clients to Python-powered APIs.',
    ],
    skillsGained: [
      'Python Backend Engineering',
      'API & ORM Data Modeling',
      'Frontend-Backend Integration',
      'Automated Testing Basics',
    ],
  },
  {
    slug: 'dotnet-fullstack-development',
    title: '.NET FullStack Development',
    category: 'FullStack Development',
    featured: false,
    shortDescription:
      'Engineer structured, enterprise-grade full-stack applications across the Microsoft .NET ecosystem, C#, and relational databases.',
    overview:
      'Prepares students for enterprise engineering teams working with C# and .NET, combining strongly typed backend architecture with data persistence and modern web UI delivery.',
    technologies: ['C#', '.NET Core / ASP.NET', 'Entity Framework Concepts', 'SQL Server / RDBMS', 'HTML / CSS / JS', 'Git'],
    learningObjectives: [
      'Write clean, strongly typed backend services using C# and .NET patterns.',
      'Build data access layers backed by relational databases.',
      'Connect full-stack UI components to secure web APIs.',
    ],
    skillsGained: [
      'C# & .NET Backend Architecture',
      'Enterprise API Development',
      'Relational Data Persistence',
      'Structured Debugging & Testing',
    ],
  },
  {
    slug: 'mean-stack-development',
    title: 'MEAN Stack Development',
    category: 'FullStack Development',
    featured: false,
    shortDescription:
      'Build unified JavaScript and TypeScript web applications using MongoDB, Express.js, Angular, and Node.js.',
    overview:
      'Takes students through full-stack TypeScript/JavaScript engineering using the MEAN stack—pairing structured Angular frontends with Node.js APIs and document databases.',
    technologies: ['MongoDB', 'Express.js', 'Angular', 'Node.js', 'TypeScript', 'REST APIs'],
    learningObjectives: [
      'Design structured single-page frontends with Angular components and routing.',
      'Build asynchronous backend APIs with Node.js and Express.js.',
      'Model and query document-based collections in MongoDB.',
    ],
    skillsGained: [
      'End-to-End TypeScript/JS Engineering',
      'Angular Component Architecture',
      'Node & Express API Design',
      'NoSQL Data Modeling',
    ],
  },
  {
    slug: 'mern-stack-development',
    title: 'MERN Stack Development',
    category: 'FullStack Development',
    featured: true,
    shortDescription:
      'Ship interactive full-stack web products with MongoDB, Express.js, React.js, and Node.js through hands-on engineering builds.',
    overview:
      'One of the industry’s most widely adopted JavaScript stacks—guiding learners from React component architecture to RESTful Express/Node services and MongoDB persistence.',
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JavaScript (ES6+)', 'Git'],
    learningObjectives: [
      'Build modular, state-driven React user interfaces.',
      'Develop RESTful Express & Node.js APIs with proper validation and error handling.',
      'Persist application data in MongoDB and connect frontend workflows cleanly.',
    ],
    skillsGained: [
      'Modern React Interface Engineering',
      'Node.js & Express API Development',
      'MongoDB Schema Design',
      'Full-Stack Project Execution',
    ],
  },

  // 2. Frontend Development (2)
  {
    slug: 'angular-development',
    title: 'Angular Development',
    category: 'Frontend Development',
    featured: false,
    shortDescription:
      'Develop scalable, enterprise-ready frontend web applications with TypeScript, Angular architecture, reactive forms, and routing.',
    overview:
      'Focuses on building maintainable single-page applications in Angular—teaching TypeScript discipline, modular architecture, service injection, and API consumption.',
    technologies: ['Angular', 'TypeScript', 'RxJS Concepts', 'HTML5 & CSS3', 'REST Integration', 'Git'],
    learningObjectives: [
      'Build modular Angular components, directives, and routed views.',
      'Manage asynchronous data streams and REST API state cleanly.',
      'Implement accessible forms with clear client-side validation.',
    ],
    skillsGained: [
      'TypeScript Application Design',
      'Angular Component & Service Architecture',
      'Form Validation & Routing',
      'Responsive Frontend Engineering',
    ],
  },
  {
    slug: 'reactjs-development',
    title: 'React.js Development',
    category: 'Frontend Development',
    featured: false,
    shortDescription:
      'Create fast, accessible, component-driven web interfaces with React.js, modern hooks, routing, and clean UI state architecture.',
    overview:
      'Equips students to move beyond static web pages into modern component engineering—covering React hooks, reusable design patterns, API integration, and performance discipline.',
    technologies: ['React.js', 'JavaScript (ES6+)', 'Tailwind CSS / CSS3', 'React Router', 'REST APIs', 'Git'],
    learningObjectives: [
      'Compose reusable UI components with predictable props and hook patterns.',
      'Handle client-side routing, asynchronous data loading, and error states.',
      'Craft responsive, accessible layouts ready for production codebases.',
    ],
    skillsGained: [
      'React Component & Hook Patterns',
      'Client-Side State & Routing',
      'Responsive UI & Accessibility',
      'Frontend Performance Basics',
    ],
  },

  // 3. Mobile Application (2)
  {
    slug: 'android-development',
    title: 'Android Development',
    category: 'Mobile Application',
    featured: false,
    shortDescription:
      'Design and build native Android mobile applications grounded in clean mobile architecture, UI layouts, and API connectivity.',
    overview:
      'Introduces mobile engineering from campus fundamentals to real device execution—covering Android app lifecycle, responsive screens, local storage, and network integration.',
    technologies: ['Kotlin / Java', 'Android Studio', 'Mobile UI Layouts', 'REST APIs', 'Local Storage', 'Git'],
    learningObjectives: [
      'Understand Android application lifecycles, navigation, and screen responsiveness.',
      'Connect native mobile views to remote APIs and local persistence.',
      'Debug and test Android apps systematically across screen sizes.',
    ],
    skillsGained: [
      'Native Android Architecture',
      'Responsive Mobile UI Design',
      'API & Local Data Integration',
      'Mobile Debugging Workflows',
    ],
  },
  {
    slug: 'flutter-development',
    title: 'Flutter Development',
    category: 'Mobile Application',
    featured: false,
    shortDescription:
      'Build cross-platform iOS and Android mobile apps from a single codebase using Dart, Flutter widgets, and structured state management.',
    overview:
      'Empowers students to craft smooth cross-platform mobile applications with Flutter—focusing on declarative widget trees, responsive screens, navigation, and backend connectivity.',
    technologies: ['Dart', 'Flutter', 'Widget Architecture', 'State Management', 'REST APIs', 'Git'],
    learningObjectives: [
      'Master Dart programming fundamentals and Flutter’s declarative widget system.',
      'Build adaptive cross-platform layouts, navigation flows, and forms.',
      'Integrate live API data and structure maintainable app state.',
    ],
    skillsGained: [
      'Dart Programming',
      'Cross-Platform Mobile UI',
      'Flutter State Patterns',
      'API-Connected Mobile Apps',
    ],
  },

  // 4. Basic Courses (5)
  {
    slug: 'c-programming',
    title: 'C Programming',
    category: 'Basic Courses',
    featured: false,
    shortDescription:
      'Build rock-solid programming logic, memory understanding, pointers, and structured problem-solving from first principles.',
    overview:
      'Essential foundational engineering course helping first- and second-year college students transition from syntax memorization to deep understanding of control flow, functions, arrays, and memory.',
    technologies: ['C Language', 'Pointers & Memory', 'Arrays & Structs', 'File I/O', 'Debugging', 'Problem Solving'],
    learningObjectives: [
      'Write clean, modular C programs using functions, loops, and structured types.',
      'Understand pointers, memory allocation, and how programs execute under the hood.',
      'Build confidence solving foundational coding problems independently.',
    ],
    skillsGained: [
      'Procedural Problem Solving',
      'Memory & Pointer Intuition',
      'Structured C Programming',
      'Debugging Discipline',
    ],
  },
  {
    slug: 'core-java',
    title: 'Core Java',
    category: 'Basic Courses',
    featured: false,
    shortDescription:
      'Master Object-Oriented Programming, collections, exception handling, and core Java mechanics required for technical interviews and backend stacks.',
    overview:
      'Turns academic Java syntax into practical object-oriented engineering skill—covering OOP design, collections framework, exception patterns, and clean coding habits.',
    technologies: ['Java SE', 'OOP Principles', 'Collections Framework', 'Exception Handling', 'Multithreading Basics', 'Git'],
    learningObjectives: [
      'Model real-world domains cleanly using encapsulation, inheritance, and polymorphism.',
      'Select appropriate Java Collections and handle runtime exceptions safely.',
      'Prepare a strong Java foundation for Advance Java, DSA, and FullStack tracks.',
    ],
    skillsGained: [
      'Object-Oriented Software Design',
      'Java Collections & Generics',
      'Clean Exception & File Handling',
      'Interview-Ready Java Foundations',
    ],
  },
  {
    slug: 'advance-java',
    title: 'Advance Java',
    category: 'Basic Courses',
    featured: false,
    shortDescription:
      'Advance from Core Java into database connectivity, server-side Java web components, and enterprise backend concepts.',
    overview:
      'Bridges Core Java into backend server engineering—focusing on JDBC database connectivity, Servlets, JSP concepts, session workflows, and enterprise web architecture.',
    technologies: ['JDBC', 'Servlets', 'JSP Concepts', 'SQL Integration', 'HTTP & Sessions', 'MVC Pattern'],
    learningObjectives: [
      'Connect Java applications directly to relational databases using JDBC.',
      'Understand HTTP request/response handling on the JVM.',
      'Build structured server-side Java web modules following MVC separation.',
    ],
    skillsGained: [
      'Database Connectivity (JDBC)',
      'Server-Side Java Web Flow',
      'MVC Backend Foundations',
      'Readiness for Spring & Enterprise Frameworks',
    ],
  },
  {
    slug: 'dsa',
    title: 'DSA',
    category: 'Basic Courses',
    featured: true,
    shortDescription:
      'Develop systematic algorithmic thinking across arrays, linked structures, trees, graphs, recursion, and complexity analysis.',
    overview:
      'Core technical problem-solving training designed for college students preparing for product-engineering assessments and technical interviews—emphasizing reasoning over rote memorization.',
    technologies: ['Arrays & Strings', 'Linked Lists & Stacks', 'Trees & Graphs', 'Recursion & DP', 'Time/Space Complexity', 'Problem Solving'],
    learningObjectives: [
      'Analyze time and space tradeoffs before writing code.',
      'Recognize core algorithmic patterns across linear and non-linear data structures.',
      'Communicate problem-solving steps clearly during technical interviews.',
    ],
    skillsGained: [
      'Algorithmic Problem Decomposition',
      'Complexity & Tradeoff Analysis',
      'Data Structure Mastery',
      'Technical Interview Readiness',
    ],
  },
  {
    slug: 'rdbms',
    title: 'RDBMS',
    category: 'Basic Courses',
    featured: false,
    shortDescription:
      'Learn relational database design, normalization, SQL querying, joins, indexing fundamentals, and transaction reliability.',
    overview:
      'Gives students practical fluency in relational data modeling and SQL—skills tested in nearly every backend, full-stack, and data engineering interview.',
    technologies: ['SQL', 'Schema Design', 'Normalization', 'Joins & Subqueries', 'Indexing Basics', 'ACID Transactions'],
    learningObjectives: [
      'Design normalized ER diagrams and relational table schemas.',
      'Write accurate SQL queries using joins, aggregations, and constraints.',
      'Understand indexing and transaction concepts for reliable data systems.',
    ],
    skillsGained: [
      'Relational Schema Modeling',
      'Fluent SQL Query Writing',
      'Data Integrity & Normalization',
      'Database Interview Confidence',
    ],
  },

  // 5. Other Specialized Courses (7)
  {
    slug: 'data-science-and-ai',
    title: 'Data Science & AI',
    category: 'Other Specialized Courses',
    featured: true,
    shortDescription:
      'Move from Python and applied statistics into machine learning workflows, model evaluation, and foundational AI systems.',
    overview:
      'Provides a structured bridge from academic mathematics and Python basics into real-world data exploration, predictive modeling, and disciplined ML evaluation.',
    technologies: ['Python', 'NumPy & Pandas', 'Data Visualization', 'Machine Learning', 'Model Evaluation', 'AI Foundations'],
    learningObjectives: [
      'Clean, explore, and visualize structured datasets systematically.',
      'Train, validate, and interpret supervised and unsupervised ML models.',
      'Document reproducible AI/ML experiments cleanly in notebooks and code.',
    ],
    skillsGained: [
      'Exploratory Data Analysis',
      'Applied Machine Learning Workflows',
      'Model Evaluation & Validation',
      'AI Project Structuring',
    ],
  },
  {
    slug: 'data-analyst',
    title: 'Data Analyst',
    category: 'Other Specialized Courses',
    featured: false,
    shortDescription:
      'Turn raw business datasets into clear decisions through SQL, spreadsheets, Python analysis, and stakeholder-ready dashboards.',
    overview:
      'Focused on practical analytical thinking—helping students clean messy datasets, query metrics accurately with SQL, and communicate insights through clean dashboards.',
    technologies: ['SQL', 'Excel / Spreadsheets', 'Python Basics', 'Data Cleaning', 'BI Dashboards', 'Storytelling with Data'],
    learningObjectives: [
      'Query and aggregate business datasets cleanly using SQL and spreadsheets.',
      'Spot data quality issues and perform structured exploratory analysis.',
      'Design clear visual reports that answer concrete business questions.',
    ],
    skillsGained: [
      'Data Cleaning & Preparation',
      'Analytical SQL Querying',
      'Dashboard & KPI Design',
      'Insight Communication',
    ],
  },
  {
    slug: 'devops',
    title: 'DevOps',
    category: 'Other Specialized Courses',
    featured: true,
    shortDescription:
      'Understand Linux workflows, Git branching, containerization, CI/CD pipelines, and cloud-ready deployment practices.',
    overview:
      'Bridges writing code on a laptop to shipping reliable software in production—introducing students to Linux essentials, containers, automated pipelines, and infrastructure fundamentals.',
    technologies: ['Linux & Shell', 'Git Workflows', 'Docker Containers', 'CI/CD Pipelines', 'Cloud Fundamentals', 'Monitoring Basics'],
    learningObjectives: [
      'Navigate Linux environments, permissions, and shell tooling confidently.',
      'Containerize applications with Docker and automate checks via CI/CD.',
      'Understand core deployment workflows used in modern engineering teams.',
    ],
    skillsGained: [
      'Linux & Automation Scripting',
      'Containerization Fundamentals',
      'CI/CD Pipeline Thinking',
      'Deployment & Reliability Habits',
    ],
  },
  {
    slug: 'cyber-security',
    title: 'Cyber Security',
    category: 'Other Specialized Courses',
    featured: false,
    shortDescription:
      'Build defensive and analytical security foundations across networking, web application vulnerabilities, and safe system hardening.',
    overview:
      'Introduces students to core cybersecurity principles—teaching how networks operate, common web security risks, defensive thinking, and responsible security assessment habits.',
    technologies: ['Networking Fundamentals', 'Linux Security', 'Web Security Concepts', 'OWASP Awareness', 'Threat Modeling', 'Security Hygiene'],
    learningObjectives: [
      'Understand TCP/IP, HTTP, and core network security mechanisms.',
      'Identify common web application vulnerabilities and remediation strategies.',
      'Practice defensive system configuration and responsible security analysis.',
    ],
    skillsGained: [
      'Network & Protocol Literacy',
      'Web Vulnerability Awareness',
      'Defensive System Thinking',
      'Security Assessment Basics',
    ],
  },
  {
    slug: 'salesforce-development',
    title: 'Salesforce Development',
    category: 'Other Specialized Courses',
    featured: false,
    shortDescription:
      'Learn cloud CRM architecture, data modeling, automation workflows, Apex programming, and Lightning components.',
    overview:
      'Prepares students for enterprise CRM platform engineering—combining declarative configuration and data security with programmatic customization in the Salesforce ecosystem.',
    technologies: ['CRM Data Modeling', 'Process Automation', 'Apex Basics', 'SOQL', 'Lightning Components', 'Cloud Platform'],
    learningObjectives: [
      'Design custom objects, relationships, and security rules in CRM platforms.',
      'Build clean declarative automations and programmatic Apex logic.',
      'Query platform records using SOQL and customize user interfaces.',
    ],
    skillsGained: [
      'Enterprise CRM Architecture',
      'Declarative & Programmatic Automation',
      'Apex & SOQL Fundamentals',
      'Cloud App Customization',
    ],
  },
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    category: 'Other Specialized Courses',
    featured: false,
    shortDescription:
      'Master practical digital growth workflows including SEO fundamentals, content strategy, performance analytics, and campaign measurement.',
    overview:
      'Equips students interested in growth, product marketing, and digital operations with structured channel execution, analytics literacy, and measurable campaign frameworks.',
    technologies: ['SEO Foundations', 'Content Strategy', 'Search & Social Campaigns', 'Web Analytics', 'Conversion Tracking', 'Reporting'],
    learningObjectives: [
      'Conduct keyword research and structure search-friendly landing experiences.',
      'Plan multi-channel digital campaigns aligned with clear funnel metrics.',
      'Evaluate campaign performance using analytics dashboards and attribution thinking.',
    ],
    skillsGained: [
      'Technical & On-Page SEO',
      'Performance Campaign Planning',
      'Analytics & Funnel Measurement',
      'Digital Growth Execution',
    ],
  },
  {
    slug: 'ui-ux',
    title: 'UI / UX',
    category: 'Other Specialized Courses',
    featured: false,
    shortDescription:
      'Learn user-centered product design from research and wireframing to design systems, accessible interfaces, and interactive prototypes.',
    overview:
      'Bridges visual creativity and real product engineering—teaching students how to solve user friction, organize information architecture, and hand off developer-ready UI systems.',
    technologies: ['User Research', 'Wireframing', 'Design Systems', 'Typography & Layout', 'Prototyping', 'Accessibility (WCAG)'],
    learningObjectives: [
      'Conduct user flow mapping and structured usability evaluations.',
      'Build consistent component libraries with clear hierarchy and spacing.',
      'Create interactive prototypes ready for developer collaboration.',
    ],
    skillsGained: [
      'Information Architecture & Flows',
      'Component & Design System Craft',
      'Accessible Interface Design',
      'Interactive Prototyping',
    ],
  },
]

export const COURSES = RAW_COURSES.map((course) => ({
  ...course,
  bannerImage: `/images/courses/${course.slug}.svg`,
  bannerAlt: `${course.title} — ${course.category} program visual`,
  duration: null,
  durationDisplay: 'Schedule shared on enquiry',
  isDurationPlaceholder: true,
  eligibility: 'College students & graduates (track fit confirmed during counselling)',
  isCurriculumPlaceholder: true,
  curriculum: buildPlaceholderCurriculum(course.title, course.technologies, course.category),
}))

export const FEATURED_COURSES = COURSES.filter((course) => course.featured)

export function getCourseBySlug(slug) {
  return COURSES.find((course) => course.slug === slug)
}

export function getCourseCategoriesSummary() {
  return COURSE_CATEGORIES.filter((cat) => cat !== 'All Programs').map((category) => ({
    name: category,
    courses: COURSES.filter((course) => course.category === category),
  }))
}
