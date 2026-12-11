export interface ExperienceItem {
  id: string;
  organization: string;
  position: string;
  duration: string;
  workType: string;
  certificateId: string;
  isPrimary?: boolean;
  program?: string;
  highlights: string[];
  technologies: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: 'nighatech',
    organization: 'NighaTech Global Pvt. Ltd.',
    position: 'AI/ML Engineering Intern',
    duration: 'June 2026 – July 2026',
    workType: 'Remote / India',
    certificateId: '591347967215',
    isPrimary: true,
    highlights: [
      'Engineered computer vision and generative AI modules for automated object detection and precision target scoring using Python, YOLOv11, and OpenCV.',
      'Architected and integrated full-stack REST APIs and interactive frontend workflows using FastAPI, React, Node.js, Express.js, MongoDB, and Google Gemini.',
    ],
    technologies: [
      'Python',
      'YOLOv11',
      'OpenCV',
      'FastAPI',
      'React',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Google Gemini',
    ],
  },
  {
    id: 'smartbridge',
    organization: 'SmartBridge Educational Services Pvt. Ltd.',
    position: 'Vibe Coding Intern',
    duration: '2026',
    workType: 'Virtual Internship',
    certificateId: 'VIP-VC-2026-0207',
    program: '120-hour intensive program',
    highlights: [
      'Built and deployed full-stack web prototypes during a 120-hour intensive program, leveraging AI-assisted development workflows, REST APIs, and modern frontend frameworks.',
    ],
    technologies: ['AI-Assisted Workflows', 'REST APIs', 'Full-Stack Prototypes', 'Modern Frontend'],
  },
];
