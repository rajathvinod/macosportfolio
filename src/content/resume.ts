export const experienceData = [
  {
    company: "Unlox",
    role: "Software Developer",
    period: "July 2025 - Present",
    highlights: [
      "Developed and shipped features across production platforms including PrepFree, Job Portal, and Blu App using Next.js, TypeScript, Node.js, and RESTful APIs.",
      "Led frontend development for PrepFree using Next.js and TypeScript, scaling the platform to 93K+ users.",
      "Developed the company website using Next.js, TypeScript, and Framer Motion with SSR, achieving a 95+ Lighthouse SEO score.",
      "Integrated Razorpay, Cashfree, and PayU payment gateways end-to-end, implementing secure webhooks.",
      "Developed backend microservices and RESTful APIs using Node.js, TypeScript, and MongoDB for a Job Portal adopted by 130+ companies.",
      "Rebuilt Blu App v2 using React Native, Expo, and TypeScript, increasing user adoption by 5x (from 200+ to 1,000+ users)."
    ]
  },
  {
    company: "LaunchED Global",
    role: "Web Developer Trainee",
    period: "March 2025 - June 2025",
    highlights: [
      "Developed the company website using React.js and TypeScript with reusable components and dynamic routing.",
      "Translated Figma designs into responsive, cross-browser user interfaces using Tailwind CSS.",
      "Integrated SheetDB REST APIs with Google Sheets for real-time data synchronization.",
      "Improved page load performance by 20% through code splitting and lazy loading."
    ]
  }
];

export const projectsData = [
  {
    title: "Chit-Chat (Full-Stack Chat App)",
    tech: ["React.js", "TypeScript", "Node.js", "Express", "Socket.IO", "MongoDB"],
    description: "A real-time chat application with JWT authentication, private and group messaging, and bidirectional Socket.IO communication over WebSockets.",
    link: "#"
  },
  {
    title: "Portfolio Website",
    tech: ["HTML", "CSS", "JavaScript", "GSAP"],
    description: "A responsive portfolio website with GSAP scroll animations and optimized asset loading, improving page load performance by 30%.",
    link: "https://github.com/rajathvinod"
  }
];

export const resumeContent = {
  about: `## About Me

Full-stack developer with 1.5+ years of professional experience building production applications using React.js, Next.js, TypeScript, and Node.js. 
Experienced in RESTful APIs, backend microservices, MongoDB, authentication and authorization, payment integrations, and CI/CD, with production platforms serving 93K+ users and adopted by 130+ companies.

### Education
**Indian Institute of Technology (Indian School of Mines) Dhanbad**
Bachelor of Technology (CGPA: 8.17 / 10.00)
Dec 2020 – May 2024`,
  experience: JSON.stringify(experienceData, null, 2),
  projects: `import { Project } from './types';\n\nexport const projects: Project[] = ${JSON.stringify(projectsData, null, 2)};`,
  skills: JSON.stringify(
    {
      languages: ["C++", "JavaScript (ES6+)", "TypeScript", "Python"],
      frameworks: ["React.js", "React Native", "Next.js", "Node.js", "Express.js"],
      styling: ["HTML5", "CSS3", "Tailwind CSS", "Material-UI", "Framer Motion"],
      tools: ["Git", "GitHub", "Postman", "npm", "Figma", "Docker", "AWS", "Vercel"]
    },
    null,
    2
  ),
  contact: `## Contact

Feel free to reach out to me!

- **Email:** rajathvinod122@gmail.com
- **LinkedIn:** [rajath-vinod](https://linkedin.com/in/rajath-vinod)
- **GitHub:** [rajathvinod](https://github.com/rajathvinod)
- **Phone:** +91 6303297195
- **Location:** Bangalore, Karnataka, India`
};

export const fileSystem = [
  { name: '01-about', files: [{ name: 'about.md', language: 'markdown', content: resumeContent.about }] },
  { name: '02-experience', files: [{ name: 'experience.json', language: 'json', content: resumeContent.experience }] },
  { name: '03-projects', files: [{ name: 'projects.ts', language: 'typescript', content: resumeContent.projects }] },
  { name: '04-skills', files: [{ name: 'skills.json', language: 'json', content: resumeContent.skills }] },
  { name: '05-contact', files: [{ name: 'contact.md', language: 'markdown', content: resumeContent.contact }] },
  { name: '99-instructions', files: [{ name: 'README.md', language: 'markdown', content: `# How to run this project\n\n1. Open the integrated terminal below.\n2. Type \`npm run dev\` and press Enter.\n3. The dev server will start and open Safari automatically.` }] },
];
