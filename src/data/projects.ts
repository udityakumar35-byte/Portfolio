import { Project } from '../types';

export const projectsData: Project[] = [
  {
    id: 'civic-connect',
    number: '01',
    title: 'CivicConnect',
    category: 'Full Stack • Public Infrastructure & AI',
    tagline: 'Bridging the transparency gap between citizens and municipal governance.',
    description:
      'A comprehensive civic engagement and grievance redressal platform enabling citizens to report civic infrastructure failures, track resolution milestones in real time, and hold public authorities accountable.',
    problem:
      'Citizens frequently struggle with opaque grievance filing systems, lost complaints, lack of progress tracking, and disconnected municipal response chains.',
    solution:
      'Architected a resilient Spring Boot backend with React frontend integrating an AI triage pipeline that automatically categorizes issues, extracts geotags, and dispatches tickets to relevant municipal departments with public audit logs.',
    technologies: ['Java', 'Spring Boot', 'React', 'MySQL', 'REST APIs', 'AI / NLP', 'Tailwind CSS'],
    keyFeatures: [
      'Automated issue classification & priority tagging using NLP heuristics',
      'Real-time grievance lifecycle tracking with SMS & webhook alerts',
      'Role-based administrative dashboard for municipal officers & technicians',
      'Interactive geo-tagged issue heatmaps with image evidence verification',
      'Public transparency scoreboard displaying municipal resolution turnaround times'
    ],
    githubUrl: 'https://github.com/udityakumar35-byte/CivicConnect',
    liveUrl: '#',
    image: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1200&q=80',
    accentColor: '#ff542e',
    metrics: [
      { label: 'Issue Routing', value: 'Instant' },
      { label: 'Transparency', value: '100% Public Audit' },
      { label: 'Architecture', value: 'RESTful Micro-Ready' }
    ]
  },
  {
    id: 'personal-portfolio',
    number: '02',
    title: 'Personal Portfolio',
    category: 'Design Engineering • Web Architecture',
    tagline: 'An editorial, high-contrast showcase inspired by high-fashion creative studios.',
    description:
      'A bespoke portfolio website engineered with React, TypeScript, and Tailwind CSS. Emphasizes typography-first hierarchy, smooth micro-interactions, responsive editorial grids, and seamless performance.',
    problem:
      'Generic portfolio templates tend to be cluttered, visually repetitive, and overloaded with SaaS gradients instead of putting craftsmanship and code front and center.',
    solution:
      'Constructed a minimal editorial layout inspired by high-end design retrospectives, featuring generous whitespace, accessible dialog interactions, spring-based animations, and structured modular data.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vite', 'Lucide Icons'],
    keyFeatures: [
      'Editorial magazine layout with high-impact bold typography and hairline grid structures',
      'Fluid interactive project modal with deep-linking, accessible keyboard trap & backdrop blur',
      'Dynamic custom cursor with interactive magnetic state detection',
      'Data-driven content architecture for frictionless updates without touching layout code',
      'Fully responsive fluid layouts tailored for ultra-wide, desktop, tablet, and mobile'
    ],
    githubUrl: 'https://github.com/udityakumar35-byte/portfolio',
    liveUrl: '#',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
    accentColor: '#e11d48',
    metrics: [
      { label: 'Performance', value: '100 / 100' },
      { label: 'Accessibility', value: 'WCAG AAA' },
      { label: 'Type Safety', value: '100% Strict TS' }
    ]
  }
];
