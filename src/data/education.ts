export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  branch?: string;
  specialization?: string;
  duration: string;
  metricLabel: string;
  metricValue: string;
  location?: string;
}

export const educationList: EducationItem[] = [
  {
    id: 'srm-ap',
    institution: 'SRM University AP',
    degree: 'Bachelor of Technology',
    branch: 'Computer Science and Engineering',
    specialization: 'Artificial Intelligence and Machine Learning',
    duration: '2024 – Present',
    metricLabel: 'CGPA',
    metricValue: '9.14 (up to 4th semester)',
    location: 'Andhra Pradesh, India',
  },
  {
    id: 'bie-ap',
    institution: 'Board of Intermediate Education, Andhra Pradesh',
    degree: 'Intermediate (Class XII)',
    duration: '2022 – 2024',
    metricLabel: 'Percentage',
    metricValue: '97.1%',
    location: 'Andhra Pradesh, India',
  },
];

export interface LeetCodeStats {
  totalLabel: string;
  language: string;
  easy: number;
  medium: number;
  hard: number;
  profileUrl: string;
  note: string;
}

export const leetcodeStats: LeetCodeStats = {
  totalLabel: '175+ Data Structures & Algorithms problems solved',
  language: 'C++',
  easy: 75,
  medium: 91,
  hard: 9,
  profileUrl: 'https://leetcode.com/u/vardhana_paluvai/',
  note: 'Verified resume figures (editable in src/data/education.ts)',
};
