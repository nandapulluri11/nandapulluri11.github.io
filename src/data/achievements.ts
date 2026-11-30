export interface CertificationItem {
  id: string;
  provider: string;
  detail?: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  type: 'Internship' | 'Technical Training';
  location?: string;
  summary: string;
}

export interface HackathonItem {
  id: string;
  event: string;
  organizer?: string;
  institution: string;
  projectPresented: string;
  description: string;
  outcome: string;
}

export const certifications: CertificationItem[] = [
  { id: 'nptel', provider: 'NPTEL' },
  { id: 'oracle', provider: 'Oracle' },
  { id: 'google-cloud', provider: 'Google Cloud' },
  { id: 'futureskills-prime', provider: 'FutureSkills Prime' },
  { id: 'mongodb', provider: 'MongoDB' },
  { id: 'hackerrank-python', provider: 'HackerRank – Python' },
];

export const experiences: ExperienceItem[] = [
  {
    id: 'decodelabs',
    title: 'DecodeLabs – Internship',
    organization: 'DecodeLabs',
    type: 'Internship',
    summary: 'Completed an internship engagement with DecodeLabs.',
  },
  {
    id: 'trailbliz',
    title: 'Trailbliz – Technical Training',
    organization: 'Trailbliz',
    type: 'Technical Training',
    location: 'Malla Reddy University',
    summary:
      'Completed technical training conducted by Trailbliz at Malla Reddy University.',
  },
];

export const hackathons: HackathonItem[] = [
  {
    id: 'hackindia-spark-11',
    event: 'HackIndia Spark 11',
    institution: 'Represented Malla Reddy University',
    projectPresented: 'MediTwin AI',
    description:
      'Participated representing Malla Reddy University and presented MediTwin AI, an AI-powered healthcare concept.',
    outcome: 'Participation certificate received',
  },
  {
    id: 'masquerade-26',
    event: "Masquerade '26 – Turing Test",
    organizer: 'Organized by Alan Turing Club',
    institution: 'Malla Reddy University',
    projectPresented: 'Yonvix.ai',
    description:
      "Participated in Masquerade '26 – Turing Test organized by Alan Turing Club, Malla Reddy University, and presented Yonvix.ai.",
    outcome: 'Participation certificate received',
  },
];
