// ============================================
// COLOR THEME CONFIGURATION
// Customize your portfolio colors here
// ============================================
export const COLORS = {
  // Light Mode Colors
  
 light: {
  primary: "#2563eb",
  secondary: "#1e40af",
  accent: "#38bdf8",
  background: "#f8fafc",
  surface: "#f1f5f9",
  text: "#020617",
  textSecondary: "#475569",
  border: "#e2e8f0",
},

dark: {
  primary: "#3b82f6",
  secondary: "#1d4ed8",
  accent: "#60a5fa",
  background: "#020617",
  surface: "#020617",
  text: "#e0f2fe",
  textSecondary: "#7dd3fc",
  border: "#1e3a8a",
},
};


// ============================================
// PERSONAL INFORMATION
// ============================================
export const PERSONAL_INFO = {
  name: "Sri Lekha Kaduru",
  tagline: "AI & Data Science Student ",
  email: "kadurusrilekha@gmail.com",
  phone: "+91 6281774632",
  location: "Hyderabad , Telangana",

  // Social Media Links
  social: {
    github: "https://github.com/kadurusrilekha",
    linkedin:"https://linkedin.com/in/srilekha-kaduru",
    twitter: "https://twitter.com/yourusername",
  },

  // Bio/About section
   bio: {
    title: "About Me",
    description: `I am a B.Tech student specializing in Artificial Intelligence and Data Science, 
    passionate about building real-world applications using AI, Machine Learning, and Web Technologies.`,
    paragraphs: [
      "I enjoy working on full-stack projects, machine learning models, and backend systems.",
      "I am actively preparing for software, data, and AI roles while building strong hands-on projects.",
    ],
  },
};

// ============================================
// SKILLS & TECHNOLOGIES
// ============================================
export const SKILLS = {
  title: "Skills & Technologies",
  categories: [
    {
      name: "Programming",
      skills: [
        { name: "Python", level: 90 },
        { name: "JavaScript", level: 85 },
      ],
    },
    {
      name: "Web Development",
      skills: [
        { name: "React", level: 85 },
        { name: "Node.js", level: 80 },
        { name: "Express.js", level: 75 },
        { name: "HTML & CSS", level: 90 },
        { name: "MongoDB", level: 80 },
      ],
    },
    {
      name: "AI & Data",
      skills: [
        { name: "Machine Learning", level: 85 },
        { name: "Data Analysis", level: 80 },
        { name: "Pandas & NumPy", level: 85 },
        { name: "Scikit-learn", level: 80 },
        {name:"GenAI",level:60}
      ],
    },
  ],
};

// ============================================
// PROJECTS
// ============================================
export const PROJECTS = {
  title: "Projects",
  items: [
    {
      id: 1,
      title: "AI Study Planner",
      description:
        "An AI-powered study planner that helps students schedule subjects, track progress, and improve productivity.",
      technologies: ["React", "Node.js", "MongoDB"],
      image:"https://wealthytent.com/wp-content/uploads/2024/06/AI-Study-Tools.png",
      github: "https://github.com/kadurusrilekha/ai_study_planner",
      live: "",
      featured: true,
    },
     {
      id: 2,
      title: "EV Cost Prediction",
      description:
        "Machine learning project that predicts electric vehicle costs using regression models and real-world datasets.",
      technologies: ["Python", "Machine Learning", "Pandas"],
      image: "https://tse4.mm.bing.net/th/id/OIP.hfHKf2u8_o13NkQeZN2kUgHaE7?rs=1&pid=ImgDetMain&o=7&rm=3",
      github: "https://github.com/kadurusrilekha/ev_cost_prediction/tree/main",
      live: "",
      featured: true,
    }
   
  ],
};

// ============================================
// CONTACT SECTION
// ============================================
export const CONTACT = {
  title: "Get In Touch",
  subtitle: "Have a project in mind? Let's work together!",
  description:
    "I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.",

  // Call to action text
  cta: "Send me a message and I'll get back to you as soon as possible.",
};

// ============================================
// NAVIGATION ITEMS
// ============================================
export const NAV_ITEMS = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

// ============================================
// ANIMATION SETTINGS
// ============================================
export const ANIMATIONS = {
  // Fade in from bottom
  fadeInUp: {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, ease: "easeOut" },
  },

  // Fade in from left
  fadeInLeft: {
    initial: { opacity: 0, x: -60 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 1, ease: "easeOut" },
  },

  // Fade in from right
  fadeInRight: {
    initial: { opacity: 0, x: 60 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 1, ease: "easeOut" },
  },

  // Scale up
  scaleUp: {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 1, ease: "easeOut" },
  },

  // Stagger children
  staggerContainer: {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  },
};
