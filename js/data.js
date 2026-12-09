/* ==========================================================================
   NAVEEN M — PORTFOLIO DATA
   --------------------------------------------------------------------------
   This is the single source of content for the portfolio.
   Edit this file to update the website. You do not need to change the HTML
   or CSS for normal content updates.

   Quick map:
   - personal / hero / about ......... profile and introduction
   - education / training ............ timeline entries
   - skills .......................... skill categories and skill chips
   - projects ........................ project cards
   - certificates .................... certificate cards
   - achievements .................... achievement cards
   - resumeSection ................... downloadable resume cards
   - socials / contact ............... links and contact details
   - navigation ...................... header navigation
   ========================================================================== */

window.PORTFOLIO_DATA = {
  meta: {
    title: "Naveen M | Python Full Stack Developer & Generative AI Enthusiast",
    description:
      "Naveen M is a Python Full Stack Developer and Generative AI enthusiast based in Bengaluru, India. B.Tech CS (AIML) graduate building Django web applications and exploring LLMs, RAG and AI agents.",
    keywords:
      "Naveen M, Python Full Stack Developer, Django Developer, Generative AI, LLM, RAG, LangChain, Bengaluru, Karnataka, Portfolio",
    ogImage: "assets/images/og-image.jpg",
    locale: "en_IN",
  },

  personal: {
    name: "Naveen M",
    firstName: "Naveen",
    initials: "NM",
    title: "Python Full Stack Developer | Generative AI Enthusiast",
    location: "Tumkur / Bengaluru, Karnataka, India",
    city: "Bengaluru, India",
    email: "naveennaveen83946@gmail.com",
    phone: "+91 8618769966",
    phoneHref: "+918618769966",
    availability: "Open to full-stack and AI opportunities",
    introduction:
      "Computer Science and Technology (AIML) graduate interested in Python Full Stack Development and Generative AI. I enjoy turning ideas into clean, reliable web applications and exploring how LLMs can make software more useful.",
  },

  hero: {
    eyebrow: "Python · Django · Generative AI",
    greeting: "Hi, I'm",
    name: "Naveen M",
    role: "Python Full Stack Developer",
    roleAccent: "Generative AI Enthusiast",
    intro:
      "Computer Science and Technology (AIML) graduate interested in Python Full Stack Development and Generative AI. I build with Python and Django, and I'm exploring practical ways to bring LLMs, RAG and AI agents into real products.",
    actions: [
      {
        label: "View Projects",
        href: "#projects",
        style: "primary",
        icon: "arrowRight",
      },
      {
        label: "Download Resume",
        action: "resume-picker",
        style: "secondary",
        icon: "download",
      },
      {
        label: "Contact Me",
        href: "#contact",
        style: "ghost",
        icon: "mail",
      },
    ],
    highlights: [
      { value: "200+", label: "Coding problems solved" },
      { value: "5★", label: "HackerRank problem solving" },
      { value: "4", label: "HackerRank certificates" },
    ],
    floatingCards: [
      {
        icon: "graduation",
        label: "Education",
        value: "B.Tech CS (AIML)",
        position: "top",
      },
      {
        icon: "code",
        label: "Core stack",
        value: "Python · Django",
        position: "bottom",
      },
    ],
  },

  navigation: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Certificates", href: "#certificates" },
    { label: "Achievements", href: "#achievements" },
    { label: "Resume", href: "#resume" },
    { label: "Contact", href: "#contact" },
  ],

  about: {
    paragraphs: [
      "I'm Naveen, a Computer Science and Technology (AIML) graduate based in Bengaluru, India. My focus is Python full stack development — from backend logic and REST APIs with Django to clean, responsive interfaces.",
      "Alongside web development, I'm building a practical understanding of Generative AI: large language models, retrieval-augmented generation, prompt engineering and AI agents. I'm strengthening these skills through structured training and hands-on projects.",
      "I care about clear code, useful products and consistent learning. I'm looking for an opportunity where I can contribute to real-world software while continuing to grow as a full stack developer.",
    ],
    focus: [
      "Python Full Stack Development",
      "Backend Development",
      "Django & REST APIs",
      "Generative AI",
      "Large Language Models",
      "Retrieval-Augmented Generation",
    ],
    currently: {
      label: "Currently",
      text: "Training in Python Full Stack with Gen-AI at Dhee Coding Lab, Bengaluru.",
    },
  },

  education: [
    {
      id: "btech",
      type: "Education",
      icon: "graduation",
      title: "B.Tech — Computer Science and Technology (AIML)",
      organisation: "Presidency University",
      location: "Bengaluru",
      period: "December 2022 – July 2026",
      meta: "CGPA: 7.00",
      description:
        "Studied computer science fundamentals with a specialisation in Artificial Intelligence and Machine Learning.",
    },
  ],

  training: [
    {
      id: "dhee",
      type: "Training",
      icon: "code",
      title: "Python Full Stack with Gen-AI Trainee",
      organisation: "Dhee Coding Lab",
      location: "Bengaluru",
      period: "May 2026 – Present",
      meta: "Structured training",
      description:
        "Hands-on training in Python, Django, SQL, data structures and Generative AI workflows, with an emphasis on building and debugging full-stack applications.",
    },
  ],

  skills: [
    {
      id: "programming",
      title: "Programming & Web",
      icon: "code",
      description: "The foundations I use to build and shape web experiences.",
      items: ["Python", "HTML", "CSS", "JavaScript (Basic)"],
    },
    {
      id: "fullstack",
      title: "Python Full Stack",
      icon: "server",
      description: "Backend logic, APIs and the data layer behind an application.",
      items: ["Django", "REST APIs", "MySQL", "SQLite"],
    },
    {
      id: "genai",
      title: "Generative AI",
      icon: "sparkles",
      description:
        "A growing toolkit for building context-aware, LLM-powered applications.",
      items: [
        "Large Language Models (LLMs)",
        "LLM APIs",
        "Retrieval-Augmented Generation (RAG)",
        "Prompt Engineering",
        "LangChain",
        "AI Agents",
        "Vector Embeddings",
        "Vector Stores",
      ],
      wide: true,
    },
    {
      id: "ai-data",
      title: "AI & Data",
      icon: "brain",
      description: "Core AI concepts and the data tools I use while learning.",
      items: [
        "Artificial Intelligence",
        "Machine Learning (Basic)",
        "NumPy",
        "Pandas",
      ],
    },
    {
      id: "tools",
      title: "Tools",
      icon: "wrench",
      description: "Everyday tools for version control and collaboration.",
      items: ["Git", "GitHub"],
    },
  ],

  projects: [
    {
      id: "slr-properties",
      name: "SLR Properties",
      category: "Real Estate Website",
      description:
        "A live real estate website showcasing residential properties, plots and land, and commercial rental listings.",
      involvement: "Client website showcase",
      note:
        "Live client website shared as a project showcase. My contribution was part of the wider delivery, not an independent build.",
      technologies: ["HTML", "CSS", "React", "Cloudflare Pages"],
      image: "assets/images/projects/slr-properties.svg",
      imageAlt:
        "Illustrative cover for the SLR Properties real estate website project",
      status: "Live",
      statusTone: "live",
      liveUrl: "https://slrrealestateproperties.com",
      githubUrl: "",
    },
    {
      id: "veer-kavach-homecare",
      name: "Veer Kavach Homecare",
      category: "Home Healthcare Website",
      description:
        "A live home healthcare website designed to showcase healthcare services and provide families with an online enquiry experience.",
      involvement: "Client website showcase",
      note:
        "Live client website presented as a project showcase of the delivered web experience.",
      technologies: [
        "Responsive Web",
        "Service Showcase",
        "Enquiry Experience",
      ],
      image: "assets/images/projects/veer-kavach-homecare.svg",
      imageAlt:
        "Illustrative cover for the Veer Kavach Homecare healthcare website project",
      status: "Live",
      statusTone: "live",
      liveUrl: "https://www.veerkavachhomecare.com",
      githubUrl: "",
    },
    {
      id: "staff-leave-management",
      name: "Staff Leave Management System (SLMS)",
      category: "Python Full Stack Development",
      description:
        "A web-based leave management application designed to simplify employee leave requests and administrative approval processes.",
      involvement: "Full-stack development project",
      note: "",
      technologies: ["Python", "Django", "HTML", "CSS", "SQLite / MySQL"],
      image: "assets/images/projects/staff-leave-management.svg",
      imageAlt:
        "Illustrative cover for the Staff Leave Management System dashboard project",
      status: "Source Available",
      statusTone: "source",
      liveUrl: "",
      githubUrl: "https://github.com/naveen8618/slms_project",
      featureLabel: "Key features",
      features: [
        "Employee login and admin login",
        "Leave application and status tracking",
        "Approval and rejection workflow",
        "Role-based access",
      ],
    },
    {
      id: "ai-chatbot",
      name: "AI-Powered Intelligent Chatbot",
      category: "Generative AI",
      description:
        "An intelligent chatbot in development using Large Language Models and Retrieval-Augmented Generation to provide context-aware responses and answer questions from uploaded documents.",
      involvement: "Ongoing project",
      note:
        "This project is still in development. The capabilities below are planned and are not presented as finished features.",
      technologies: [
        "Python",
        "LangChain",
        "LLMs",
        "Prompt Engineering",
        "RAG",
        "Vector Databases",
        "HTML",
        "CSS",
      ],
      image: "assets/images/projects/ai-chatbot.svg",
      imageAlt:
        "Illustrative cover for the AI-powered intelligent chatbot project",
      status: "In Progress",
      statusTone: "progress",
      liveUrl: "",
      githubUrl: "https://github.com/naveen8618/generative-ai",
      featureLabel: "Planned capabilities",
      features: [
        "Context-aware responses",
        "Document-based question answering",
        "Retrieval-Augmented Generation",
        "Agentic AI capabilities",
      ],
    },
  ],

  certificates: [
    {
      id: "python-basic",
      title: "Python (Basic)",
      platform: "HackerRank",
      status: "Verified",
      url: "https://www.hackerrank.com/certificates/8774e69f7068",
      visible: true,
    },
    {
      id: "problem-solving-basic",
      title: "Problem Solving (Basic)",
      platform: "HackerRank",
      status: "Verified",
      url: "https://www.hackerrank.com/certificates/0d4a3ed2c90d",
      visible: true,
    },
    {
      id: "problem-solving-intermediate",
      title: "Problem Solving (Intermediate)",
      platform: "HackerRank",
      status: "Verified",
      url: "https://www.hackerrank.com/certificates/ac465e4a7468",
      visible: true,
    },
    {
      id: "sql-basic",
      title: "SQL (Basic)",
      platform: "HackerRank",
      status: "Verified",
      url: "https://www.hackerrank.com/certificates/52d30731547a",
      visible: true,
    },
  ],

  achievements: [
    {
      id: "coding-problems",
      value: "200+",
      label: "Coding problems solved",
      description: "Across LeetCode and HackerRank.",
      icon: "code",
      tone: "purple",
      url: "https://leetcode.com/u/Pb3RHSoUoH/",
      visible: true,
    },
    {
      id: "leetcode-100-days",
      value: "100",
      suffix: "Days",
      label: "LeetCode badge",
      description: "100 Days Badge on LeetCode.",
      icon: "calendar",
      tone: "blue",
      url: "https://leetcode.com/u/Pb3RHSoUoH/",
      visible: true,
    },
    {
      id: "hackerrank-five-star",
      value: "5★",
      label: "Problem Solving on HackerRank",
      description: "Five-star problem solving on HackerRank.",
      icon: "star",
      tone: "green",
      url: "https://www.hackerrank.com/profile/naveen9902",
      visible: true,
    },
  ],

  resumeSection: {
    description:
      "Choose the version that best matches the role you're hiring for. Each PDF downloads directly.",
    items: [
      {
        id: "python-full-stack",
        title: "Python Full Stack Developer",
        subtitle: "Backend, APIs & full-stack web",
        description:
          "A focused overview of Python, Django, REST APIs, databases, full-stack project work and training.",
        file: "assets/resume/Naveen_Python_Full_Stack_Resume.pdf",
        downloadName: "Naveen_M_Python_Full_Stack_Developer_Resume.pdf",
        icon: "server",
        tone: "purple",
        tags: ["Python", "Django", "Full Stack"],
        visible: true,
      },
      {
        id: "generative-ai",
        title: "Generative AI / LLM",
        subtitle: "LLMs, RAG & intelligent applications",
        description:
          "A focused overview of Generative AI learning, LLMs, RAG, LangChain, prompt engineering and project work.",
        file: "assets/resume/Naveen_Generative_AI_Resume.pdf",
        downloadName: "Naveen_M_Generative_AI_LLM_Resume.pdf",
        icon: "sparkles",
        tone: "blue",
        tags: ["LLMs", "RAG", "LangChain"],
        visible: true,
      },
    ],
  },

  socials: [
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "naveen-m",
      url: "https://www.linkedin.com/in/naveen-m-1204b9261",
      icon: "linkedin",
    },
    {
      id: "github",
      label: "GitHub",
      handle: "naveen8618",
      url: "https://github.com/naveen8618",
      icon: "github",
    },
    {
      id: "leetcode",
      label: "LeetCode",
      handle: "Pb3RHSoUoH",
      url: "https://leetcode.com/u/Pb3RHSoUoH/",
      icon: "leetcode",
    },
    {
      id: "hackerrank",
      label: "HackerRank",
      handle: "naveen9902",
      url: "https://www.hackerrank.com/profile/naveen9902",
      icon: "hackerrank",
    },
  ],

  contact: {
    eyebrow: "Let's build something",
    heading: "Have an opportunity or an idea worth building?",
    description:
      "I'm open to entry-level Python full stack and Generative AI opportunities. The quickest way to reach me is by email.",
    availability: "Open to opportunities · Bengaluru, India",
  },

  footer: {
    tagline:
      "Python full stack developer and Generative AI enthusiast, learning by building.",
  },
};
