export interface CertificationItem {
  id: string;
  name: string;
  organization: string;
  platform?: string;
  credentialId?: string;
  verifyUrl?: string;
  category: 'technical' | 'internship' | 'upcoming';
  statusLabel: string;
}

export const certifications: CertificationItem[] = [
  {
    id: 'mongodb-assoc',
    name: 'MongoDB Certified Associate Developer',
    organization: 'MongoDB, Inc.',
    credentialId: 'MDBmw5mauq0x7',
    verifyUrl:
      'https://drive.google.com/file/d/1vOHx0O7b7q5277I-67LojAwp1LLEOLD7/view?usp=sharing',
    category: 'technical',
    statusLabel: 'Verified Credential',
  },
  {
    id: 'ibm-java-oop',
    name: 'Object Oriented Programming in Java',
    organization: 'IBM',
    platform: 'Coursera',
    verifyUrl: 'https://coursera.org/verify/T2PD577WTM0U',
    category: 'technical',
    statusLabel: 'Verified Credential',
  },
  {
    id: 'nighatech-cert',
    name: 'AI/ML Engineering Internship Certificate',
    organization: 'NighaTech Global Pvt. Ltd.',
    credentialId: '591347967215',
    category: 'internship',
    statusLabel: 'Internship Credential ID',
  },
  {
    id: 'smartbridge-cert',
    name: 'Vibe Coding Virtual Internship (120-Hour Program)',
    organization: 'SmartBridge Educational Services Pvt. Ltd.',
    credentialId: 'VIP-VC-2026-0207',
    category: 'internship',
    statusLabel: 'Internship Credential ID',
  },
];
