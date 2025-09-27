// Mock data for Thakur Suryaveer Singh Portfolio
export const personalInfo = {
  name: "Thakur Suryaveer Singh",
  title: "Senior Software Engineer",
  experience: "10+ Years",
  email: "thakursuryaveersingh@gmail.com",
  phone: "+91-8512021570",
  linkedin: "https://www.linkedin.com/in/thakur-suryaveer-singh",
  location: "Pune, India",
  tagline: "Building scalable backend systems, data pipelines, and leading technical teams with expertise in Python, AWS, and system architecture."
};

export const skills = {
  programming: [
    { name: "Python/Django", level: 95, years: "8+ years" },
    { name: "FastAPI/Flask", level: 90, years: "5+ years" },
    { name: "PHP/WordPress", level: 85, years: "6+ years" },
    { name: "JavaScript/Node.js", level: 80, years: "4+ years" },
    { name: "REST APIs", level: 95, years: "8+ years" }
  ],
  cloud: [
    { name: "AWS (S3, EC2, Lambda)", level: 80, years: "3+ years" },
    { name: "Docker", level: 75, years: "2+ years" },
    { name: "CI/CD Pipelines", level: 80, years: "4+ years" },
    { name: "Linux/Shell Scripting", level: 85, years: "6+ years" }
  ],
  databases: [
    { name: "MySQL/Oracle", level: 90, years: "8+ years" },
    { name: "Snowflake", level: 75, years: "1+ years" },
    { name: "Database Design", level: 85, years: "6+ years" }
  ],
  aiml: [
    { name: "OpenCV", level: 80, years: "2+ years" },
    { name: "Face Recognition", level: 75, years: "1+ years" },
    { name: "Whisper/Speech Recognition", level: 75, years: "1+ years" },
    { name: "MoveNet/Pose Detection", level: 70, years: "1+ years" }
  ]
};

export const projects = [
  {
    id: 1,
    title: "Weather Insights Data Pipeline",
    category: "Data Engineering",
    duration: "April 2025 - July 2025",
    description: "End-to-end AWS-powered data pipeline using Python and Snowflake for ingesting, transforming, and visualizing weather data from public APIs.",
    technologies: ["Python", "Django", "AWS S3", "Snowflake", "Pandas", "REST APIs"],
    impact: [
      "Designed modular ETL pipeline processing 10K+ weather records daily",
      "Built Django reporting UI for trend analysis",
      "Automated pipeline with AWS Lambda and CloudWatch Events"
    ],
    architecture: "Microservices with AWS Lambda, S3 for data storage, Snowflake for analytics",
    featured: true
  },
  {
    id: 2,
    title: "Smart Interview Assessment",
    category: "AI/ML",
    duration: "July 2024 - Dec 2024",
    description: "AI-powered system evaluating candidate confidence during job interviews using real-time audio-visual analysis.",
    technologies: ["Python", "Django", "Flask", "OpenCV", "Whisper", "Face Recognition", "Hugging Face"],
    impact: [
      "Built real-time confidence detection system with 85% accuracy",
      "Developed web interface visualizing confidence metrics",
      "Enabled data-driven hiring decisions for HR teams"
    ],
    teamSize: 4,
    role: "Technical Lead",
    featured: true
  },
  {
    id: 3,
    title: "POC Load Balancer",
    category: "System Architecture",
    duration: "Aug 2025",
    description: "High-performance Python system handling high volumes with FIFO queue processing and concurrency control.",
    technologies: ["Python", "FastAPI", "Flask", "MySQL", "Bootstrap"],
    impact: [
      "Designed FIFO queue with worker threads and semaphore throttling",
      "Built FastAPI APIs for task queue management",
      "Conducted load testing with Apache Benchmark"
    ],
    architecture: "Multi-threaded system with queue management and real-time monitoring",
    featured: true
  },
  {
    id: 4,
    title: "Badminton Shot Detection",
    category: "AI/ML",
    duration: "April 2024 - July 2024",
    description: "AI model using MoveNet for accurate detection and classification of badminton shots in real-time.",
    technologies: ["Python", "Django", "OpenCV", "MoveNet", "Pandas", "NumPy", "Matplotlib"],
    impact: [
      "Achieved 90% accuracy in shot classification",
      "Real-time performance with 30fps processing",
      "Scalable AI pipeline for sports analysis"
    ],
    teamSize: 3,
    role: "Senior Developer"
  },
  {
    id: 5,
    title: "Foundry - Enterprise CMS",
    category: "Enterprise",
    duration: "Aug 2022 - April 2024",
    description: "Large-scale content migration system with B2B/B2C HUBs and custom Gutenberg blocks on WordPress VIP.",
    technologies: ["WordPress VIP", "PHP", "MySQL", "React.js", "HTML5", "CSS"],
    impact: [
      "Successfully migrated content from multiple CMS platforms",
      "Developed custom Gutenberg blocks for code-free editing",
      "Ensured equitable traffic distribution across sites"
    ],
    teamSize: 8,
    role: "Senior Software Engineer"
  }
];

export const experience = [
  {
    id: 1,
    company: "InfoBeans Technologies Limited",
    position: "Senior Software Engineer",
    location: "Pune, India",
    duration: "August 2022 - Present",
    description: "Leading backend development and system architecture for enterprise applications",
    achievements: [
      "Led development of multiple POC projects including load balancer and data pipelines",
      "Mentored team of 4 junior developers on best practices",
      "Implemented CI/CD pipelines reducing deployment time by 60%",
      "Designed scalable architecture handling 10K+ concurrent users"
    ],
    technologies: ["Python", "Django", "FastAPI", "AWS", "MySQL", "Docker"]
  },
  {
    id: 2,
    company: "Infogain India Pvt. Ltd.",
    position: "Senior Consultant, Development",
    location: "Noida, India",
    duration: "April 2019 - August 2022",
    description: "Senior consulting role developing enterprise solutions for global clients",
    achievements: [
      "Architected and developed Infogain Global Website serving 50K+ users",
      "Created custom WordPress plugins and REST APIs",
      "Led code reviews and established coding standards",
      "Reduced API response time by 40% through optimization"
    ],
    technologies: ["WordPress", "PHP", "MySQL", "jQuery", "REST APIs"]
  },
  {
    id: 3,
    company: "DigitalHive",
    position: "Web Developer",
    location: "Gurgaon, India",
    duration: "February 2015 - December 2018",
    description: "Full-stack development focusing on web applications and e-commerce solutions",
    achievements: [
      "Developed 20+ web applications from concept to deployment",
      "Implemented database design and optimization strategies",
      "Collaborated with cross-functional teams on project delivery",
      "Established version control and deployment workflows"
    ],
    technologies: ["PHP", "MySQL", "JavaScript", "HTML/CSS", "WordPress"]
  }
];

export const leadership = [
  {
    title: "Team Leadership",
    description: "Led cross-functional teams of 3-8 members across multiple projects",
    metrics: "15+ junior developers mentored",
    examples: [
      "Managed Smart Interview Assessment team (4 members) with daily standups and sprint planning",
      "Established code review processes improving code quality by 35%",
      "Conducted technical interviews and onboarding for new team members"
    ]
  },
  {
    title: "Technical Mentorship",
    description: "Developed and delivered training programs on Python best practices and system design",
    metrics: "50+ hours of mentorship delivered",
    examples: [
      "Created internal training modules on Django optimization techniques",
      "Mentored junior developers on AWS cloud architecture patterns",
      "Led knowledge sharing sessions on API design and database modeling"
    ]
  },
  {
    title: "Process Improvement",
    description: "Introduced agile methodologies and DevOps practices across projects",
    metrics: "60% reduction in deployment time",
    examples: [
      "Implemented CI/CD pipelines using Git Actions and CircleCI",
      "Established automated testing frameworks reducing bugs by 45%",
      "Introduced sprint planning and backlog grooming processes"
    ]
  }
];

export const achievements = [
  {
    title: "AWS Cloud Practitioner Certified",
    year: "2024",
    description: "Completed comprehensive AWS training and certification"
  },
  {
    title: "Performance Optimization Expert",
    year: "2023",
    description: "Reduced API response times by 40% across multiple projects"
  },
  {
    title: "Innovation in AI/ML",
    year: "2024",
    description: "Successfully delivered 2 AI-powered solutions with 85%+ accuracy"
  },
  {
    title: "Team Excellence",
    year: "2022-Present",
    description: "Consistently rated top performer for technical leadership and delivery"
  }
];

export const education = [
  {
    degree: "Master of Computer Applications",
    institution: "Babu Banarasi Das Institute of Technology",
    location: "Ghaziabad",
    year: "2014",
    type: "master"
  },
  {
    degree: "Bachelor of Computer Applications",
    institution: "Teerthanker Mahaveer University",
    location: "Moradabad",
    year: "2011",
    type: "bachelor"
  }
];

export const testimonials = [
  {
    name: "Rajesh Kumar",
    position: "Technical Manager",
    company: "InfoBeans Technologies",
    feedback: "Suryaveer consistently delivers high-quality solutions and demonstrates excellent leadership in technical challenges. His expertise in Python and AWS has been invaluable to our team.",
    rating: 5
  },
  {
    name: "Priya Sharma",
    position: "Product Owner",
    company: "InfoBeans Technologies",
    feedback: "Working with Suryaveer on the Smart Interview Assessment project was exceptional. His ability to translate complex requirements into technical solutions is remarkable.",
    rating: 5
  },
  {
    name: "Amit Patel",
    position: "Senior Developer",
    company: "Infogain India",
    feedback: "Suryaveer is an excellent mentor and technical lead. His code review feedback helped me improve significantly as a developer.",
    rating: 5
  }
];

export const futureGoals = [
  "Advanced AWS Solutions Architect certification",
  "Specialization in Data Engineering and MLOps",
  "Leading larger engineering teams (10+ members)",
  "Contributing to open-source Python projects",
  "Building SaaS products using microservices architecture"
];