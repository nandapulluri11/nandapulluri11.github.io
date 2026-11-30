export type SkillCategoryId =
  | 'languages'
  | 'frontend'
  | 'backend'
  | 'database'
  | 'tools'
  | 'exploring'
  | 'soft';

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  subtitle: string;
  iconName:
    | 'Code2'
    | 'Layout'
    | 'Server'
    | 'Database'
    | 'Wrench'
    | 'Compass'
    | 'Users';
  items: string[];
  isExploring?: boolean;
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core languages used across academics & projects',
    iconName: 'Code2',
    items: ['Python', 'Java', 'JavaScript', 'C'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Building responsive, accessible interfaces',
    iconName: 'Layout',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'Server-side logic and API integration',
    iconName: 'Server',
    items: ['Python', 'Flask', 'REST APIs'],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Relational & document data modeling',
    iconName: 'Database',
    items: ['MySQL', 'SQL', 'MongoDB'],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    subtitle: 'Daily workflow & version control',
    iconName: 'Wrench',
    items: ['Visual Studio Code', 'Git', 'GitHub'],
  },
  {
    id: 'exploring',
    title: 'Currently Exploring',
    subtitle: 'Active learning & foundational exploration',
    iconName: 'Compass',
    items: ['Linux', 'Cloud Computing', 'AWS', 'DevOps', 'Generative AI'],
    isExploring: true,
  },
  {
    id: 'soft',
    title: 'Soft Skills',
    subtitle: 'Collaboration & engineering mindset',
    iconName: 'Users',
    items: [
      'Problem Solving',
      'Quick Learning',
      'Team Collaboration',
      'Adaptability',
      'Communication',
      'Continuous Learning',
    ],
  },
];
