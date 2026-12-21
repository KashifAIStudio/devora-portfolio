import {
  Atom,
  Braces,
  Code2,
  GitBranch,
  LayoutTemplate,
  Lightbulb,
  Monitor,
  MonitorSmartphone,
  Palette,
  Puzzle,
  Rocket,
  Sparkles,
  Wind,
} from 'lucide-react';
import GithubIcon from '../components/GithubIcon';

export const profile = {
  name: 'Kashif Noor',
  initials: 'KN',
  title: 'Aspiring Frontend Developer',
  tagline: 'Building modern digital experiences with creativity and code.',
  email: 'kashifperson12@gmail.com',
  github: 'https://github.com/KashifAIStudio',
  githubLabel: 'github.com/KashifAIStudio',
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export const hero = {
  badge: 'Open to learning and collaboration',
  heading: {
    lead: 'Building',
    accent: 'digital experiences',
    middle: 'that make an',
    end: 'impact.',
  },
  intro:
    "I'm Kashif Noor, an aspiring frontend developer passionate about creating modern, responsive and user-friendly web experiences.",
};

export const marqueeItems = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'React',
  'Responsive Design',
  'Tailwind CSS',
  'Git',
  'GitHub',
  'VS Code',
];

export const about = {
  eyebrow: 'About',
  titleLead: 'A developer in the making, drawn to the',
  titleAccent: 'craft of the web.',
  lead: 'I believe a good website should feel effortless. It should be clear, fast, and comfortable on every screen.',
  paragraphs: [
    "My interest in frontend development started with a simple question: how do these pages come together? That curiosity turned into a daily habit of learning, experimenting and rebuilding what I see around me.",
    "I enjoy the mix of logic and creativity in this work. Structure, layout and clean code solve the problem. Colour, type and motion make the experience feel human. I care about both sides.",
    "I'm still at the start of my journey, and I'm honest about that. Every day I practise the basics, ask questions and push myself to learn something new. I'm looking for the next step: real work, real feedback and real growth.",
  ],
  quote: 'I care about how a page feels, not only how it looks.',
  principles: [
    {
      icon: Lightbulb,
      title: 'Curiosity first',
      text: 'I ask how things work, then try to build them myself.',
    },
    {
      icon: Palette,
      title: 'Design with care',
      text: 'Clean layouts, readable type and details that feel right.',
    },
    {
      icon: Puzzle,
      title: 'Solve real problems',
      text: 'I like turning a messy idea into something simple and usable.',
    },
    {
      icon: Sparkles,
      title: 'Keep learning',
      text: 'I practise often, accept feedback and improve with each build.',
    },
  ],
  facts: [
    { label: 'Role', value: 'Aspiring Frontend Developer' },
    { label: 'Learning', value: 'HTML5 · CSS3 · JavaScript' },
    { label: 'Exploring', value: 'React · Tailwind CSS · Responsive design' },
    { label: 'Mindset', value: 'Curious, honest and consistent' },
  ],
};

export const skillsIntro = {
  eyebrow: 'Skills',
  titleLead: 'The skills I am',
  titleAccent: 'building on.',
  description:
    "I'm early in my journey, so I share where each skill stands instead of made-up numbers.",
};

export const skillGroups = [
  {
    id: 'learning',
    label: 'Currently learning',
    title: 'The building blocks',
    description: 'The skills I practise every day and use in every small build.',
    items: [
      {
        icon: Code2,
        name: 'HTML5',
        tagline: 'Structure with meaning',
        details: ['Semantic layout', 'Forms and inputs', 'Accessible markup'],
      },
      {
        icon: Palette,
        name: 'CSS3',
        tagline: 'Layout, style and motion',
        details: ['Flexbox and Grid', 'Responsive layouts', 'Transitions and animation'],
      },
      {
        icon: Braces,
        name: 'JavaScript',
        tagline: 'Logic and interaction',
        details: ['DOM and events', 'Functions and arrays', 'Async basics'],
      },
    ],
  },
  {
    id: 'exploring',
    label: 'Exploring',
    title: 'The next layer',
    description: 'Topics I am actively studying to build richer interfaces.',
    items: [
      {
        icon: Atom,
        name: 'React',
        tagline: 'Components, props and state',
        details: ['Reusable components', 'Hooks and state', 'Project structure'],
      },
      {
        icon: MonitorSmartphone,
        name: 'Responsive Web Design',
        tagline: 'One site, every screen',
        details: ['Mobile-first thinking', 'Fluid type and spacing', 'Flexible grids'],
      },
      {
        icon: Wind,
        name: 'Tailwind CSS',
        tagline: 'Styling at speed',
        details: ['Utility classes', 'Design tokens', 'Consistent spacing'],
      },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    title: 'My everyday setup',
    description: 'The tools I use to write, track and share my code.',
    items: [
      { icon: GitBranch, name: 'Git', tagline: 'Version control' },
      { icon: GithubIcon, name: 'GitHub', tagline: 'Code and collaboration' },
      { icon: Monitor, name: 'VS Code', tagline: 'My code editor' },
    ],
  },
];

export const projects = {
  eyebrow: 'Projects',
  titleLead: 'First projects in',
  titleAccent: 'development.',
  description:
    "I don't have finished projects yet, and I won't invent any. This is where my work will live as I build it.",
  featured: {
    name: 'Devora Portfolio',
    status: 'In Progress',
    summary:
      'The site you are looking at. A responsive personal portfolio built from scratch with React and Vite.',
    description:
      'It includes a dark and light theme, a mobile menu, scroll animations, a validated contact form that opens the email app, and accessible keyboard navigation.',
    stack: ['React', 'Vite', 'CSS', 'Lucide React', 'GitHub Pages'],
    highlights: [
      'Component-based structure with reusable sections',
      'Responsive layouts for mobile, tablet and desktop',
      'Accessible navigation with visible focus states',
    ],
    repoNote: 'Source code will be published on GitHub when it is ready.',
  },
  next: {
    label: 'Up next',
    title: 'More projects are on the way.',
    text: "I'm building small, practical projects to sharpen my skills. New work will appear here as soon as it is ready to share.",
    icon: LayoutTemplate,
  },
};

export const journey = {
  eyebrow: 'Journey',
  titleLead: 'An honest learning',
  titleAccent: 'journey.',
  description:
    'No shortcuts and no made-up milestones. Just the steps I have taken so far and where I am heading next.',
  steps: [
    {
      number: '01',
      stage: 'Foundations',
      title: 'HTML and CSS',
      status: 'Where it started',
      statusTone: 'done',
      text: 'I learned how to structure a page with semantic HTML and style it with modern CSS. Flexbox, Grid and responsive layouts became my first real tools.',
      icon: Code2,
    },
    {
      number: '02',
      stage: 'Interaction',
      title: 'JavaScript exploration',
      status: 'Practising',
      statusTone: 'done',
      text: 'I started adding behaviour to my pages: variables, functions, events and DOM updates. I am learning to write logic that is simple and easy to read.',
      icon: Braces,
    },
    {
      number: '03',
      stage: 'Current focus',
      title: 'Learning React',
      status: 'In progress',
      statusTone: 'active',
      text: 'I am studying components, props, state and hooks. This portfolio is my first full project built with React, and I am learning something new at every step.',
      icon: Atom,
    },
    {
      number: '04',
      stage: 'Next step',
      title: 'Building practical projects',
      status: 'Up next',
      statusTone: 'next',
      text: 'My goal is to build real, useful projects, share them openly on GitHub and keep improving through feedback and practice.',
      icon: Rocket,
    },
  ],
};

export const contact = {
  eyebrow: 'Contact',
  titleLead: "Let's build something",
  titleAccent: 'together.',
  description:
    "Have a question, some feedback, or an opportunity to share? Send me an email. I'm always happy to talk about frontend development and learning.",
};
