import type {
  Project,
  Experience,
  SkillCategory,
  Certification,
  NavLink,
} from "@/types";
import { summary } from "framer-motion/client";

export const personalInfo = {
  name: "Saurabh Raj Kathayat",
  // title: "Frontend Developer",
  // roles: ["Frontend Developer"],
  title: "Computer Science Graduate | IT Assistant",
  roles: ["Computer Science Graduate | IT Assistant"],
  location: "Lokanthali-02, Bhaktapur, Nepal",
  phone: "9819056485",
  email: "kathayatsaurav10@gmail.com",
  github: "https://github.com/saurav101",
  linkedin: "https://linkedin.com/in/saurabh-kathayat-1366bb329",
  // summary:
  //   "Motivated and detail-oriented Frontend Developer with strong expertise in MERN stack development and real-world experience building scalable applications. Experienced in developing dashboards, e-commerce platforms, and management systems. Skilled in React.js, Next.js, TypeScript, REST API integration, authentication, and role-based access control.",
  availability: "Open to Opportunities",
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Education", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  // { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const skillCategories: SkillCategory[] = [
  // {
  //   name: "Frontend",
  //   icon: "🎨",
  //   skills: [
  //     { name: "React.js", icon: "⚛️", level: 92, category: "Frontend" },
  //     { name: "Next.js", icon: "▲", level: 88, category: "Frontend" },
  //     { name: "TypeScript", icon: "🔷", level: 85, category: "Frontend" },
  //     { name: "JavaScript", icon: "🟡", level: 90, category: "Frontend" },
  //     { name: "Tailwind CSS", icon: "🌊", level: 90, category: "Frontend" },
  //     { name: "HTML & CSS", icon: "🌐", level: 95, category: "Frontend" },
  //     { name: "Redux Toolkit", icon: "🗂️", level: 80, category: "Frontend" },
  //     { name: "Framer Motion", icon: "🎬", level: 75, category: "Frontend" },
  //   ],
  // },
  // {
  //   name: "Backend",
  //   icon: "⚙️",
  //   skills: [
  //     { name: "Node.js", icon: "🟢", level: 78, category: "Backend" },
  //     { name: "Express.js", icon: "🚀", level: 75, category: "Backend" },
  //     { name: "REST APIs", icon: "🔗", level: 88, category: "Backend" },
  //     { name: "JWT Auth", icon: "🔐", level: 85, category: "Backend" },
  //   ],
  // },
  // {
  //   name: "Database",
  //   icon: "🗄️",
  //   skills: [
  //     { name: "MongoDB", icon: "🍃", level: 80, category: "Database" },
  //     { name: "MySQL", icon: "🐬", level: 70, category: "Database" },
  //   ],
  // },
  // {
  //   name: "Tools",
  //   icon: "🛠️",
  //   skills: [
  //     { name: "Git & GitHub", icon: "🐙", level: 88, category: "Tools" },
  //     { name: "Postman", icon: "📮", level: 85, category: "Tools" },
  //     { name: "Vercel", icon: "▲", level: 82, category: "Tools" },
  //     { name: "VS Code", icon: "💻", level: 92, category: "Tools" },
  //   ],
  // },
  {
    name: "IT Support",
    icon: "🖥️",
    skills: [
      {
        name: "Computer Hardware Troubleshooting",
        icon: "🖥️",
        category: "IT Support",
        level: 50,
      },
      {
        name: "Windows Installation & Troubleshooting",
        icon: "🪟",
        category: "IT Support",
        level: 50,
      },
      {
        name: "Software Troubleshooting",
        icon: "⚙️",
        category: "IT Support",
        level: 50,
      },
      {
        name: "Computer Maintenance",
        icon: "🔧",
        category: "IT Support",
        level: 50,
      },
    ],
  },
  {
    name: "Networking",
    icon: "🌐",
    skills: [
      {
        name: "Basic LAN Concepts",
        icon: "🔗",
        category: "Networking",
        level: 50,
      },
      {
        name: "Internet Connectivity",
        icon: "📶",
        category: "Networking",
        level: 50,
      },
      {
        name: "Device Connectivity",
        icon: "💻",
        category: "Networking",
        level: 50,
      },
      {
        name: "Network Troubleshooting",
        icon: "🛜",
        category: "Networking",
        level: 50,
      },
    ],
  },
  {
    name: "Technical Support",
    icon: "🛠️",
    skills: [
      {
        name: "Application Troubleshooting",
        icon: "🔍",
        category: "Technical Support",
        level: 50,
      },
      {
        name: "Issue Investigation",
        icon: "🧩",
        category: "Technical Support",
        level: 50,
      },
      {
        name: "Functional Testing",
        icon: "🧪",
        category: "Technical Support",
        level: 50,
      },
      {
        name: "Workflow Validation",
        icon: "📋",
        category: "Technical Support",
        level: 50,
      },
      {
        name: "Data Verification",
        icon: "✅",
        category: "Technical Support",
        level: 50,
      },
    ],
  },
  {
    name: "Professional Skills",
    icon: "🤝",
    skills: [
      {
        name: "Team Collaboration",
        icon: "👥",
        category: "Professional Skills",
        level: 50,
      },
      {
        name: "Technical Documentation",
        icon: "📝",
        category: "Professional Skills",
        level: 50,
      },
      {
        name: "Problem-Solving",
        icon: "🧠",
        category: "Professional Skills",
        level: 50,
      },
      {
        name: "Adaptability",
        icon: "🔄",
        category: "Professional Skills",
        level: 50,
      },
      {
        name: "Good Communication Skills",
        icon: "💬",
        category: "Professional Skills",
        level: 50,
      },
      {
        name: "Attention to Detail",
        icon: "🎯",
        category: "Professional Skills",
        level: 50,
      },
    ],
  },
];

export const experiences: Experience[] = [
  {
    id: "autonomous",
    company: "Autonomous Technology Pvt. Ltd.",
    role: "Frontend Developer",
    period: "Jan 2026 – Apr 2026",
    location: "Nepal",
    current: true,
    description: [
      // "Developed production-ready applications using React, Next.js, and TypeScript",
      // "Implemented JWT authentication and protected routes with role-based access control",
      // "Built reusable UI components and interactive dashboards",
      // "Collaborated with backend teams to integrate REST APIs seamlessly",
      // "Optimized application performance through code splitting and lazy loading",
      "Tested application functionality and validated user workflows across pharmacy, inventory, reporting, and user management modules.",
      "Identified application errors and collaborated with team members to investigate and resolve functionality-related issues.",
    ],
    projects: [
      "E-Pharma (Pharmacy Management System)",
      "Multiple Security Services (Operations Dashboard)",
      "Namaste Jewellers (E-commerce Store)",
      "Manu Gems Jewellery (E-commerce Platform)",
    ],
    tech: [
      "React",
      "Next.js",
      "TypeScript",
      "React Query",
      "Tailwind CSS",
      "JWT",
    ],
  },
  {
    id: "xittoo",
    company: "Xittoo Tech Pvt. Ltd.",
    role: "React Web Developer Intern",
    period: "Mar 2025 – Jun 2025",
    location: "Nepal",
    current: false,
    description: [
      // "Built responsive UIs using React.js and Material UI",
      // "Implemented search, filtering, pagination, and RBAC features",
      // "Developed multi-tenant restaurant management system",
      // "Created a job listing and application platform",
      // "Worked with REST APIs and state management solutions",
      "Investigated application and API integration issues in collaboration with backend developers.",
      "Performed functional testing and workflow validation to identify and resolve application issues.",
    ],
    projects: ["RMS Admin Dashboard", "CareerForge Job Portal"],
    tech: ["React.js", "Material UI", "JavaScript", "REST APIs", "Redux"],
  },
];

export const projects: Project[] = [
  {
    id: "epharma",
    title: "E-Pharma",
    shortTitle: "PMS",
    description: "Pharmacy Management System with role-based dashboards",
    longDescription:
      "A comprehensive pharmacy management system featuring role-based access control for admins, pharmacists, and staff. Includes inventory management, prescription tracking, sales analytics, and real-time dashboards built with Next.js and React Query for optimal data fetching.",
    tech: [
      "Next.js",
      "TypeScript",
      "React Query",
      "Tailwind CSS",
      "JWT",
      "REST API",
    ],
    features: [
      "Role-based access control (Admin, Pharmacist, Staff)",
      "Real-time inventory tracking and alerts",
      "Prescription management and history",
      "Sales analytics and reporting dashboard",
      "JWT authentication with protected routes",
    ],
    category: "Management System",
    liveUrl: "https://pharmacy.autonomoustechnology.net/home",
    imageGradient: "from-emerald-500 to-teal-600",
  },
  {
    id: "msd",
    title: "Multiple Security Services",
    shortTitle: "MSD",
    description: "Operations dashboard with analytics and content management",
    longDescription:
      "An advanced operations dashboard for a security services company, featuring real-time analytics, staff management, incident reporting, and content management. Built with React and Chart.js for comprehensive data visualization.",
    tech: ["React", "Tailwind CSS", "Chart.js", "REST API", "JWT"],
    features: [
      "Real-time operations monitoring dashboard",
      "Staff and patrol management",
      "Incident reporting and tracking",
      "Analytics with interactive charts",
      "Content management system (CMS)",
    ],
    category: "Dashboard",
    liveUrl: "https://multiplesecurities.com/",
    imageGradient: "from-blue-500 to-indigo-600",
  },
  {
    id: "namaste-jewellers",
    title: "Namaste Jewellers",
    shortTitle: "JES",
    description: "Full-featured e-commerce store with cart and checkout",
    longDescription:
      "A complete e-commerce platform for a jewellery store featuring product catalog, cart management, checkout flow, user authentication, and order tracking. Implements Redux Toolkit for state management and a seamless shopping experience.",
    tech: ["React", "Redux Toolkit", "Tailwind CSS", "REST API", "JWT"],
    features: [
      "Product catalog with filtering and search",
      "Shopping cart and wishlist",
      "Secure checkout flow",
      "User authentication and profiles",
      "Order history and tracking",
    ],
    category: "E-Commerce",
    liveUrl: "https://ecommerce.autonomoustechnology.net/",
    imageGradient: "from-yellow-500 to-orange-600",
  },
  {
    id: "manu-gems",
    title: "Manu Gems Jewellery",
    shortTitle: "JEP",
    description:
      "E-commerce platform with product filtering and order management",
    longDescription:
      "A feature-rich e-commerce platform for luxury jewellery, offering advanced product filtering, multiple payment options, order management, and an admin panel for inventory control and sales reporting.",
    tech: ["React", "TypeScript", "Tailwind CSS", "REST API"],
    features: [
      "Advanced product filtering and sorting",
      "Multi-category jewellery catalog",
      "Admin panel for inventory management",
      "Order management system",
      "Responsive mobile-first design",
    ],
    category: "E-Commerce",
    imageGradient: "from-pink-500 to-rose-600",
  },
  {
    id: "rms",
    title: "RMS Admin Dashboard",
    shortTitle: "RMS",
    description: "Multi-tenant restaurant management system",
    longDescription:
      "A sophisticated multi-tenant restaurant management system with features for menu management, order processing, table reservations, staff management, and comprehensive analytics. Built with React.js and Material UI for a polished admin experience.",
    tech: ["React.js", "Material UI", "JavaScript", "Redux", "REST API"],
    features: [
      "Multi-tenant architecture",
      "Menu and order management",
      "Table reservation system",
      "Staff and role management",
      "Sales analytics and reports",
    ],
    category: "Dashboard",
    liveUrl: "https://xittoorms.com/",
    imageGradient: "from-orange-500 to-amber-600",
  },
  {
    id: "careerforge",
    title: "CareerForge",
    shortTitle: "Job Portal",
    description: "Job listing and application platform",
    longDescription:
      "A comprehensive job portal connecting employers and job seekers with features for job posting, advanced search, application management, resume uploads, and employer dashboards. Built with React.js with a focus on UX and accessibility.",
    tech: ["React.js", "Material UI", "JavaScript", "REST API"],
    features: [
      "Job search with advanced filters",
      "Resume upload and management",
      "Application tracking system",
      "Employer dashboard for job postings",
      "Email notifications",
    ],
    category: "Web App",
    imageGradient: "from-violet-500 to-purple-600",
  },
  {
    id: "blog",
    title: "Blog Application",
    shortTitle: "Blog",
    description: "Full CRUD blog platform built with Next.js",
    longDescription:
      "A full-featured blog application with rich text editing, categories, tags, comments, and an SEO-optimized frontend. Built with Next.js for server-side rendering and optimal performance.",
    tech: ["Next.js", "TypeScript", "MongoDB", "Tailwind CSS"],
    features: [
      "Rich text editor for blog posts",
      "Categories and tags system",
      "Comment functionality",
      "SEO optimization with metadata",
      "Server-side rendering for performance",
    ],
    category: "Web App",
    imageGradient: "from-cyan-500 to-blue-600",
  },
  {
    id: "heart-disease",
    title: "Heart Disease Predictor",
    shortTitle: "ML App",
    description: "ML-based prediction system using Flask and React",
    longDescription:
      "A machine learning-powered web application that predicts heart disease risk based on patient data. Features a React frontend for data input, a Flask backend running an ML model, and clear visualization of prediction results with confidence scores.",
    tech: ["React", "Python", "Flask", "Machine Learning", "REST API"],
    features: [
      "ML model trained on heart disease dataset",
      "Interactive form for patient data input",
      "Risk prediction with confidence score",
      "Visual result presentation",
      "Flask REST API backend",
    ],
    category: "ML App",
    imageGradient: "from-red-500 to-pink-600",
  },
];

export const certifications: Certification[] = [
  {
    id: "cisco",
    title: "Cisco Networking Certificate",
    issuer: "Cisco",
    date: "2022",
    description:
      "Fundamental networking concepts including network protocols, IP addressing, routing, and switching. Covers both theoretical knowledge and practical implementation.",
    color: "from-blue-500 to-cyan-500",
    certificateUrl: "/it essential certified.pdf",
  },
  {
    id: "mern",
    title: "MERN Stack Training",
    issuer: "Broadway Infosys",
    date: "2024",
    description:
      "Comprehensive full-stack development training covering MongoDB, Express.js, React.js, and Node.js. Includes REST API development, authentication, and deployment.",
    color: "from-green-500 to-emerald-500",
    certificateUrl: "/mern certificate.pdf",
  },
];

export const education = [
  {
    degree:
      "Bachelor of Science in Computer Science and Information Technology",
    institution: "Samriddhi College, Bhaktapur, Nepal",
    period: "2077–2081 (2020–2024)",
    grade: "Overall Percentage: 72.02%",
    description:
      "Bachelor of Science in Computer Science and Information Technology",
  },
  {
    degree: "Higher Secondary Education (Science)",
    institution: "V.S. Niketan Secondary School, Kathmandu, Nepal",
    period: "2075–2077 (2018–2020)",
    grade: "CGPA: 3.12",
    description: "Higher Secondary Education in Science",
  },
  {
    degree: "Secondary Education Examination (SEE)",
    institution: "Sunshine Secondary English School, Biratnagar, Nepal",
    period: "2074 (2018)",
    grade: "GPA: 3.55",
    description: "Secondary Education Examination (SEE)",
  },
];
