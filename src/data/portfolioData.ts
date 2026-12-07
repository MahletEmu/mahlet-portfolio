export interface Project {
  id: string;
  number: string;
  title: string;
  category: "Full Stack" | "Frontend";
  badge: string;
  tagline: string;
  shortDescription: string;
  image: string;
  techStack: string[];
  featured: boolean;
  githubUrl?: string;
  liveUrl?: string;
  certificateId?: string;
  caseStudy: {
    overview: string;
    problem: string;
    solution: string;
    coreFeatures: string[];
    technicalArchitecture: string[];
    keyDecisions: string[];
    outcomes: string;
  };
}

export interface SkillCategory {
  title: string;
  iconName: string;
  tag: string;
  accent: string;
  skills: {
    name: string;
    highlight?: boolean;
    color?: string;
  }[];
}

export const PERSONAL_INFO = {
  name: "Mahlet Nigussie",
  eyebrow: "SOFTWARE ENGINEERING STUDENT",
  headline: "Building practical web experiences.",
  intro:
    "I'm Mahlet Nigussie, a fourth-year Software Engineering student at Bahir Dar University. I enjoy building clean, responsive web applications and learning new technologies through hands-on projects.",
  supportingStatement:
    "Passionate about building practical websites, learning modern web tools, and turning creative ideas into useful applications.",
  aboutHeading: "Curious developer. Learning and building through code.",
  aboutStory: [
    "I'm a fourth-year Software Engineering student at Bahir Dar University in Ethiopia. I enjoy building clean, responsive, and easy-to-use web applications using tools like React and JavaScript.",
    "I love learning by doing—turning ideas into working websites, exploring new technologies, and continuously improving my coding skills with every project I create."
  ],
  education: {
    institution: "Bahir Dar University",
    location: "Bahir Dar, Ethiopia",
    degree: "B.Sc. in Software Engineering",
    level: "Fourth-Year Student",
    expectedGraduation: "Expected 2028",
    availability:
      "I'm open to software engineering internships and collaborative development projects where I can contribute, learn, and grow."
  },
  contacts: {
    email: "mimisha1513@gmail.com",
    phone: "+251 937 762 030",
    location: "Bahir Dar, Ethiopia",
    github: "https://github.com/MahletEmu",
    linkedin: "https://www.linkedin.com/in/mahlet-nigussie-alamneh/",
    telegram: "https://t.me/I_Aleme21",
    telegramHandle: "@I_Aleme21",
    cvUrl: "/Mahlet_Nigussie_CV.pdf"
  },
  codeSnippet: {
    developer: "Mahlet Nigussie",
    role: "Software Engineering Student",
    university: "Bahir Dar University",
    focus: ["Full-Stack", "Frontend", "AI Workflows"],
    status: "Open for Opportunities"
  }
};

export const PROJECTS: Project[] = [
  {
    id: "weather-app",
    number: "01",
    title: "WeatherApp — Live Forecast",
    category: "Frontend",
    badge: "Live Weather App",
    tagline: "Responsive weather dashboard showing current weather and 5-day forecasts.",
    shortDescription:
      "A clean weather web app showing real-time temperature, humidity, wind speed, and a 5-day forecast using live weather data.",
    image: "/images/weather-app.jpg",
    techStack: ["HTML5", "CSS3", "JavaScript", "Axios", "SheCodes Weather API"],
    featured: false,
    githubUrl: "https://github.com/MahletEmu",
    liveUrl: "https://my-weather-app-first.netlify.app/",
    certificateId: "cert-weather",
    caseStudy: {
      overview:
        "A frontend project built with HTML, CSS, and JavaScript to fetch live weather data and update the page dynamically.",
      problem:
        "Checking local weather and upcoming forecasts should be quick, simple, and easy to read on both mobile and desktop screens.",
      solution:
        "Built a responsive weather web app using JavaScript and Axios to search any city, display current weather details, and render a 5-day forecast.",
      coreFeatures: [
        "Search any city with Addis Ababa loaded by default",
        "Shows live temperature, humidity, and wind speed",
        "Displays 5-day forecast cards with daily high and low temperatures",
        "Formats dates and weekdays from the live weather response",
        "Responsive layout designed to look clean on phones and computers"
      ],
      technicalArchitecture: [
        "Separate JavaScript functions for fetching weather data and updating the page",
        "Axios requests with clear handling when a city is not found"
      ],
      keyDecisions: [
        "Built with pure HTML, CSS, and JavaScript to strengthen core frontend fundamentals",
        "Kept the interface simple so the current weather and forecast stand out clearly"
      ],
      outcomes:
        "Helped me build strong fundamentals in JavaScript, working with live APIs, and responsive CSS."
    }
  },
  {
    id: "world-clock",
    number: "02",
    title: "World Clock — Timezone Interface",
    category: "Frontend",
    badge: "Live Clock App",
    tagline: "Live multi-city world clock that updates every second across timezones.",
    shortDescription:
      "An interactive world clock showing live time and dates across different cities around the world, including automatic detection of your local timezone.",
    image: "/images/world-clock.png",
    techStack: ["HTML5", "CSS3", "JavaScript", "Moment.js", "Moment Timezone"],
    featured: false,
    githubUrl: "https://github.com/MahletEmu",
    liveUrl: "https://my-first-world-clock-pro.netlify.app/",
    certificateId: "cert-world-clock",
    caseStudy: {
      overview:
        "A practical frontend project built to compare live times across different countries and timezones in one view.",
      problem:
        "Checking the exact current time in different cities around the world manually can easily lead to mistakes.",
      solution:
        "Built a live world clock using JavaScript, Moment.js, and Moment Timezone that updates hours, minutes, and seconds every second.",
      coreFeatures: [
        "Live clock updating every second with hours, minutes, and seconds",
        "Default city cards for Addis Ababa and Sydney",
        "City selector dropdown to check the time in major global cities",
        "Detects the visitor's local browser timezone automatically",
        "Displays clean formatted dates alongside each city clock"
      ],
      technicalArchitecture: [
        "Timezone lookup and formatting handled with Moment Timezone",
        "1-second interval timer updating the displayed city times cleanly"
      ],
      keyDecisions: [
        "Kept time formatting functions separate from the page update code for readability",
        "Added a quick reset link to return to the default multi-city clock view"
      ],
      outcomes:
        "Strengthened my skills in JavaScript timing functions, working with date/time libraries, and clean UI styling."
    }
  },
  {
    id: "poem-generator",
    number: "03",
    title: "Poem Generator — Creative AI Interface",
    category: "Frontend",
    badge: "AI Poem App",
    tagline: "Interactive web app that creates short 4-line Ethiopian poems from any topic.",
    shortDescription:
      "A creative web app that connects to an AI API to generate 4-line Ethiopian poems with a smooth typing animation.",
    image: "/images/poem-generator.png",
    techStack: ["HTML5", "CSS3", "JavaScript", "Axios", "SheCodes AI API", "TypewriterJS"],
    featured: false,
    githubUrl: "https://github.com/MahletEmu",
    liveUrl: "https://ethiopian-poem-generator.netlify.app/",
    certificateId: "cert-poem-generator",
    caseStudy: {
      overview:
        "A creative frontend project combining a simple form interface, an AI text API, and animated poem output.",
      problem:
        "Generated text looks plain when it just appears all at once without feedback while waiting.",
      solution:
        "Created an interactive poem generator where users enter any topic, see a loading message, and watch the generated 4-line Ethiopian poem type onto the screen.",
      coreFeatures: [
        "Simple topic input form with instant submit handling",
        "Clear AI prompt setup to generate short 4-line Ethiopian poems",
        "Loading indicator shown while waiting for the poem response",
        "Smooth typing animation powered by TypewriterJS",
        "Clean, distraction-free layout focused on reading the poem"
      ],
      technicalArchitecture: [
        "Sends the user's topic to the SheCodes AI API using Axios",
        "Passes the returned poem text into TypewriterJS for live typing animation"
      ],
      keyDecisions: [
        "Set clear rules in the prompt so every poem stays short (4 lines) and consistent",
        "Added a loading state so users always know the poem is being generated"
      ],
      outcomes:
        "Gave me hands-on experience connecting a frontend UI to an AI API and adding smooth text animations."
    }
  },
  {
    id: "interconnect",
    number: "04",
    title: "InterConnect",
    category: "Full Stack",
    badge: "Featured Internship Platform",
    tagline: "Bridging the gap between university students and regional internship opportunities.",
    shortDescription:
      "A comprehensive internship discovery platform built to connect university students with vetted company internship opportunities and streamline application workflows.",
    image: "/images/interconnect.jpg",
    techStack: ["Next.js 14", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "RLS", "Framer Motion"],
    featured: true,
    githubUrl: "https://github.com/MahletEmu",
    liveUrl: "https://inter-connect-gamma.vercel.app/",
    caseStudy: {
      overview:
        "InterConnect was engineered to solve the fragmented internship placement process faced by students in Ethiopia. It provides a centralized ecosystem where students can discover, filter, and track internship applications, while organizations can list verified openings and manage candidate pipelines.",
      problem:
        "Students frequently struggle to find structured internship openings, often relying on scattered social media posts or offline word-of-mouth with no way to track application status or verify legitimacy.",
      solution:
        "Engineered a full-stack App Router Next.js platform integrated with Supabase PostgreSQL, incorporating fine-grained Row-Level Security (RLS), multi-tenant role authentication (Students & Recruiters), and intelligent faceted search filters.",
      coreFeatures: [
        "Student & Recruiter dual-role authentication with protected route middleware",
        "Dynamic internship directory with faceted filtering by city, industry, and academic department",
        "Company directory profiles showcasing organizational culture and active openings",
        "Application tracking dashboard allowing students to monitor candidate review states",
        "Saved internships bookmarking system for later review",
        "Granular Supabase Row-Level Security (RLS) data access policies"
      ],
      technicalArchitecture: [
        "Next.js 14 App Router with React Server Components for fast initial data fetches",
        "Supabase PostgreSQL with relational migrations and strict RLS access policies",
        "Client-side UI states powered by Framer Motion and Tailwind CSS"
      ],
      keyDecisions: [
        "Implemented PostgreSQL Row-Level Security directly at database layer to prevent unauthorized cross-tenant profile updates",
        "Utilized Next.js App Router route groups to cleanly decouple public directory routes from authenticated student/recruiter dashboards"
      ],
      outcomes:
        "Delivered a production-ready application architecture addressing real student placement pain points with verified data models and secure multi-tenant access."
    }
  },
  {
    id: "cognita",
    number: "05",
    title: "Cognita — AI Study Assistant",
    category: "Full Stack",
    badge: "AI Workflow Engine",
    tagline: "Context-aware AI study companion with automated quiz generation and material synthesis.",
    shortDescription:
      "An intelligent study assistant leveraging the Google Gemini API to analyze study materials, generate interactive quizzes, and structure personalized study planners.",
    image: "/images/cognita.png",
    techStack: ["Next.js 16", "TypeScript", "Google Gemini API", "Supabase SSR", "MongoDB", "Tailwind CSS", "unpdf"],
    featured: true,
    githubUrl: "https://github.com/MahletEmu",
    liveUrl: "https://cognita-ai-study.vercel.app/",
    caseStudy: {
      overview:
        "Cognita explores modern generative AI capabilities tailored directly to academic workflows. It extracts context from course notes and PDF textbooks, enabling contextual Q&A, automatic quiz generation with instant feedback, and structured revision scheduling.",
      problem:
        "Students often face cognitive overload when reviewing dense course materials and lack interactive ways to test their understanding before examinations.",
      solution:
        "Built a modern full-stack web application with Next.js 16 and Google Gemini API integration, featuring asynchronous document text extraction, interactive study chat with pre-engineered prompt pills, and an automated assessment engine.",
      coreFeatures: [
        "Document ingestion and text parsing using unpdf for PDF lecture slides and textbooks",
        "Interactive AI study chat interface with dynamic topic prompt pills",
        "Automated quiz generator producing multiple-choice assessments with instant scoring",
        "Personalized study planner with task deadlines and completion status tracking",
        "Supabase SSR authentication combined with MongoDB document persistence",
        "Bilingual language context support (English & Amharic)"
      ],
      technicalArchitecture: [
        "Next.js 16 App Router with server-side Gemini API interaction ensuring secure API key isolation",
        "Document-to-text pipeline extracting relevant contextual sections for LLM prompting",
        "Hybrid database persistence utilizing Supabase SSR Auth and MongoDB collections"
      ],
      keyDecisions: [
        "Encapsulated Gemini API calls in server-side API routes to prevent client token leakage",
        "Implemented structured JSON prompt schemas to ensure consistent quiz parsing and scoring"
      ],
      outcomes:
        "Created an end-to-end AI study workflow application demonstrating real integration of generative models, file processing, and stateful user dashboards."
    }
  },
  {
    id: "house-rental",
    number: "06",
    title: "Everlight Homes — Rental Marketplace",
    category: "Full Stack",
    badge: "Property Marketplace",
    tagline: "Modern house rental marketplace with transparent broker commission calculation.",
    shortDescription:
      "A full-stack property rental platform engineered with Next.js and MongoDB, featuring verified property listings, inquiry workflows, and automated commission calculations.",
    image: "/images/house-rental.jpg",
    techStack: ["Next.js 16", "TypeScript", "MongoDB", "Mongoose", "Cloudinary", "Jose JWT", "Bcryptjs", "Zod", "TSX"],
    featured: true,
    githubUrl: "https://github.com/MahletEmu",
    liveUrl: "https://everlight-homes-seven.vercel.app/",
    caseStudy: {
      overview:
        "Everlight Homes Ethiopia addresses the opacity in urban rental transactions by providing verified property catalogs, transparent fee calculation, and direct tenant-to-owner inquiry channels.",
      problem:
        "Renters in Ethiopian cities frequently face unverified listings, unexpected broker fees, and lack of transparency during property inspections and inquiries.",
      solution:
        "Architected a robust Next.js application with Mongoose schemas, Cloudinary media CDN, Zod request validation, and an automated commission calculation algorithm backed by unit tests.",
      coreFeatures: [
        "Property discovery catalog with multi-attribute filtering (city, price, property type, amenities)",
        "Verified property detail views with Cloudinary image galleries and landlord badges",
        "Inquiry modal and dispute resolution workflow modals",
        "Transparent broker commission calculation module with automated unit test suite",
        "Secure stateless JWT authentication with jose and salted bcrypt password hashing",
        "Bilingual interface supporting both Amharic and English localization"
      ],
      technicalArchitecture: [
        "Mongoose ODM models for Properties, Users, and Inquiries with schema-level validation",
        "Stateless session management using signed HTTP-only JWT cookies",
        "Unit test coverage for core business logic using tsx test runner"
      ],
      keyDecisions: [
        "Separated financial commission rules into pure testable utility functions with 100% test coverage",
        "Adopted Cloudinary dynamic image transformations to ensure fast loading on mobile networks"
      ],
      outcomes:
        "Engineered a production-ready rental marketplace architecture emphasizing data integrity, unit testing, and localized user experience."
    }
  }
];

export interface TechSkill {
  name: string;
  category: string;
  icon: string;
  bgColor: string;
  borderColor: string;
}

export const TECH_SKILLS: TechSkill[] = [
  {
    name: "HTML5",
    category: "Semantic Web Structure",
    icon: "html",
    bgColor: "bg-orange-500/10",
    borderColor: "border-orange-500/30"
  },
  {
    name: "CSS3",
    category: "Responsive Layouts & Styling",
    icon: "css",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/30"
  },
  {
    name: "JavaScript",
    category: "Core Language (ES6+)",
    icon: "js",
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-500/30"
  },
  {
    name: "React.js",
    category: "UI Component Library",
    icon: "react",
    bgColor: "bg-cyan-500/10",
    borderColor: "border-cyan-500/30"
  },
  {
    name: "Node.js",
    category: "Server Runtime & APIs",
    icon: "node",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/30"
  },
  {
    name: "Express.js",
    category: "Backend Web Framework",
    icon: "express",
    bgColor: "bg-slate-500/15",
    borderColor: "border-slate-500/30"
  },
  {
    name: "MySQL",
    category: "Relational Database",
    icon: "mysql",
    bgColor: "bg-sky-500/10",
    borderColor: "border-sky-500/30"
  },
  {
    name: "MongoDB",
    category: "NoSQL Document Database",
    icon: "mongodb",
    bgColor: "bg-green-500/10",
    borderColor: "border-green-500/30"
  },
  {
    name: "Git & GitHub",
    category: "Version Control & Collaboration",
    icon: "git",
    bgColor: "bg-orange-600/10",
    borderColor: "border-orange-600/30"
  }
];

export const MASTERED_SKILLS = TECH_SKILLS;

export const STATS = [
  {
    icon: "Calendar",
    value: "4th Year",
    label: "Software Engineering Student"
  },
  {
    icon: "Code2",
    value: "6",
    label: "Projects Completed"
  },
  {
    icon: "GraduationCap",
    value: "Bahir Dar",
    label: "University, Ethiopia"
  },
  {
    icon: "Trophy",
    value: "100%",
    label: "Dedication & Curiosity"
  }
];

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  program: string;
  issuerBadge: string;
  issueDate: string;
  recipient: string;
  projectTitle: string;
  projectId: string;
  image: string;
  skills: string[];
  description: string;
}

export const CERTIFICATIONS: Certification[] = [
  {
    id: "cert-weather",
    title: "Advanced Web Development",
    program: "SheCodes Plus Add-On",
    issuer: "SheCodes • Delac Foundation",
    issuerBadge: "Verified Certificate of Achievement",
    issueDate: "November 27, 2025",
    recipient: "Mahlet Nigussie Alamneh",
    projectTitle: "WeatherApp — Live Forecast",
    projectId: "weather-app",
    image: "/images/certificates/shecodes-weather.png",
    skills: ["HTML5", "CSS3", "JavaScript", "Git", "GitHub", "Hosting", "Axios", "REST API"],
    description: "Official certificate awarded to Mahlet Nigussie Alamneh by SheCodes and Delac Foundation for completing Advanced Web Development with the live Weather Forecast application."
  },
  {
    id: "cert-world-clock",
    title: "Introduction to Web Development",
    program: "SheCodes Plus Add-On",
    issuer: "SheCodes • SheDreams Foundation",
    issuerBadge: "Verified Certificate of Achievement",
    issueDate: "November 27, 2025",
    recipient: "Mahlet Nigussie Alamneh",
    projectTitle: "World Clock — Timezone Interface",
    projectId: "world-clock",
    image: "/images/certificates/shecodes-clock.png",
    skills: ["JavaScript", "HTML5", "CSS3", "Moment.js", "Moment Timezone", "Live Clocks"],
    description: "Official certificate awarded to Mahlet Nigussie Alamneh by SheCodes and SheDreams Foundation for completing Introduction to Web Development with the interactive World Clock application."
  },
  {
    id: "cert-poem-generator",
    title: "Introduction to Artificial Intelligence",
    program: "SheCodes AI Add-On",
    issuer: "SheCodes • SheDreams Foundation",
    issuerBadge: "Verified Certificate of Achievement",
    issueDate: "September 6, 2025",
    recipient: "Mahlet Nigussie Alamneh",
    projectTitle: "Poem Generator — Creative AI Interface",
    projectId: "poem-generator",
    image: "/images/certificates/shecodes-poem.jpg",
    skills: ["Artificial Intelligence", "AI APIs", "Prompt Engineering", "TypewriterJS", "Interactive Web UI"],
    description: "Official certificate awarded to Mahlet Nigussie Alamneh by SheCodes and SheDreams Foundation for completing Introduction to Artificial Intelligence with the AI Ethiopian Poem Generator."
  }
];
