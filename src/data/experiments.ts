export interface AIFrontierItem {
  id: string;
  title: string;
  focusArea: string;
  description: string;
  tools: string[];
  status: 'Active Practice' | 'Ongoing Exploration';
}

export interface ProductThinkingTopic {
  id: string;
  title: string;
  hypothesis: string;
  evaluationCriteria: string[];
  status: 'Planned Exploration';
}

export const aiFrontiers: AIFrontierItem[] = [
  {
    id: 'gemini-api-integration',
    title: 'Google Gemini API Integration',
    focusArea: 'Structured LLM Pipelines',
    description:
      'Integrating Google Gemini models into full-stack Node.js, Express, and FastAPI services for marketing copy generation, conversational assistants, and reliable structured responses.',
    tools: ['Google Gemini API', 'REST APIs', 'TypeScript', 'Python'],
    status: 'Active Practice',
  },
  {
    id: 'prompt-and-output-eval',
    title: 'Prompt Engineering & Model Output Evaluation',
    focusArea: 'Quality & Reliability',
    description:
      'Iterating on system prompts, formatting constraints, and edge-case testing to diagnose failure modes and improve consistency in AI-generated outputs.',
    tools: ['Prompt Design', 'Output Review', 'Edge-Case Testing'],
    status: 'Active Practice',
  },
  {
    id: 'cv-model-experimentation',
    title: 'Computer Vision Experimentation',
    focusArea: 'Detection & Calibration',
    description:
      'Training and evaluating custom YOLO11 / YOLOv11m and MobileNet models alongside OpenCV geometric transformations and ONNX Runtime inference workflows.',
    tools: ['YOLO11', 'PyTorch', 'OpenCV', 'ONNX Runtime'],
    status: 'Active Practice',
  },
  {
    id: 'ai-assisted-dev',
    title: 'AI-Assisted Development & API Orchestration',
    focusArea: 'Rapid Prototyping',
    description:
      'Combining AI-assisted coding workflows with backend API engineering and open-source model exploration to take product concepts from prototype to working software.',
    tools: ['FastAPI', 'React', 'Google Colab', 'Open-Source Models'],
    status: 'Ongoing Exploration',
  },
];

// Editable collection for future AI Product Thinking explorations (not presented as completed projects)
export const productThinkingTopics: ProductThinkingTopic[] = [
  {
    id: 'long-form-video-analysis',
    title: 'Long-Form Video Analysis',
    hypothesis:
      'Exploring multimodal segmentation and transcript alignment to surface high-signal segments from long-form media.',
    evaluationCriteria: ['Segment coherence', 'Latency vs. context window', 'Cost per minute'],
    status: 'Planned Exploration',
  },
  {
    id: 'podcast-highlight-id',
    title: 'Podcast Highlight Identification',
    hypothesis:
      'Investigating how LLMs score conversational hooks, topic shifts, and standalone clarity for short-form clips.',
    evaluationCriteria: ['Hook retention', 'Speaker context preservation', 'False-positive rate'],
    status: 'Planned Exploration',
  },
  {
    id: 'promotional-captions',
    title: 'AI-Generated Promotional Captions & Workflows',
    hypothesis:
      'Testing prompt templates that adapt tone across platforms while preserving creator voice and factual grounding.',
    evaluationCriteria: ['Brand consistency', 'Factual accuracy', 'Edit distance by humans'],
    status: 'Planned Exploration',
  },
  {
    id: 'llm-evaluation-automation',
    title: 'AI Model Quality Evaluation & LLM Automation',
    hypothesis:
      'Comparing model quality, latency, and API cost tradeoffs across internal automation and video-to-short-form workflows.',
    evaluationCriteria: ['Output quality rubric', 'Failure mode taxonomy', 'Token & latency budget'],
    status: 'Planned Exploration',
  },
];
