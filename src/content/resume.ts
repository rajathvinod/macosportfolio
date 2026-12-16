export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
};

export type ProjectItem = {
  title: string;
  subtitle: string;
  tech: string[];
  description: string;
  link: string;
};

export const profileInfo = {
  name: 'Rajath Vinod',
  role: 'Frontend-Focused Software Engineer',
  location: 'Bangalore, Karnataka, India',
  email: 'rajathvinod122@gmail.com',
  phone: '+91 6303297195',
  github: 'https://github.com/rajathvinod',
  linkedin: 'https://linkedin.com/in/rajath-vinod',
  portfolioRepo: 'https://github.com/rajathvinod/macosportfolio',
  summary:
    'Frontend-focused Software Engineer with nearly 2 years of experience shipping production React and React Native applications using TypeScript, Next.js, and Expo. Led frontend development on a platform serving 93K+ registered users and contributed to a React Native app that grew 5x in 3 months.',
  education: {
    school: 'Indian Institute of Technology (Indian School of Mines) Dhanbad',
    degree: 'Bachelor of Technology (B.Tech) — CGPA: 8.17 / 10.00',
    period: 'Dec 2020 – May 2024',
  },
};

export const experienceData: ExperienceItem[] = [
  {
    company: 'Unlox',
    role: 'Software Developer',
    period: 'July 2025 – Present',
    location: 'Bangalore, Karnataka',
    highlights: [
      'Rebuilt Blu App v2 (React Native, Expo, TypeScript) with reusable components and AI chat, driving 5x user growth from 200+ to 1,000+ users in 3 months.',
      'Led frontend development for PrepFree v1 (93K+ registered users), shipping 50+ production screens in Next.js, React, and TypeScript.',
      'Built the PrepFree Employer Dashboard from scratch using Next.js 15, TypeScript, Socket.IO real-time chat, web push notifications, AI job descriptions, and Jest tests.',
      'Integrated Razorpay, Cashfree, and PayU payment gateways with async webhook verification for 1K+ monthly transactions.',
    ],
  },
  {
    company: 'LaunchED Global',
    role: 'Web Developer Trainee',
    period: 'March 2025 – June 2025',
    location: 'Bangalore, Karnataka',
    highlights: [
      'Built and launched a responsive 6+ page website in React.js and TypeScript with a dynamic course catalog serving 15+ courses.',
      'Integrated SheetDB REST APIs with Google Sheets to sync 3K+ monthly leads in real time.',
      'Improved page load performance by 20% through code splitting and lazy loading.',
    ],
  },
];

export const projectsData: ProjectItem[] = [
  {
    title: 'DeskPilot',
    subtitle: 'Remote Desktop Control App',
    tech: ['React Native', 'Expo', 'TypeScript', 'Fastify', 'Python', 'WebSockets'],
    description:
      'Control a Windows PC from an Android phone with live screenshots, tap-to-click, keyboard input, and AI-driven natural-language commands over a secure outbound-only WebSocket architecture.',
    link: 'https://github.com/rajathvinod/DeskPilot',
  },
  {
    title: 'PageStreak',
    subtitle: 'Reading Habit Tracker',
    tech: ['React Native', 'Expo', 'Express', 'PostgreSQL', 'Drizzle ORM', 'Google Gen AI SDK'],
    description:
      'Full-stack mobile reading tracker enabling users to manage personal libraries, log reading sessions, authenticate via JWT, and generate personalized reading insights with Google Gen AI.',
    link: 'https://github.com/rajathvinod/PageStreak',
  },
  {
    title: 'Chit-Chat',
    subtitle: 'Real-Time Full-Stack Chat App',
    tech: ['React.js', 'TypeScript', 'Node.js', 'Express', 'Socket.IO', 'MongoDB'],
    description:
      'Real-time messaging platform featuring JWT authentication, private and group rooms, and low-latency bidirectional Socket.IO communication over WebSockets.',
    link: 'https://github.com/rajathvinod/Chit-Chat',
  },
];

export const skillsData = {
  primary: [
    'React Native',
    'Expo',
    'React.js',
    'Next.js',
    'TypeScript',
    'JavaScript (ES6+)',
    'Redux',
    'Zustand',
    'Jest',
    'Tailwind CSS',
    'REST APIs',
    'Socket.IO',
    'Node.js',
    'Express.js',
    'PostgreSQL',
    'MongoDB',
  ],
  familiar: [
    'Python',
    'C++',
    'SQL',
    'Fastify',
    'Prisma',
    'Drizzle ORM',
    'Framer Motion',
    'Docker',
    'AWS (EC2, S3, Amplify)',
    'Nginx',
    'CI/CD',
  ],
  ai: ['Google Gen AI SDK', 'AI API Integration', 'AI-Assisted Tooling'],
};

export const resumeContent = {
  about: `## About Me

${profileInfo.summary}

### Education
**${profileInfo.education.school}**
${profileInfo.education.degree}
${profileInfo.education.period}`,
  experience: JSON.stringify(experienceData, null, 2),
  projects: `import { Project } from './types';\n\nexport const projects: Project[] = ${JSON.stringify(projectsData, null, 2)};`,
  skills: JSON.stringify(skillsData, null, 2),
  contact: `## Contact

Feel free to reach out to me!

- **Email:** ${profileInfo.email}
- **LinkedIn:** [rajath-vinod](${profileInfo.linkedin})
- **GitHub:** [rajathvinod](${profileInfo.github})
- **Phone:** ${profileInfo.phone}
- **Location:** ${profileInfo.location}`,
};

export const fileSystem = [
  { name: '01-about', files: [{ name: 'about.md', language: 'markdown', content: resumeContent.about }] },
  { name: '02-experience', files: [{ name: 'experience.json', language: 'json', content: resumeContent.experience }] },
  { name: '03-projects', files: [{ name: 'projects.ts', language: 'typescript', content: resumeContent.projects }] },
  { name: '04-skills', files: [{ name: 'skills.json', language: 'json', content: resumeContent.skills }] },
  { name: '05-contact', files: [{ name: 'contact.md', language: 'markdown', content: resumeContent.contact }] },
  {
    name: '99-instructions',
    files: [
      {
        name: 'README.md',
        language: 'markdown',
        content: `# How to run this project\n\n1. Open the integrated terminal below.\n2. Type \`npm run dev\` and press Enter.\n3. The dev server will start and open Safari automatically.`,
      },
    ],
  },
];
