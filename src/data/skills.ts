export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'ai-ml',
    title: 'Artificial Intelligence & Machine Learning',
    subtitle: 'Models, vision pipelines & LLM integrations',
    items: [
      'Machine Learning',
      'Computer Vision',
      'YOLO11',
      'PyTorch',
      'OpenCV',
      'LLM Integration',
      'Google Gemini API',
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core systems, scripting & typed web development',
    items: ['C++', 'Python', 'Java', 'JavaScript', 'TypeScript'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interactive UI, styling & modern build tooling',
    items: ['React', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite'],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'API design, services & server-side engineering',
    items: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs'],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational and document data modeling',
    items: ['MongoDB', 'PostgreSQL', 'SQL'],
  },
  {
    id: 'core-cs',
    title: 'Core Computer Science',
    subtitle: 'Foundational systems & algorithmic problem solving',
    items: [
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
      'Operating Systems',
      'Database Management Systems',
      'Computer Networks',
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    subtitle: 'Version control, editors & notebook environments',
    items: ['Git', 'GitHub', 'VS Code', 'Google Colab'],
  },
];
