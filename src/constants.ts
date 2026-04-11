export const NAV_LINKS = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export const HERO_CONTENT = {
  name: "Samra",
  title: "Frontend Developer & UI/UX Designer",
  subtitle: "BSIT graduate passionate about building modern, scalable, and user-centric web applications with precision and passion.",
  cta: "View My Work",
  ctaHref: "#projects",
  /* 
    CRITICAL IMAGE INSTRUCTIONS:
    1. Open the 'public' folder in the left sidebar.
    2. Open the 'images' folder inside 'public'.
    3. Upload your main photo there and name it 'hero.jpg'.
    4. If you use a different name or format (like .png), change 'hero.jpg' below to match.
  */
  image:"/public/images/hero.jpg"
};

export const ABOUT_CONTENT = {
  title: "About Me",
  description: "I'm a dedicated Frontend Developer and UI/UX Designer with a BSIT degree. I focus on creating clean, efficient code and intuitive user experiences. With expertise in modern web technologies, I strive to deliver high-quality solutions that solve real-world problems.",
  skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Express", "Tailwind CSS", "TypeScript", "UI/UX Design", "Figma"],
};

export const PROJECTS = [
  {
    title: "Netflix Clone",
    description: "A high-fidelity Netflix clone featuring user authentication, dynamic movie data fetching, and a responsive UI.",
    /* 
      CRITICAL PROJECT IMAGE INSTRUCTIONS:
      1. Open 'public' -> 'images' -> 'projects' folder.
      2. Upload your project screenshot there.
      3. Name it 'netflix.jpg' OR change the name below to match your file.
    */
    image:"/public/images/netflix.jpg",
    tags: ["React", "Firebase", "TMDB API"],
    link: "#",
    github: "https://github.com/Samra-shafiq",
    caseStudy: {
      problem: "Users needed a seamless way to browse and preview movies with a familiar, high-performance interface.",
      solution: "Implemented a multi-category browsing system with real-time previews and a simulated video player for an immersive experience.",
      features: ["Dynamic Categories", "Simulated Video Player", "Responsive Design", "Hover Previews"]
    }
  },
  {
    title: "Basic Quiz App",
    description: "A dynamic quiz application built with Flutter, featuring real-time scoring and instant feedback.",
    /* 
      Upload to 'public/images/projects/' and name it 'quiz.jpg'
    */
    image:"/public/images/quiz.jpg",
    tags: ["Flutter", "Dart", "UI/UX"],
    link: "#",
    github: "https://github.com/Samra-shafiq",
    caseStudy: {
      problem: "Users needed a simple yet engaging way to test their knowledge with immediate results.",
      solution: "Developed a cross-platform quiz app with a clean interface and optimized performance.",
      features: ["Real-time Scoring", "Instant Feedback", "Cross-platform", "Clean UI"]
    }
  },
  {
    title: "Modern Calculator",
    description: "A sleek and functional calculator app with a modern dark theme and smooth interactions.",
    /* 
      Upload to 'public/images/projects/' and name it 'calculator.jpg'
    */
    image: "/public/images/calculator.jpg",
    tags: ["JavaScript", "CSS", "HTML"],
    link: "#",
    github: "https://github.com/Samra-shafiq",
    caseStudy: {
      problem: "Standard calculators are often cluttered and lack a modern aesthetic.",
      solution: "Designed a minimalist calculator focusing on typography and user-friendly touch targets.",
      features: ["Arithmetic Operations", "Dark Mode", "Responsive Design", "Smooth Animations"]
    }
  },
  {
    title: "Pomodoro Focus Timer",
    description: "A productivity tool designed to help users stay focused using the Pomodoro technique with a minimalist UI.",
    /* 
      Upload to 'public/images/projects/' and name it 'pomodoro.jpg'
    */
    image: "/public/images/pomodoro.jpg",
    tags: ["React", "Context API", "Motion"],
    link: "#",
    github: "https://github.com/Samra-shafiq",
    caseStudy: {
      problem: "Distractions often break workflow; users need a simple tool to manage focus sessions.",
      solution: "Built a distraction-free timer with visual progress indicators and customizable sessions.",
      features: ["Focus Sessions", "Visual Progress", "Minimalist Design", "Sound Alerts"]
    }
  },
  {
    title: "To-Do App",
    description: "A feature-rich task manager that helps you organize your daily tasks easily and efficiently.",
    /* 
      Upload to 'public/images/projects/' and name it 'todo.jpg'
    */
    image: "/public/images/todo.jpg",
    tags: ["React", "LocalStorage", "Tailwind"],
    link: "#",
    github: "https://github.com/Samra-shafiq",
    caseStudy: {
      problem: "Managing daily tasks can be overwhelming without a clear organizational tool.",
      solution: "Developed a robust To-Do app with task persistence and an intuitive user interface.",
      features: ["Task Persistence", "Easy Organization", "Mobile Friendly", "Clean Design"]
    }
  },
];

export const CONTACT_CONTENT = {
  email: "samraprojectmanger@gmail.com",
  phone: "03098693956",
  address: "Gill Road, Gujranwala",
  github: "https://github.com/Samra-shafiq",
  behance: "https://www.behance.net/hadiyamehar",
  socials: [
    { name: "GitHub", href: "https://github.com/Samra-shafiq", icon: "Github" },
    { name: "Behance", href: "https://www.behance.net/hadiyamehar", icon: "ExternalLink" },
    { name: "LinkedIn", href: "#", icon: "Linkedin" },
    { name: "Twitter", href: "#", icon: "Twitter" },
  ],
};

export const CHALLENGES_CONTENT = [
  {
    title: "Responsive Complexity",
    description: "Ensuring seamless user experiences across a vast array of devices and screen sizes while maintaining design integrity."
  },
  {
    title: "Performance Optimization",
    description: "Balancing high-quality visual assets and complex animations with fast load times and smooth interactions."
  },
  {
    title: "State Management",
    description: "Managing complex application states in real-time environments without compromising on code maintainability."
  }
];

export const SOLUTIONS_CONTENT = [
  {
    title: "Mobile-First Design",
    description: "Adopting a mobile-first approach and utilizing Tailwind's responsive utilities to ensure fluidity across all viewports."
  },
  {
    title: "Efficient Asset Loading",
    description: "Implementing lazy loading, code splitting, and optimized asset formats to deliver lightning-fast performance."
  },
  {
    title: "Modern State Patterns",
    description: "Leveraging React Context and specialized hooks to create predictable and scalable state management systems."
  }
];
