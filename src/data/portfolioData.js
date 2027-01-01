// Centralized factual portfolio data — preserved strictly from the existing portfolio.

export const personalInfo = {
  name: "Praveen Kumar",
  initials: "PK",
  handle: "Praveen.dev",
  primaryRole: "Full Stack Developer",
  typedRoles: [
    "Full Stack Developer",
    "MERN Stack Specialist",
    "Laravel + PHP + MySQL",
    "Docker & CI/CD Enthusiast",
  ],
  location: "Madurai & Coimbatore, India",
  email: "praveen200317@gmail.com",
  github: "https://github.com/PraveenS-dev",
  linkedin: "https://www.linkedin.com/in/praveen-kumar-b445192ab",
  resumeUrl: "/Praveen_kumar_FullStack_Resume.pdf",
  resumeFilename: "Praveen-Kumar-Resume",
  profileImage: "/profile.jpg",
  tagline: "Let’s build something amazing together.",
};

export const aboutContent = {
  paragraphs: [
    "Hi, I’m Praveen Kumar, a Full Stack Developer specializing in Laravel & MERN stack. I enjoy building high-performance, real-time applications that combine clean architecture with modern, engaging UI/UX. My experience includes multi-role platforms, scalable APIs, and delivering end-to-end solutions that solve real-world business challenges.",
    "I’m also passionate about DevOps practices like Docker and CI/CD, ensuring every project is production-ready and maintainable. I stay curious, constantly exploring new tools and frameworks to create efficient, scalable, and impactful solutions. For me, development is not just about code—it’s about crafting digital experiences that make a difference.",
  ],
  highlights: [
    {
      label: "Core Stacks",
      value: "Laravel & MERN",
      detail: "End-to-end architecture with PHP, React, Node.js, Express, MySQL & MongoDB",
    },
    {
      label: "Real-Time & Mobile",
      value: "Socket.IO & React Native",
      detail: "Live messaging, multi-role workflows, and cross-platform Expo apps",
    },
    {
      label: "Delivery & DevOps",
      value: "Docker, CI/CD & AWS",
      detail: "Containerized builds, Nginx reverse proxies, EC2 & S3 deployments",
    },
  ],
};

export const skillCategories = [
  {
    id: "frontend",
    category: "Frontend",
    subtitle: "Modern UI systems, web & cross-platform mobile",
    accent: "from-cyan-400/20 via-sky-500/10 to-transparent",
    borderHover: "group-hover:border-cyan-400/40",
    span: "md:col-span-7",
    items: [
      { name: "React", key: "react", note: "SPA & Hooks" },
      { name: "Tailwind", key: "tailwind", note: "Design Systems" },
      { name: "Bootstrap", key: "bootstrap", note: "Responsive Grids" },
      { name: "TypeScript", key: "typescript", note: "Type-Safe Apps" },
      { name: "JavaScript", key: "javascript", note: "ES6+ Core" },
      { name: "React Native", key: "react-native", note: "Mobile Apps" },
      { name: "HTML5", key: "html5", note: "Semantic Markup" },
      { name: "CSS3", key: "css3", note: "Modern Layouts" },
    ],
  },
  {
    id: "backend",
    category: "Backend",
    subtitle: "APIs, real-time sockets & auth architecture",
    accent: "from-violet-500/20 via-indigo-500/10 to-transparent",
    borderHover: "group-hover:border-violet-400/40",
    span: "md:col-span-5",
    items: [
      { name: "Laravel", key: "laravel", note: "PHP Framework" },
      { name: "Node.js", key: "nodejs", note: "Runtime Engine" },
      { name: "Express.js", key: "express", note: "API Routing" },
      { name: "PHP", key: "php", note: "Server Logic" },
      { name: "REST APIs", key: "rest", note: "Clean Endpoints" },
      { name: "JWT Auth", key: "jwt", note: "Token Security" },
      { name: "Socket.IO", key: "socketio", note: "Real-Time Sync" },
    ],
  },
  {
    id: "cloud",
    category: "Cloud & Deployment",
    subtitle: "Production hosting, Linux servers & proxies",
    accent: "from-blue-500/20 via-cyan-500/10 to-transparent",
    borderHover: "group-hover:border-blue-400/40",
    span: "md:col-span-5",
    items: [
      { name: "AWS EC2", key: "aws-ec2", note: "Cloud Compute" },
      { name: "AWS S3", key: "aws-s3", note: "Object Storage" },
      { name: "Linux", key: "linux", note: "Server Ops" },
      { name: "Nginx", key: "nginx", note: "Reverse Proxy" },
    ],
  },
  {
    id: "tools",
    category: "Tools & Others",
    subtitle: "Containers, version control & automation",
    accent: "from-sky-500/20 via-blue-500/10 to-transparent",
    borderHover: "group-hover:border-sky-400/40",
    span: "md:col-span-7",
    items: [
      { name: "Docker", key: "docker", note: "Containers" },
      { name: "Git", key: "git", note: "Version Control" },
      { name: "GitHub", key: "github", note: "Collaboration" },
      { name: "Postman", key: "postman", note: "API Testing" },
      { name: "CI/CD", key: "cicd", note: "Pipelines" },
    ],
  },
  {
    id: "database",
    category: "Database",
    subtitle: "Relational & document persistence",
    accent: "from-emerald-400/18 via-cyan-500/10 to-transparent",
    borderHover: "group-hover:border-emerald-400/40",
    span: "md:col-span-7",
    items: [
      { name: "MySQL", key: "mysql", note: "Relational SQL" },
      { name: "MongoDB", key: "mongodb", note: "NoSQL Documents" },
    ],
  },
  {
    id: "integrations",
    category: "Integrations",
    subtitle: "Secure payment gateway workflows",
    accent: "from-indigo-500/20 via-cyan-500/10 to-transparent",
    borderHover: "group-hover:border-indigo-400/40",
    span: "md:col-span-5",
    items: [{ name: "Razorpay", key: "razorpay", note: "Escrow & Checkout" }],
  },
];

export const experiences = [
  {
    id: "elroi",
    role: "Full Stack Developer",
    company: "Elroi Software Solutions",
    location: "Madurai",
    duration: "Jun 2026 – Present",
    status: "Current Role",
    description:
      "Developing and maintaining ERP solutions focused on Accounting and Inventory Management using PHP and Laravel. Working on modules such as sales, purchase, GST, payroll, leave management, and user permissions while implementing new features, fixing bugs, and optimizing existing functionalities.",
    focusTags: ["PHP", "Laravel", "ERP", "Accounting", "Inventory", "GST & Payroll"],
  },
  {
    id: "ardhas-ft",
    role: "Full Stack Developer",
    company: "Ardhas Technology",
    location: "Coimbatore",
    duration: "Oct 2024 – May 2026",
    status: "Full-Time",
    description:
      "Developing scalable web applications using Laravel, React, and Docker. Designed and deployed dual backend architecture (Laravel + Node.js) with CI/CD pipelines.",
    focusTags: ["Laravel", "React", "Node.js", "Docker", "CI/CD"],
  },
  {
    id: "ardhas-intern",
    role: "Web Developer Intern",
    company: "Ardhas Technology",
    location: "Coimbatore",
    duration: "Jun 2024 – Sep 2024",
    status: "Internship",
    description:
      "Assisted in backend API development and frontend integrations. Contributed to Docker containerization and deployment workflows.",
    focusTags: ["REST APIs", "Frontend Integration", "Docker", "Deployment"],
  },
  {
    id: "digital-garage",
    role: "Web Developer Intern",
    company: "Digital Garage",
    location: "Coimbatore",
    duration: "Jan 2024 – May 2024",
    status: "Internship",
    description:
      "Built responsive UI components with React & Tailwind. Supported Laravel + MySQL backend and optimized database queries.",
    focusTags: ["React", "Tailwind", "Laravel", "MySQL"],
  },
];

export const projects = [
  {
    id: "lanceo",
    index: "01",
    category: "Full-Stack SaaS Platform",
    title: "Lanceo – Freelance Marketplace",
    description:
      "A full-stack freelance marketplace platform connecting clients and freelancers. Features project management, milestone-based payments, real-time communication, and secure payment processing with an escrow-based workflow.",
    tech: [
      "React",
      "Node.js",
      "Express.js",
      "TypeScript",
      "MongoDB",
      "Socket.IO",
      "Razorpay",
      "AWS EC2",
    ],
    link: "https://github.com/PraveenS-dev/Lanceo",
    live_link: "https://www.lanceo.novrix.online/login",
    accent: "cyan",
    architecture: "Escrow Milestones • Real-Time Sockets • AWS EC2",
    visualType: "marketplace",
  },
  {
    id: "jobseekr-mobile",
    index: "02",
    category: "Cross-Platform Mobile App",
    title: "JobSeekr Mobile App",
    description:
      "A cross-platform job recruitment mobile application built with React Native and Expo. Enables job seekers to explore opportunities, manage applications, connect with employers, and access real-time chat functionality.",
    tech: ["React Native", "Expo", "Node.js", "MongoDB", "REST APIs", "Socket.IO"],
    link: "https://github.com/PraveenS-dev/jobseekr-mobile",
    accent: "violet",
    architecture: "React Native + Expo • Application Tracker • Live Chat",
    visualType: "mobile",
  },
  {
    id: "jobseekr-platform",
    index: "03",
    category: "Multi-Role Web Platform",
    title: "JobSeekr Platform",
    description:
      "A full-stack recruitment platform built with React, Laravel, and Node.js. Supports job seekers, employers, and admins with real-time features.",
    tech: ["React", "Laravel", "Node.js", "Docker", "MySQL", "MongoDB"],
    link: "https://github.com/PraveenS-dev/jobseekr-platform",
    live_link: "https://jobseekr.novrix.online/",
    accent: "blue",
    architecture: "Dual Backend (Laravel + Node) • Dockerized • MySQL & MongoDB",
    visualType: "platform",
  },
  {
    id: "mern-crud",
    index: "04",
    category: "Full-Stack Web Application",
    title: "MERN Project",
    description:
      "Medium-sized project using MERN stack with authentication, dashboard, and CRUD operations.",
    tech: ["MongoDB", "Express", "React", "Node.js"],
    link: "https://github.com/PraveenS-dev/mern-secure-crud-app",
    accent: "emerald",
    architecture: "Secure Auth • Interactive Dashboard • CRUD Operations",
    visualType: "dashboard",
  },
];

// Dynamically computed factual counts — zero invented statistics
export const totalSkillsCount = skillCategories.reduce(
  (sum, group) => sum + group.items.length,
  0
);

export const portfolioStats = [
  {
    value: projects.length,
    suffix: "",
    label: "Featured Projects",
    sublabel: "Web, Mobile & Full-Stack",
  },
  {
    value: totalSkillsCount,
    suffix: "",
    label: "Technologies Used",
    sublabel: `Across ${skillCategories.length} stack categories`,
  },
  {
    value: experiences.length,
    suffix: "",
    label: "Career Milestones",
    sublabel: "ERP, Full-Stack & Internships",
  },
  {
    value: 2024,
    suffix: "–Now",
    label: "Active Journey",
    sublabel: "Building in production",
    isYear: true,
  },
];

export const navLinks = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];
