export interface EducationInfo {
  degree: string;
  institution: string;
  location: string;
  branch: string;
  duration: string;
  currentYear: string;
  cgpa: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export const personalInfo = {
  name: 'Nanda Kishore',
  initials: 'NK',
  title: 'Aspiring Full Stack Developer | AI & Cloud Computing Enthusiast',
  tagline:
    'Building innovative digital solutions through code, creativity, and continuous learning.',
  location: 'Telangana, India',
  email: 'nandapulluri11@gmail.com',
  github: 'https://github.com/nandapulluri11',
  linkedin: 'https://www.linkedin.com/in/nandapulluri11',
  existingPortfolio: 'https://nandapulluri11.netlify.app',
  typingRoles: [
    'Aspiring Full Stack Developer',
    'AI & Machine Learning Student',
    'Cloud Computing Enthusiast',
    'Python & React Builder',
  ],
  heroIntro:
    'B.Tech AIML student at Malla Reddy University crafting practical full-stack web applications, computer vision tools, and cloud-ready software.',
  aboutParagraphs: [
    "Hello! I'm Nanda Kishore, a passionate B.Tech second-year student specializing in Artificial Intelligence and Machine Learning at Malla Reddy University, Hyderabad.",
    "I'm interested in Full Stack Development, Software Engineering, Artificial Intelligence, and Cloud Computing. I enjoy building practical applications, exploring emerging technologies, and solving real-world problems through programming.",
    'I have experience working with Python, Java, JavaScript, HTML, CSS, React.js, Flask, and databases. I continuously work on improving my technical skills through hands-on projects, coding practice, and collaborative experiences.',
    'My goal is to become a skilled software developer and build scalable, user-friendly applications that create meaningful impact.',
  ],
  interests: [
    'Full Stack Development',
    'Software Engineering',
    'Artificial Intelligence',
    'Cloud Computing',
  ],
  education: {
    degree: 'Bachelor of Technology (B.Tech)',
    institution: 'Malla Reddy University, Hyderabad',
    location: 'Hyderabad, Telangana, India',
    branch: 'Artificial Intelligence and Machine Learning (AIML)',
    duration: '2025–2029',
    currentYear: '2nd Year',
    cgpa: '9.03',
  } satisfies EducationInfo,
  socialLinks: [
    {
      label: 'GitHub',
      href: 'https://github.com/nandapulluri11',
      handle: '@nandapulluri11',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/nandapulluri11',
      handle: 'in/nandapulluri11',
    },
    {
      label: 'Email',
      href: 'mailto:nandapulluri11@gmail.com',
      handle: 'nandapulluri11@gmail.com',
    },
  ] satisfies SocialLink[],
  // Replace with an actual PDF path (e.g. '/Nanda_Kishore_Resume.pdf') when available
  resumeUrl: '/resume.pdf' as string | null,
};
