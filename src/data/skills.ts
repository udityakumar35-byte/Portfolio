import { SkillCategory } from '../types';

export const skillCategoriesData: SkillCategory[] = [
  {
    category: 'LANGUAGES',
    description: 'Core languages utilized for robust backend algorithms, concurrent systems, and client interfaces.',
    skills: [
      { name: 'Java', highlight: true, description: 'Core OOP, Collections, Concurrency, JVM Internals' },
      { name: 'Python', highlight: true, description: 'Data Science, Machine Learning, Analytics & Automation' },
      { name: 'C++', highlight: false, description: 'Data Structures, Algorithmic efficiency, Memory basics' },
      { name: 'JavaScript', highlight: true, description: 'ES6+, Asynchronous programming, DOM APIs' },
      { name: 'TypeScript', highlight: true, description: 'Strict typing, Generics, Component contracts' }
    ]
  },
  {
    category: 'BACKEND',
    description: 'Server architectures, persistence engines, secure auth, and transactional database systems.',
    skills: [
      { name: 'Spring Boot', highlight: true, description: 'Dependency Injection, Spring MVC, Security, JPA' },
      { name: 'Hibernate', highlight: true, description: 'ORM Mapping, Entity Lifecycle, JPQL queries' },
      { name: 'REST APIs', highlight: true, description: 'HTTP verbs, Idempotency, JSON contracts, Error handling' },
      { name: 'MySQL', highlight: true, description: 'Relational schema design, Indexing, Transactions' }
    ]
  },
  {
    category: 'FRONTEND',
    description: 'Modern reactive component design, accessible markup, and bespoke design systems.',
    skills: [
      { name: 'React', highlight: true, description: 'Hooks, Component lifecycle, State management, Suspense' },
      { name: 'HTML5', highlight: false, description: 'Semantic structure, Accessibility, SEO hygiene' },
      { name: 'CSS3', highlight: false, description: 'Flexbox, Grid, Custom properties, Animations' },
      { name: 'Tailwind CSS', highlight: true, description: 'Utility-first architecture, Design tokenization' },
      { name: 'Framer Motion', highlight: false, description: 'Layout springs, Keyframe gestures, Stagger reveals' }
    ]
  },
  {
    category: 'TOOLS & ECOSYSTEM',
    description: 'Development pipelines, version control, build orchestrators, and productive IDE workflows.',
    skills: [
      { name: 'Git', highlight: true, description: 'Branching strategies, Rebase, Interactive history' },
      { name: 'GitHub', highlight: true, description: 'Pull Requests, Issue tracking, Actions, Code reviews' },
      { name: 'IntelliJ IDEA', highlight: true, description: 'Java profiling, Debugging, Refactoring suite' },
      { name: 'VS Code', highlight: false, description: 'Modern web engineering, Extension ecosystems' },
      { name: 'Maven', highlight: true, description: 'POM management, Dependency resolution, Build lifecycle' }
    ]
  }
];
