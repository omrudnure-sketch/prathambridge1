export const COURSE_CATEGORIES = [
  'All Programs',
  'FullStack Development',
  'Frontend Development',
  'Mobile Application',
  'Basic Courses',
  'Other Specialized Courses',
]

function buildPlaceholderCurriculum(course) {
  const { title, category, technologies = [], learningObjectives = [], skillsGained = [] } = course
  const techPrimary = technologies[0] || title
  const techSecondary = technologies[1] || technologies[0] || category
  const techThird = technologies[2] || 'REST APIs'
  const techRest = technologies.slice(2).join(', ') || technologies.join(', ')

  return [
    {
      id: 'mod-1',
      code: '01',
      title: `${title}: ${techPrimary} Foundations`,
      isPlaceholder: true,
      topics: [
        `Environment setup, Git workflow, and ${techPrimary} core concepts`,
        learningObjectives[0] || `Write modular, debuggable ${techPrimary} solutions`,
        `Hands-on exercises covering ${technologies.slice(0, 2).join(' & ')}`,
      ],
      assignment: `${techPrimary} fundamentals & debugging drill`,
      project: `${title} starter console/module milestone`,
    },
    {
      id: 'mod-2',
      code: '02',
      title: `Applied ${techSecondary} & Core Architecture`,
      isPlaceholder: true,
      topics: [
        `Structured workflows with ${techSecondary} and ${techThird}`,
        learningObjectives[1] || `Design maintainable ${category} components`,
        `Practical skill focus: ${skillsGained[0] || title} & ${skillsGained[1] || 'Clean Architecture'}`,
      ],
      assignment: `${techSecondary} multi-component lab implementation`,
      project: `Interactive ${techSecondary} intermediate build`,
    },
    {
      id: 'mod-3',
      code: '03',
      title: `Integration Across ${technologies.slice(0, 3).join(', ')}`,
      isPlaceholder: true,
      topics: [
        `Connecting ${techRest} end-to-end cleanly`,
        learningObjectives[2] || `Validation, edge-case handling, and structured code reviews`,
        `Applying ${skillsGained[2] || 'System Integration'} in realistic scenarios`,
      ],
      assignment: `${title} integration & code-review lab`,
      project: `Integrated ${techPrimary} + ${techSecondary} project sprint`,
    },
    {
      id: 'mod-4',
      code: '04',
      title: `${title} Capstone & Interview Readiness`,
      isPlaceholder: true,
      topics: [
        `End-to-end capstone showcasing ${skillsGained.join(', ')}`,
        `Repository cleanup, README documentation & architecture walkthrough`,
        `Mock technical Q&A covering ${technologies.slice(0, 3).join(', ')} decisions`,
      ],
      assignment: `${skillsGained[3] || title} review & technical Q&A prep`,
      project: `${title} Production Capstone Build`,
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
    shortDescription: 'Core Java, JDBC, JSP/Servlet, Spring Boot, SQL & Frontend.',
    overview:
      'Connects Core & Advance Java fundamentals with Spring backend services, relational databases, and modern frontend UIs.',
    technologies: ['Core Java', 'Spring Boot', 'REST APIs', 'SQL / RDBMS', 'HTML / CSS / JS', 'Git'],
    learningObjectives: [
      'Build multi-layered Java web backends cleanly.',
      'Design normalized relational schemas and REST APIs.',
      'Connect responsive UIs to backend Java services.',
    ],
    skillsGained: [
      'Java Backend Architecture',
      'RESTful API Design',
      'Database Integration',
      'Full-Stack Debugging',
    ],
  },
  {
    slug: 'php-fullstack-development',
    title: 'PHP FullStack Development',
    category: 'FullStack Development',
    featured: false,
    shortDescription: 'PHP, Laravel Framework, MySQL & Modern Frontend.',
    overview:
      'Practical server-side web engineering with PHP, MVC patterns, MySQL databases, and responsive UI integration.',
    technologies: ['PHP', 'MVC / Laravel', 'MySQL / RDBMS', 'HTML5 & CSS3', 'JavaScript', 'Git'],
    learningObjectives: [
      'Build structured MVC applications in PHP.',
      'Implement secure database operations and user flows.',
      'Connect dynamic server views with clean frontend code.',
    ],
    skillsGained: [
      'Server-Side PHP Engineering',
      'Relational Data Handling',
      'MVC Structure',
      'Frontend Integration',
    ],
  },
  {
    slug: 'python-fullstack-development',
    title: 'Python FullStack Development',
    category: 'FullStack Development',
    featured: true,
    shortDescription: 'Python Fundamentals, Django Framework, SQL & Frontend.',
    overview:
      'Turns Python basics into complete web products using Django/REST backends, relational databases, and responsive interfaces.',
    technologies: ['Python', 'Django / REST', 'PostgreSQL / SQL', 'HTML / CSS / JS', 'Git'],
    learningObjectives: [
      'Structure scalable Python web backends cleanly.',
      'Build ORM models, REST APIs, and validation workflows.',
      'Integrate frontend interfaces with Python APIs.',
    ],
    skillsGained: [
      'Python Backend Engineering',
      'ORM & API Modeling',
      'Full-Stack Integration',
      'Testing Basics',
    ],
  },
  {
    slug: 'dotnet-fullstack-development',
    title: '.NET FullStack Development',
    category: 'FullStack Development',
    featured: false,
    shortDescription: 'C#, ASP.NET MVC, SQL Server, HTML, CSS & JS.',
    overview:
      'Enterprise full-stack training across C#, ASP.NET architecture, SQL Server persistence, and modern web UIs.',
    technologies: ['C#', 'ASP.NET Core / MVC', 'SQL Server / RDBMS', 'HTML / CSS / JS', 'Git'],
    learningObjectives: [
      'Write strongly typed C# and ASP.NET services.',
      'Connect backend layers with SQL Server databases.',
      'Deliver responsive full-stack web interfaces.',
    ],
    skillsGained: [
      'C# & .NET Architecture',
      'Enterprise Web APIs',
      'SQL Server Persistence',
      'Structured Debugging',
    ],
  },
  {
    slug: 'mean-stack-development',
    title: 'MEAN Stack Development',
    category: 'FullStack Development',
    featured: false,
    shortDescription: 'MongoDB, Express.js, Angular & Node.js FullStack.',
    overview:
      'Unified TypeScript and JavaScript development combining Angular SPAs with Node.js APIs and MongoDB.',
    technologies: ['MongoDB', 'Express.js', 'Angular', 'Node.js', 'TypeScript', 'REST APIs'],
    learningObjectives: [
      'Build modular single-page apps in Angular.',
      'Develop REST APIs using Node.js and Express.js.',
      'Model and query NoSQL data in MongoDB.',
    ],
    skillsGained: [
      'TypeScript FullStack',
      'Angular Architecture',
      'Node & Express APIs',
      'MongoDB Modeling',
    ],
  },
  {
    slug: 'mern-stack-development',
    title: 'MERN Stack Development',
    category: 'FullStack Development',
    featured: true,
    shortDescription: 'MongoDB, Express.js, React.js & Node.js Projects.',
    overview:
      'Hands-on JavaScript engineering combining interactive React UIs with Node.js/Express backends and MongoDB.',
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JavaScript (ES6+)', 'Git'],
    learningObjectives: [
      'Create component-driven React frontends.',
      'Design clean Express & Node.js REST endpoints.',
      'Persist and manage application data in MongoDB.',
    ],
    skillsGained: [
      'React Interface Engineering',
      'Node & Express APIs',
      'MongoDB Schemas',
      'Full-Stack Execution',
    ],
  },

  // 2. Frontend Development (2)
  {
    slug: 'angular-development',
    title: 'Angular Development',
    category: 'Frontend Development',
    featured: false,
    shortDescription: 'TypeScript, Angular Architecture, Routing & Reactive Forms.',
    overview:
      'Build structured, scalable single-page web applications with Angular, TypeScript, services, and REST integration.',
    technologies: ['Angular', 'TypeScript', 'RxJS Concepts', 'HTML5 & CSS3', 'REST Integration', 'Git'],
    learningObjectives: [
      'Build modular Angular components and routed views.',
      'Consume REST APIs and handle async state cleanly.',
      'Implement accessible forms with validation.',
    ],
    skillsGained: [
      'TypeScript Design',
      'Angular Component Architecture',
      'Routing & Forms',
      'Responsive UI',
    ],
  },
  {
    slug: 'reactjs-development',
    title: 'React.js Development',
    category: 'Frontend Development',
    featured: false,
    shortDescription: 'React Components, Hooks, Routing & Modern UI State.',
    overview:
      'Craft responsive, component-driven web interfaces with React.js, custom hooks, routing, and clean UI patterns.',
    technologies: ['React.js', 'JavaScript (ES6+)', 'Tailwind CSS', 'React Router', 'REST APIs', 'Git'],
    learningObjectives: [
      'Compose reusable React components with modern hooks.',
      'Handle client routing, API states, and form flows.',
      'Build responsive, accessible web interfaces.',
    ],
    skillsGained: [
      'React Hooks & Patterns',
      'Client Routing & State',
      'Accessible UI Craft',
      'Frontend Performance',
    ],
  },

  // 3. Mobile Application (2)
  {
    slug: 'android-development',
    title: 'Android Development',
    category: 'Mobile Application',
    featured: false,
    shortDescription: 'Kotlin/Java, Android Studio, Mobile UI & APIs.',
    overview:
      'Build native Android applications covering screen lifecycles, responsive layouts, local storage, and REST APIs.',
    technologies: ['Kotlin / Java', 'Android Studio', 'Mobile Layouts', 'REST APIs', 'Local Storage', 'Git'],
    learningObjectives: [
      'Navigate Android app lifecycles and responsive layouts.',
      'Connect mobile views to APIs and local storage.',
      'Test and debug apps across device sizes.',
    ],
    skillsGained: [
      'Native Android Architecture',
      'Mobile UI Design',
      'API & Storage Integration',
      'Mobile Debugging',
    ],
  },
  {
    slug: 'flutter-development',
    title: 'Flutter Development',
    category: 'Mobile Application',
    featured: false,
    shortDescription: 'Cross-Platform iOS & Android Apps with Flutter & Dart.',
    overview:
      'Create smooth cross-platform mobile apps from one codebase using Dart, declarative Flutter widgets, and state patterns.',
    technologies: ['Dart', 'Flutter', 'Widget Trees', 'State Management', 'REST APIs', 'Git'],
    learningObjectives: [
      'Master Dart fundamentals and Flutter widget composition.',
      'Build adaptive cross-platform screens and navigation.',
      'Integrate REST APIs and clean state management.',
    ],
    skillsGained: [
      'Dart Programming',
      'Cross-Platform UI',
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
    shortDescription: 'Programming Logic, Pointers, Arrays & Memory Basics.',
    overview:
      'Builds rock-solid programming logic, memory understanding, and structured problem-solving from first principles.',
    technologies: ['C Language', 'Pointers & Memory', 'Arrays & Structs', 'File I/O', 'Debugging'],
    learningObjectives: [
      'Write modular C programs with functions and structs.',
      'Understand pointers and low-level memory behavior.',
      'Solve foundational coding problems independently.',
    ],
    skillsGained: [
      'Core Problem Solving',
      'Pointer & Memory Intuition',
      'Structured C Coding',
      'Debugging Discipline',
    ],
  },
  {
    slug: 'core-java',
    title: 'Core Java',
    category: 'Basic Courses',
    featured: false,
    shortDescription: 'OOP Principles, Collections, Exceptions & Core Java.',
    overview:
      'Transforms classroom Java syntax into strong object-oriented engineering skills ready for DSA and backend stacks.',
    technologies: ['Java SE', 'OOP Principles', 'Collections Framework', 'Exception Handling', 'Git'],
    learningObjectives: [
      'Model domains cleanly with OOP design principles.',
      'Use Java Collections and handle runtime exceptions safely.',
      'Build readiness for Advance Java, DSA, and FullStack.',
    ],
    skillsGained: [
      'Object-Oriented Design',
      'Java Collections',
      'Clean Error Handling',
      'Interview-Ready Java',
    ],
  },
  {
    slug: 'advance-java',
    title: 'Advance Java',
    category: 'Basic Courses',
    featured: false,
    shortDescription: 'JDBC Database Connectivity, Servlets, JSP & MVC.',
    overview:
      'Bridges Core Java to server-side web engineering using JDBC, Servlets, JSP concepts, and MVC separation.',
    technologies: ['JDBC', 'Servlets', 'JSP Concepts', 'SQL Integration', 'HTTP & Sessions', 'MVC'],
    learningObjectives: [
      'Connect Java apps to SQL databases via JDBC.',
      'Handle HTTP requests, responses, and sessions cleanly.',
      'Structure server-side web modules using MVC.',
    ],
    skillsGained: [
      'JDBC Database Connectivity',
      'JVM Web Flow',
      'MVC Backend Structure',
      'Spring Readiness',
    ],
  },
  {
    slug: 'dsa',
    title: 'DSA',
    category: 'Basic Courses',
    featured: true,
    shortDescription: 'Arrays, Trees, Graphs, Recursion & Complexity Analysis.',
    overview:
      'Systematic algorithmic problem-solving for coding assessments and technical interviews—focused on reasoning over memorization.',
    technologies: ['Arrays & Strings', 'Linked Lists & Stacks', 'Trees & Graphs', 'Recursion & DP', 'Big-O'],
    learningObjectives: [
      'Evaluate time and space tradeoffs before coding.',
      'Apply core patterns across trees, graphs, and DP.',
      'Explain problem solutions clearly in technical interviews.',
    ],
    skillsGained: [
      'Algorithmic Thinking',
      'Complexity Analysis',
      'Data Structure Mastery',
      'Technical Interview Fluency',
    ],
  },
  {
    slug: 'rdbms',
    title: 'RDBMS',
    category: 'Basic Courses',
    featured: false,
    shortDescription: 'SQL Queries, Joins, Schema Design & Normalization.',
    overview:
      'Practical relational database modeling, normalization, SQL querying, and transaction reliability tested in tech interviews.',
    technologies: ['SQL', 'Schema Design', 'Normalization', 'Joins & Subqueries', 'Indexing', 'ACID'],
    learningObjectives: [
      'Design normalized relational database schemas.',
      'Write fluent SQL queries with joins and aggregations.',
      'Understand indexing and ACID transaction concepts.',
    ],
    skillsGained: [
      'Relational Modeling',
      'Fluent SQL Querying',
      'Data Integrity',
      'Database Interview Prep',
    ],
  },

  // 5. Other Specialized Courses (7)
  {
    slug: 'data-science-and-ai',
    title: 'Data Science & AI',
    category: 'Other Specialized Courses',
    featured: true,
    shortDescription: 'Python, Pandas, ML Algorithms & Data Visualization.',
    overview:
      'Move from Python and statistics into practical data exploration, supervised/unsupervised ML, and model evaluation.',
    technologies: ['Python', 'NumPy & Pandas', 'Visualization', 'Machine Learning', 'Model Evaluation'],
    learningObjectives: [
      'Clean, analyze, and visualize real datasets cleanly.',
      'Train, validate, and evaluate core ML models.',
      'Structure reproducible AI/ML experiment code.',
    ],
    skillsGained: [
      'Exploratory Data Analysis',
      'Applied ML Workflows',
      'Model Evaluation',
      'AI Project Structure',
    ],
  },
  {
    slug: 'data-analyst',
    title: 'Data Analyst',
    category: 'Other Specialized Courses',
    featured: false,
    shortDescription: 'SQL, Excel, Python Analysis & BI Dashboards.',
    overview:
      'Turn raw business datasets into clear insights through SQL querying, spreadsheets, data cleaning, and visual dashboards.',
    technologies: ['SQL', 'Excel / Spreadsheets', 'Python Basics', 'Data Cleaning', 'BI Dashboards'],
    learningObjectives: [
      'Query and aggregate datasets cleanly with SQL.',
      'Clean data and surface meaningful patterns.',
      'Design clear dashboards answering business metrics.',
    ],
    skillsGained: [
      'Data Preparation',
      'Analytical SQL',
      'Dashboard Design',
      'Insight Communication',
    ],
  },
  {
    slug: 'devops',
    title: 'DevOps',
    category: 'Other Specialized Courses',
    featured: true,
    shortDescription: 'Linux, Git Workflows, Docker, CI/CD & Cloud Basics.',
    overview:
      'Bridge local development to reliable production shipping with Linux essentials, Docker containers, and CI/CD pipelines.',
    technologies: ['Linux & Shell', 'Git Workflows', 'Docker', 'CI/CD Pipelines', 'Cloud Basics'],
    learningObjectives: [
      'Work confidently in Linux and shell automation.',
      'Containerize apps with Docker and automate CI/CD checks.',
      'Understand modern deployment workflows.',
    ],
    skillsGained: [
      'Linux & Shell Basics',
      'Containerization',
      'CI/CD Thinking',
      'Deployment Readiness',
    ],
  },
  {
    slug: 'cyber-security',
    title: 'Cyber Security',
    category: 'Other Specialized Courses',
    featured: false,
    shortDescription: 'Network Security, OWASP Risks & Defensive Practicals.',
    overview:
      'Core defensive security across networking fundamentals, web vulnerabilities, and practical system hardening.',
    technologies: ['Networking', 'Linux Security', 'OWASP Awareness', 'Web Security', 'Threat Modeling'],
    learningObjectives: [
      'Understand TCP/IP, HTTP, and core security defenses.',
      'Identify common web vulnerabilities and fixes.',
      'Apply responsible defensive security practices.',
    ],
    skillsGained: [
      'Network Literacy',
      'Web Security Awareness',
      'Defensive Hardening',
      'Security Assessment Basics',
    ],
  },
  {
    slug: 'salesforce-development',
    title: 'Salesforce Development',
    category: 'Other Specialized Courses',
    featured: false,
    shortDescription: 'CRM Admin, Data Modeling, Apex & Lightning Basics.',
    overview:
      'Cloud CRM architecture, data modeling, declarative automation, SOQL querying, and programmatic Apex development.',
    technologies: ['CRM Modeling', 'Automation Flows', 'Apex Basics', 'SOQL', 'Lightning UI'],
    learningObjectives: [
      'Design custom CRM objects, rules, and security.',
      'Automate business workflows declaratively and in Apex.',
      'Query records with SOQL and customize Lightning UIs.',
    ],
    skillsGained: [
      'CRM Architecture',
      'Process Automation',
      'Apex & SOQL',
      'Cloud App Customization',
    ],
  },
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    category: 'Other Specialized Courses',
    featured: false,
    shortDescription: 'SEO, SEM, Social Campaigns, Analytics & Funnel Growth.',
    overview:
      'Practical digital growth execution covering search visibility, multi-channel campaigns, analytics, and performance reporting.',
    technologies: ['SEO Foundations', 'Content Strategy', 'Search & Social', 'Web Analytics', 'Reporting'],
    learningObjectives: [
      'Plan SEO-friendly content and keyword structures.',
      'Run measurable multi-channel growth campaigns.',
      'Interpret funnel analytics and campaign ROI.',
    ],
    skillsGained: [
      'On-Page & Technical SEO',
      'Campaign Execution',
      'Analytics Literacy',
      'Growth Reporting',
    ],
  },
  {
    slug: 'ui-ux',
    title: 'UI / UX',
    category: 'Other Specialized Courses',
    featured: false,
    shortDescription: 'User Flows, Wireframes, Design Systems & Prototyping.',
    overview:
      'User-centered product design from research and wireframing to clean component systems and developer-ready prototypes.',
    technologies: ['User Research', 'Wireframing', 'Design Systems', 'Prototyping', 'Accessibility'],
    learningObjectives: [
      'Map clear user flows and usability improvements.',
      'Design consistent, accessible UI component systems.',
      'Build interactive prototypes ready for handoff.',
    ],
    skillsGained: [
      'Information Architecture',
      'UI System Craft',
      'Accessible Design',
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
  curriculum: buildPlaceholderCurriculum(course),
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
