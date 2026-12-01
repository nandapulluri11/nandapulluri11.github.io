export type ProjectCategory =
  | 'All'
  | 'Full Stack'
  | 'Web Development'
  | 'AI / Machine Learning'
  | 'Computer Vision'
  | 'In Progress';

export type ProjectStatus = 'Completed' | 'In Progress';

export interface ProjectItem {
  id: string;
  title: string;
  status: ProjectStatus;
  description: string;
  highlights?: string[];
  technologies: string[];
  categories: Exclude<ProjectCategory, 'All'>[];
  githubUrl: string | null;
  liveUrl: string | null;
  screenshotUrl: string | null;
  accentLabel: string;
}

export const projectFilters: ProjectCategory[] = [
  'All',
  'Full Stack',
  'Web Development',
  'AI / Machine Learning',
  'Computer Vision',
  'In Progress',
];

export const projects: ProjectItem[] = [
  {
    id: 'nutriguide',
    title: 'NutriGuide',
    status: 'Completed',
    description:
      'A nutrition-focused web application that helps users track calories, explore vegetarian and non-vegetarian recipes, and receive reminders through a simple and user-friendly interface.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Python', 'Flask'],
    categories: ['Full Stack', 'Web Development'],
    githubUrl: 'https://github.com/nandapulluri11/nutrigudie',
    liveUrl: null,
    screenshotUrl: '/images/projects/nutriguide.jpg',
    accentLabel: 'Health & Nutrition Web App',
  },
  {
    id: 'book-lms',
    title: 'Book LMS',
    status: 'Completed',
    description:
      'A web-based library management application designed to manage books and provide users with an organized platform for accessing library resources.',
    technologies: ['React.js', 'Flask', 'MongoDB'],
    categories: ['Full Stack', 'Web Development'],
    githubUrl: 'https://github.com/nandapulluri11/Book-LMS',
    liveUrl: null,
    screenshotUrl: '/images/projects/book-lms.jpg',
    accentLabel: 'Library Management System',
  },
  {
    id: 'student-face-recognition',
    title: 'Student Face Recognition',
    status: 'Completed',
    description:
      'A computer vision project focused on recognizing and identifying students using facial recognition techniques.',
    technologies: ['Python', 'OpenCV', 'Flask', 'Streamlit', 'SQLite', 'NumPy', 'Pandas'],
    categories: ['AI / Machine Learning', 'Computer Vision'],
    githubUrl: 'https://github.com/nandapulluri11/StudentFaceRecognition',
    liveUrl: null,
    screenshotUrl: '/images/projects/student-face-recognition.jpg',
    accentLabel: 'Facial Recognition & Attendance',
  },
  {
    id: 'gesture-control-system',
    title: 'Gesture Control System',
    status: 'Completed',
    description:
      'A gesture-based computer interaction project that explores controlling computer operations using hand gestures.',
    technologies: ['Python', 'OpenCV', 'MediaPipe', 'PyAutoGUI'],
    categories: ['AI / Machine Learning', 'Computer Vision'],
    githubUrl: 'https://github.com/nandapulluri11/gesture-control-main',
    liveUrl: null,
    screenshotUrl: '/images/projects/gesture-control-system.jpg',
    accentLabel: 'Real-Time Hand Tracking HCI',
  },
  {
    id: 'drivex',
    title: 'DriveX',
    status: 'In Progress',
    description:
      'A peer-to-peer car rental marketplace connecting vehicle owners with renters. Currently in active planning and development.',
    highlights: [
      'Vehicle owners to list cars',
      'Renters to discover available vehicles',
      'Users to search and filter vehicles',
      'Customers to make rental bookings',
      'Owners to manage their listings and bookings',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'JWT Authentication',
    ],
    categories: ['Full Stack', 'In Progress'],
    githubUrl: null,
    liveUrl: null,
    screenshotUrl: '/images/projects/drivex.jpg',
    accentLabel: 'Planned Stack • P2P Marketplace',
  },
  {
    id: 'yonvix-ai',
    title: 'Yonvix.ai',
    status: 'In Progress',
    description:
      'An AI-powered productivity platform concept combining intelligent chat assistance, meeting collaboration, and AI resume-building capabilities.',
    highlights: [
      'AI Chat Assistant',
      'Meeting Collaboration',
      'AI Resume Builder',
      'Modular API Architecture',
    ],
    technologies: ['AI Chat Assistant', 'Meeting Collaboration', 'AI Resume Builder', 'Modular API Architecture'],
    categories: ['AI / Machine Learning', 'In Progress'],
    githubUrl: null,
    liveUrl: null,
    screenshotUrl: '/images/projects/yonvix-ai.jpg',
    accentLabel: 'Concept & Architecture • In Progress',
  },
];
