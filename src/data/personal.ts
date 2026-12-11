export interface SocialLink {
  id: 'github' | 'linkedin' | 'leetcode' | 'email';
  label: string;
  handle: string;
  url: string;
}

export interface PersonalInfo {
  fullName: string;
  displayName: string;
  initials: string;
  headline: string;
  heroTitle: string;
  supportingStatement: string;
  heroDescription: string;
  availabilityLabel: string;
  email: string;
  phone: string;
  location: string;
  university: string;
  degree: string;
  specialization: string;
  expectedGraduation: string;
  cgpa: string;
  resumePath: string;
  resumeDownloadName: string;
  aboutParagraphs: string[];
  aboutHighlights: {
    title: string;
    description: string;
    area: string;
  }[];
  socialLinks: SocialLink[];
  contactFormEndpoint?: string;
}

export const personalInfo: PersonalInfo = {
  fullName: 'Paluvai Vishnu Vardhana Reddy',
  displayName: 'Vishnu Vardhana Reddy',
  initials: 'VVR',
  headline: 'AI Engineer | Machine Learning Enthusiast | Full-Stack Developer',
  heroTitle: "Hi, I'm Vishnu Vardhana Reddy.",
  supportingStatement:
    'I build intelligent systems, experiment with AI models, and transform innovative ideas into practical AI-powered applications.',
  heroDescription:
    'Computer Science undergraduate specializing in Artificial Intelligence and Machine Learning, passionate about computer vision, generative AI, LLM integrations, and full-stack product development.',
  availabilityLabel: 'Available for AI/ML, LLM & Software Engineering Internships',
  email: 'paluvaivishnu6@gmail.com',
  phone: '+91-8639654365',
  location: 'Andhra Pradesh, India',
  university: 'SRM University AP',
  degree: 'B.Tech in Computer Science and Engineering',
  specialization: 'Artificial Intelligence and Machine Learning',
  expectedGraduation: '2028',
  cgpa: '9.14 (up to 4th semester)',
  resumePath: '/Vishnu_Vardhana_Reddy_Resume.pdf',
  resumeDownloadName: 'Vishnu_Vardhana_Reddy_Resume.pdf',
  aboutParagraphs: [
    'I am a Computer Science and Engineering undergraduate specializing in Artificial Intelligence and Machine Learning at SRM University AP.',
    'I am passionate about building practical AI applications and exploring how artificial intelligence can solve real-world problems.',
    'My technical interests include computer vision, machine learning, generative AI, large language models, AI-powered automation, and full-stack software development.',
    'I enjoy experimenting with AI models, integrating APIs, developing intelligent systems, debugging complex problems, and turning ideas into working products.',
    'Through my independent projects and internship experiences, I have gained practical exposure to AI development, backend engineering, model integration, and modern web technologies.',
  ],
  aboutHighlights: [
    {
      area: '01 / Vision & Inference',
      title: 'Computer Vision Pipelines',
      description:
        'Custom-trained YOLOv11 detection workflows, OpenCV spatial calibration, perspective warp correction, and ONNX Runtime exploration.',
    },
    {
      area: '02 / Generative Systems',
      title: 'LLM & API Integration',
      description:
        'Practical Google Gemini API integration for structured copy generation, AI assistants, prompt iteration, and reliable JSON/REST workflows.',
    },
    {
      area: '03 / Product Engineering',
      title: 'Full-Stack Architecture',
      description:
        'End-to-end engineering with React, TypeScript, FastAPI, Node.js, Express.js, and MongoDB—turning models into usable web products.',
    },
    {
      area: '04 / Experimentation',
      title: 'Debugging & Evaluation',
      description:
        'Hands-on testing of model outputs, identifying edge-case failures in real inputs, and iterating rapidly on product usability.',
    },
  ],
  socialLinks: [
    {
      id: 'github',
      label: 'GitHub',
      handle: 'github.com/paluvaivishnu',
      url: 'https://github.com/paluvaivishnu',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'linkedin.com/in/vishnu-paluvai',
      url: 'https://linkedin.com/in/vishnu-paluvai',
    },
    {
      id: 'leetcode',
      label: 'LeetCode',
      handle: 'leetcode.com/u/vardhana_paluvai',
      url: 'https://leetcode.com/u/vardhana_paluvai/',
    },
    {
      id: 'email',
      label: 'Email',
      handle: 'paluvaivishnu6@gmail.com',
      url: 'mailto:paluvaivishnu6@gmail.com',
    },
  ],
  // Optional: set a Formspree or Web3Forms endpoint to enable direct background submissions.
  // When undefined, the contact form validates input and opens a pre-filled mailto draft + copy helper.
  contactFormEndpoint: undefined,
};
