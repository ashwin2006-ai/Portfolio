export const PERSONAL_INFO = {
  name: 'Ashwin C',
  monogram: 'AC',
  location: 'Puducherry, India',
  email: 'ashwincaliaperoumal@gmail.com',
  phone: '+91 9514269546',
  linkedin: 'https://linkedin.com/in/ashwin-c-7275b02a3',
  github: 'https://github.com/ashwin2006-ai',
  githubUsername: 'ashwin2006-ai',
  resumePath: '/Ashwin_C_Resume.pdf',
  resumeFileName: 'Ashwin_C_Resume.pdf',
  availability: 'Open to Software Engineering & Full Stack Roles',
  identity: 'AI & Full Stack Developer | Computer Science Engineering Student',
  headline: 'Building Intelligent Solutions Through Code.',
  roles: [
    'AI & Full Stack Developer',
    'Backend Developer',
    'Software Engineer',
    'Computer Science Student',
  ],
  heroSummary:
    'Building intelligent applications and scalable software solutions through AI, backend engineering, and full-stack development.',
  education: {
    degree: 'B.Tech Computer Science and Engineering',
    institution: 'Sri Venkateshwaraa College of Engineering and Technology',
    period: '2023–2027',
    cgpa: '7.39/10',
  },
};

export const ABOUT_HIGHLIGHTS = [
  {
    id: 'cs-foundation',
    title: 'Computer Science Core',
    description:
      'Pursuing B.Tech in Computer Science and Engineering (2023–2027, CGPA 7.39/10) with solid grounding in DSA, OOP, DBMS, Operating Systems, and Computer Networks.',
  },
  {
    id: 'fullstack-microservices',
    title: 'Full Stack & Backend Systems',
    description:
      'Built a seven-service Spring Boot e-commerce backend (JWT, Eureka, API Gateway, Docker, Kubernetes) alongside Node.js, Express, Next.js, MySQL, and MongoDB applications.',
  },
  {
    id: 'ai-security',
    title: 'AI & Security Applications',
    description:
      'Developed practical AI systems including Stagewise Sentinel for behavioral threat analysis and AgentVerse for AI-powered task automation.',
  },
  {
    id: 'hackathons-problem-solving',
    title: 'SIH 2025 Finalist',
    description:
      'Selected as a National-level Finalist at Smart India Hackathon 2025 and competed in a 24-hour AI hackathon—turning real problem statements into working systems.',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages & problem solving',
    accent: 'blue',
    skills: [
      { name: 'Java', detail: 'OOP & Spring Boot services' },
      { name: 'Python', detail: 'AI & security automation' },
      { name: 'C', detail: 'Procedural & systems basics' },
      { name: 'C++', detail: 'DSA & algorithmic coding' },
      { name: 'JavaScript', detail: 'Full-stack web logic' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Responsive & accessible web UI',
    accent: 'cyan',
    skills: [
      { name: 'HTML', detail: 'Semantic document structure' },
      { name: 'CSS', detail: 'Responsive grid & layout' },
      { name: 'React', detail: 'Component-based web UI' },
      { name: 'Next.js', detail: 'Full-stack React dashboards' },
      { name: 'Tailwind CSS', detail: 'Utility-first responsive styling' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'APIs, auth & distributed services',
    accent: 'purple',
    skills: [
      { name: 'Spring Boot', detail: 'Microservices architecture' },
      { name: 'Node.js', detail: 'Server runtime & APIs' },
      { name: 'Express', detail: 'REST service routing' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Relational & NoSQL persistence',
    accent: 'emerald',
    skills: [
      { name: 'MySQL', detail: 'Schemas, joins & subqueries' },
      { name: 'MongoDB', detail: 'Document data modeling' },
      { name: 'NoSQL', detail: 'Flexible telemetry stores' },
    ],
  },
  {
    id: 'cs-core',
    title: 'CS Core',
    subtitle: 'Engineering & systems fundamentals',
    accent: 'indigo',
    skills: [
      { name: 'DSA', detail: 'Algorithms & data structures' },
      { name: 'OOP', detail: 'Modular class design' },
      { name: 'DBMS', detail: 'Transactions & normalization' },
      { name: 'Operating Systems', detail: 'Processes & memory basics' },
      { name: 'Computer Networks', detail: 'HTTP, TCP/IP & routing' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Workflow, IDEs & containerization',
    accent: 'purple',
    skills: [
      { name: 'Git', detail: 'Version control & branching' },
      { name: 'GitHub', detail: 'Source hosting & collaboration' },
      { name: 'VS Code', detail: 'Web & Node development' },
      { name: 'Eclipse', detail: 'Java & Spring development' },
      { name: 'Docker', detail: 'Containerized deployments' },
      { name: 'Kubernetes', detail: 'Container orchestration' },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'agentverse',
    slug: 'agentverse',
    title: 'AgentVerse AI Platform',
    category: 'AI & Automation',
    tagline: 'AI-powered task automation built during a 24-hour AI hackathon',
    overview:
      'An AI-powered task automation platform prototyped from concept to functional demo during a 24-hour AI hackathon, focused on intelligent workflow execution and rapid full-stack integration.',
    description:
      'Developed during a 24-hour AI hackathon, AgentVerse streamlines repetitive multi-step workflows through AI-powered task automation and structured execution feedback.',
    problemStatement:
      'Manual multi-step digital workflows require repetitive context switching, and delivering a cohesive AI automation prototype under a strict 24-hour sprint demands clean modular architecture.',
    solution:
      'Designed an interactive AI task-planning pipeline combining Python intelligent processing with a responsive JavaScript interface to translate user goals into actionable execution steps.',
    architecture: [
      {
        layer: 'Interactive Client',
        summary:
          'JavaScript-driven interface captures task goals and presents structured automation steps and execution status.',
      },
      {
        layer: 'AI Task Orchestration',
        summary:
          'Python processing layer structures user prompts into deterministic task steps with intelligent automation handling.',
      },
      {
        layer: 'Rapid Prototyping Workflow',
        summary:
          'Managed with Git and GitHub for parallel iteration and live demonstration within a 24-hour hackathon timeline.',
      },
    ],
    implementationDetails:
      'Built end-to-end within 24 hours by separating prompt intake, task breakdown logic, and status rendering into clean, testable modules so features could be verified rapidly before jury demos.',
    highlights: [
      'AI-powered task automation workflows',
      'Intelligent task planning & execution flow',
      'Rapid prototyping from concept to working demo',
      'Built during a 24-hour AI hackathon',
    ],
    technologies: ['Python', 'JavaScript', 'AI Applications', 'Git', 'GitHub'],
    githubUrl: null,
    liveUrl: null,
    thumbnailType: 'agentverse',
    accentColor: 'purple',
  },
  {
    id: 'stagewise-sentinel',
    slug: 'stagewise-sentinel',
    title: 'Stagewise Sentinel AI Cybersecurity Platform',
    category: 'AI & Security',
    tagline: 'Behavioral threat analysis & real-time SOC defense platform',
    overview:
      'An AI-assisted cybersecurity platform combining behavioral threat analysis, zero-day and fileless malware detection, Living-off-the-Land (LotL) detection, Sigma/YAML rules, and Cyber Kill Chain mapping inside a real-time SOC dashboard.',
    description:
      'Engineered to detect evasive threats using behavioral analysis, Sigma/YAML rule matching, and Cyber Kill Chain mapping visualized in a real-time SOC dashboard.',
    problemStatement:
      'Signature-only security tools struggle against zero-day exploits, fileless malware, and Living-off-the-Land (LotL) techniques that abuse legitimate system binaries without leaving traditional disk artifacts.',
    solution:
      'Built a behavioral detection pipeline using Python analysis modules and Sigma/YAML rulesets backed by Express and MongoDB, surfacing Cyber Kill Chain telemetry in a real-time Next.js SOC dashboard.',
    architecture: [
      {
        layer: 'SOC Dashboard',
        summary:
          'Next.js frontend visualizes real-time alerts, threat severity, and Cyber Kill Chain progression for analysts.',
      },
      {
        layer: 'API & Ingestion Tier',
        summary:
          'Express coordinates telemetry ingestion, alert routing, and communication with detection modules.',
      },
      {
        layer: 'Detection & Behavioral Engine',
        summary:
          'Python engine performs behavioral threat analysis, zero-day anomaly checks, fileless/LotL detection, and Sigma/YAML evaluation.',
      },
      {
        layer: 'Telemetry Persistence',
        summary:
          'MongoDB stores flexible event logs, rule matches, and incident records for fast SOC querying.',
      },
    ],
    implementationDetails:
      'Telemetry events pass through the Express ingestion API into Python behavioral and Sigma/YAML analyzers, are mapped to Cyber Kill Chain stages, persisted in MongoDB, and streamed to the Next.js SOC dashboard.',
    highlights: [
      'Behavioral threat analysis & zero-day threat detection',
      'Fileless malware & Living-off-the-Land (LotL) detection',
      'Cyber Kill Chain stage mapping & Sigma/YAML rules',
      'Real-time SOC monitoring dashboard',
    ],
    technologies: ['Next.js', 'Express', 'Python', 'MongoDB'],
    githubUrl: 'https://github.com/ashwin2006-ai/Stagewise-Sentinel',
    liveUrl: null,
    thumbnailType: 'sentinel',
    accentColor: 'cyan',
  },
  {
    id: 'ecommerce-microservices',
    slug: 'ecommerce-microservices',
    title: 'Spring Boot Microservices E-commerce Backend',
    category: 'Backend & Systems',
    tagline: 'Seven-service Spring Boot distributed commerce architecture',
    overview:
      'A modular seven-service e-commerce backend built with Spring Boot, centered around API Gateway routing, Eureka service discovery, stateless JWT authentication, Docker containers, and Kubernetes orchestration.',
    description:
      'Designed a modular seven-service e-commerce backend powered by Spring Boot with centralized API Gateway routing, Eureka service discovery, JWT security, Docker, and Kubernetes.',
    problemStatement:
      'Monolithic e-commerce backends tightly couple product catalog, order workflows, and authentication, making independent scaling, fault isolation, and deployment updates difficult as service complexity grows.',
    solution:
      'Decomposed the commerce domain into seven independent Spring Boot services coordinated behind an API Gateway and Eureka service registry, secured via stateless JWT authentication and packaged with Docker and Kubernetes.',
    architecture: [
      {
        layer: 'Edge & Security',
        summary:
          'API Gateway handles centralized request routing while JWT enforces stateless authentication across service boundaries.',
      },
      {
        layer: 'Service Discovery',
        summary:
          'Eureka server registers and resolves service instances dynamically across the seven-service Spring Boot topology.',
      },
      {
        layer: 'Domain Services',
        summary:
          'Dedicated Spring Boot microservices isolate core e-commerce responsibilities into independently deployable units.',
      },
      {
        layer: 'Infrastructure & Orchestration',
        summary:
          'Docker images standardize runtime environments and Kubernetes manages container orchestration and scaling.',
      },
    ],
    implementationDetails:
      'Each domain responsibility runs as an isolated Spring Boot service registering with Eureka on startup. Incoming client traffic enters through the API Gateway, validates JWT tokens, and routes cleanly to downstream containerized services.',
    highlights: [
      'Seven-service Spring Boot architecture',
      'JWT authentication & authorization flow',
      'Eureka service discovery & API Gateway routing',
      'Docker containerization & Kubernetes orchestration',
    ],
    technologies: [
      'Spring Boot',
      'Java',
      'JWT',
      'Eureka',
      'API Gateway',
      'Docker',
      'Kubernetes',
    ],
    githubUrl: 'https://github.com/ashwin2006-ai/Product-Coupon-Order-Microservices',
    liveUrl: null,
    thumbnailType: 'microservices',
    accentColor: 'blue',
  },
];

export const EXPERIENCE_ITEMS = [
  {
    id: 'exp-sih-2025',
    period: '2025',
    badge: 'National Finalist',
    title: 'Smart India Hackathon 2025 Finalist',
    organization: 'National-Level Technical Innovation Challenge',
    location: 'India',
    description:
      'Selected as a National-level finalist at Smart India Hackathon 2025. Contributed to team collaboration, requirement analysis, system design, full-stack implementation, and technical presentation before jury panels.',
  },
  {
    id: 'exp-agentverse',
    period: '24-Hour Sprint',
    badge: 'AI Hackathon',
    title: '24-Hour AI Hackathon Participant — AgentVerse',
    organization: 'AgentVerse AI Innovation Challenge',
    location: 'India',
    description:
      'Collaborated in a 24-hour AI hackathon to design and build AgentVerse, an AI-powered task automation platform from initial concept to live working prototype.',
  },
  {
    id: 'exp-projects',
    period: '2023 – Present',
    badge: 'Academic & Project Engineering',
    title: 'Full-Stack, Backend & AI Systems Development',
    organization: 'Independent & Academic Engineering Projects',
    location: 'Puducherry, India',
    description:
      'Architected a seven-service Spring Boot microservices e-commerce backend (Docker & Kubernetes) and Stagewise Sentinel (Next.js, Express, Python, MongoDB), applying DSA, OOP, DBMS, and REST design principles.',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'cert-java',
    title: 'Java Programming',
    issuer: 'Infosys Springboard',
    focus: 'Core Java, OOP principles, and application logic',
    verificationUrl: null,
  },
  {
    id: 'cert-ai',
    title: 'Introduction to AI',
    issuer: 'Great Learning',
    focus: 'AI foundations, intelligent systems, and practical applications',
    verificationUrl: null,
  },
  {
    id: 'cert-mysql',
    title: 'End to End MySQL: Schema to Subqueries',
    issuer: 'Database Specialization',
    focus: 'Relational schema design, joins, and complex subqueries',
    verificationUrl: null,
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Activity', href: '#activity' },
  { label: 'Contact', href: '#contact' },
];
