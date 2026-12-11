export type ProjectVisualType =
  | 'bullseye'
  | 'brandforge'
  | 'wastecity'
  | 'prajavaradhi'
  | 'bidsphere';

export interface ProjectItem {
  id: string;
  name: string;
  shortTitle: string;
  category: string;
  kind: 'individual' | 'collaborative';
  badgeText?: string;
  featuredRank?: number;
  description: string;
  problemSolved: string;
  technicalApproach: string;
  technologies: string[];
  implementationDetails: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  demoVideoUrl?: string;
  visualType: ProjectVisualType;
  visualCaption: string;
}

export const individualProjects: ProjectItem[] = [
  {
    id: 'bullseye-ai',
    name: 'Bullseye AI / Archery Board AI',
    shortTitle: 'Archery Board AI',
    category: 'Computer Vision | Deep Learning | AI Engineering',
    kind: 'individual',
    featuredRank: 1,
    description:
      'Developed an AI-powered archery and shooting target scoring system that automates target detection, impact localization, and precision score analysis using computer vision.',
    problemSolved:
      'Manual target scoring from angled camera captures is slow, subjective, and sensitive to camera perspective distortion.',
    technicalApproach:
      'Trained a custom YOLOv11 detector on ~3,000 annotated target images, paired with an OpenCV perspective warp correction and spatial calibration pipeline exposed via FastAPI, while exploring client-side inference with ONNX Runtime.',
    technologies: [
      'Python',
      'YOLOv11',
      'FastAPI',
      'PyTorch',
      'OpenCV',
      'ONNX Runtime',
      'Computer Vision',
    ],
    implementationDetails: [
      'Custom-trained YOLOv11 model trained on approximately 3,000 target images',
      'Automated target and impact localization pipeline',
      'Perspective warp correction and spatial calibration using OpenCV',
      'Simulator and Photo Analyzer modes with target scoring rules, magnifying loupe, and heatmap toggles',
      'Explored browser-based model inference using ONNX Runtime',
    ],
    githubUrl: 'https://github.com/paluvaivishnu/Archery-board',
    demoVideoUrl: 'https://drive.google.com/file/d/1Ti0SWzJdLa6liW6r073zyN9sxTKukp9u/view?usp=drive_link',
    visualType: 'bullseye',
    visualCaption: 'Design Illustration — Simulated CV target localization & perspective grid',
  },
  {
    id: 'brandforge-ai',
    name: 'BrandForge AI – AI-Powered Brand Poster Generator',
    shortTitle: 'BrandForge AI',
    category: 'Generative AI | LLM Integration | Full-Stack Development',
    kind: 'individual',
    featuredRank: 2,
    description:
      'Developed a full-stack AI-powered poster generation platform that enables users to create customized marketing content and promotional posters while maintaining consistent brand identity.',
    problemSolved:
      'Creating on-brand promotional posters requires coordinating copywriting, brand color palettes, and layout design across disconnected tools.',
    technicalApproach:
      'Combined Google Gemini API for automated marketing copy and AI-assisted visual generation with customizable brand kits and an interactive Konva.js drag-and-drop canvas editor backed by Express.js, MongoDB, and JWT auth.',
    technologies: [
      'React',
      'TypeScript',
      'Express.js',
      'MongoDB',
      'Konva.js',
      'Google Gemini API',
      'JWT Authentication',
    ],
    implementationDetails: [
      'Google Gemini API integration for automated marketing copy and AI-assisted visual generation',
      'Customizable brand kits to enforce consistent colors and brand identity',
      'Interactive Konva.js canvas editor with drag-and-drop poster manipulation',
      'JWT authentication for user accounts and saved brand assets',
      'High-resolution PNG export directly from the interactive canvas',
    ],
    githubUrl: 'https://github.com/paluvaivishnu/Poster-generater-',
    visualType: 'brandforge',
    visualCaption: 'Design Illustration — Interactive Konva.js canvas & brand kit workspace',
  },
  {
    id: 'smart-city-waste',
    name: 'AI-Powered Smart City Waste Segregation and Recycling Platform',
    shortTitle: 'Smart City Waste AI',
    category: 'Artificial Intelligence | Deep Learning | Computer Vision',
    kind: 'individual',
    featuredRank: 3,
    description:
      'Developed an AI-powered smart waste management solution designed to improve waste identification, segregation, and recycling workflows.',
    problemSolved:
      'Mixed urban waste streams reduce recycling recovery rates when manual sorting cannot keep pace with collection volume.',
    technicalApproach:
      'Applied YOLOv11m object detection alongside MobileNet classification in Python to identify waste items and support automated sorting and recycling categorization.',
    technologies: [
      'YOLOv11m',
      'MobileNet',
      'Python',
      'Computer Vision',
      'Deep Learning',
    ],
    implementationDetails: [
      'AI-based waste classification across recyclable and non-recyclable streams',
      'Object detection and localization using YOLOv11m and MobileNet',
      'SmartCity AI Platform web interface for waste operations and segregation support',
      'Computer vision-based waste analysis pipeline for smart city sustainability',
    ],
    demoVideoUrl: 'https://drive.google.com/file/d/1kl5HzT42NxPvcOXl1gGHmGqF7CQYI4lI/view?usp=drive_link',
    visualType: 'wastecity',
    visualCaption: 'Design Illustration — Multi-class waste detection & segregation routing',
  },
  {
    id: 'prajavaradhi',
    name: 'PrajaVaradhi – Citizen Complaint Management System',
    shortTitle: 'PrajaVaradhi',
    category: 'Full-Stack Development | Backend Engineering',
    kind: 'individual',
    featuredRank: 4,
    description:
      'Developed a citizen complaint management platform designed to simplify complaint registration, tracking, and administration for public services in Andhra Pradesh.',
    problemSolved:
      'Fragmented civic grievance reporting makes it difficult for citizens to track resolution progress and for administrators to organize incoming issues.',
    technicalApproach:
      'Built a structured Node.js and Express.js REST API connected to MongoDB with JWT authentication and authorization, paired with a clean web interface for filing and administering public service complaints.',
    technologies: [
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT Authentication',
      'HTML',
      'CSS',
      'JavaScript',
    ],
    implementationDetails: [
      'End-to-end citizen complaint registration and status tracking workflows',
      'RESTful backend APIs built with Node.js and Express.js',
      'JWT-based authentication and role-scoped authorization',
      'Persistent MongoDB storage for grievance records and administrative updates',
    ],
    visualType: 'prajavaradhi',
    visualCaption: 'Design Illustration — Civic complaint tracking & admin workflow view',
  },
];

export const collaborativeProjects: ProjectItem[] = [
  {
    id: 'bidsphere',
    name: 'BidSphere – Real-Time Auction Platform',
    shortTitle: 'BidSphere',
    category: 'Collaborative Group Project | Full-Stack & Real-Time Systems',
    kind: 'collaborative',
    badgeText: 'COLLABORATIVE GROUP PROJECT',
    description:
      'Collaboratively developed a real-time online auction platform featuring live bidding, secure payment integration, notifications, and AI-powered assistance.',
    problemSolved:
      'Standard request-response web stores introduce bid latency and miss automated bidding, real-time notifications, and payment verification.',
    technicalApproach:
      'Engineered in a collaborative team using React, Node.js, Express.js, and MongoDB with Socket.IO for low-latency live bidding, JWT + Google OAuth + RBAC security, Razorpay checkout, Twilio SMS alerts, and a Google Gemini AI assistant.',
    technologies: [
      'React',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.IO',
      'Razorpay',
      'Twilio',
      'Google Gemini AI',
    ],
    implementationDetails: [
      'Low-latency real-time bidding powered by Socket.IO',
      'JWT and Google OAuth authentication with role-based access control (RBAC)',
      'Razorpay payment gateway integration and Twilio SMS alerts',
      'Google Gemini AI assistant and automated proxy-bidding workflows',
    ],
    githubUrl: 'https://github.com/paluvaivishnu/BidSphere',
    visualType: 'bidsphere',
    visualCaption: 'Design Illustration — Real-time Socket.IO auction & proxy-bidding stream',
  },
];
