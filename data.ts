import { Project, Skill, ExperienceItem, Testimonial } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'corporate-site',
    title: 'Enterprise Corporate Platform',
    category: 'Corporate',
    description: 'A robust, scalable corporate platform for financial technology services.',
    longDescription: 'Developed a high-concurrency corporate website with dynamic content management, secure client portals, and real-time data visualization components for enhanced user engagement.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000',
    tags: ['Next.js', 'PostgreSQL', 'TypeScript', 'Tailwind'],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
    year: '2026',
    stats: [
      { label: 'Page Load Speed', value: '450ms' },
      { label: 'Conversion Rate', value: '+35%' },
      { label: 'Uptime', value: '99.9%' }
    ]
  },
  {
    id: 'e-commerce-store',
    title: 'Modern E-Commerce Solution',
    category: 'E-Commerce',
    description: 'Full-featured online store with seamless payment integration and optimized customer experience.',
    longDescription: 'Built a sleek e-commerce platform focusing on performance and mobile responsiveness. Integrated Stripe for payments, advanced inventory search, and automated shipping workflows.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=1000',
    tags: ['React', 'Stripe', 'Node.js', 'Redux'],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
    year: '2026',
    stats: [
      { label: 'Checkout Conversion', value: '+40%' },
      { label: 'Mobile Optimization', value: '100%' },
      { label: 'Support Response', value: '< 2h' }
    ]
  },
  {
    id: 'portfolio-case',
    title: 'Creative Agency Portfolio',
    category: 'Portfolio',
    description: 'An immersive, animation-rich portfolio website for a digital creative agency.',
    longDescription: 'Created a high-fidelity creative portfolio utilizing Framer Motion and WebGL for smooth user experiences, demonstrating advanced design principles and modern web development.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1000',
    tags: ['Framer Motion', 'React', 'GSAP', 'WebGL'],
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
    year: '2025',
    stats: [
      { label: 'Engagement Time', value: '+120%' },
      { label: 'Performance Score', value: '98/100' },
      { label: 'User Retention', value: '+60%' }
    ]
  },
  {
    id: 'landing-page-launch',
    title: 'Conversion-Optimized Landing Page',
    category: 'Landing Page',
    description: 'A high-converting landing page built for a new digital product launch.',
    longDescription: 'Designed and developed a landing page focusing on user psychology and conversion optimization, significantly increasing lead sign-up rates through targeted AB testing and clean UI.',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Google Analytics'],
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
    year: '2025',
    stats: [
      { label: 'Lead Capture Rate', value: '+55%' },
      { label: 'AB Test Improvement', value: '+20%' },
      { label: 'Bounce Rate Reduction', value: '-30%' }
    ]
  }
];

export const SKILLS: Skill[] = [
  {
    name: 'React & Next.js',
    category: 'Frontend',
    level: 95,
    icon: 'Briefcase',
    description: 'Developing high-concurrency, SEO-optimized, and pixel-perfect UIs with modern React stack technologies.'
  },
  {
    name: 'TypeScript',
    category: 'Frontend',
    level: 90,
    icon: 'Brain',
    description: 'Writing robust, type-safe code for maintainable large-scale applications.'
  },
  {
    name: 'Node.js & Express',
    category: 'Backend',
    level: 88,
    icon: 'Briefcase',
    description: 'Engineering scalable server-side systems, RESTful APIs, and real-time integrations.'
  },
  {
    name: 'PostgreSQL & Databases',
    category: 'Backend',
    level: 85,
    icon: 'Briefcase',
    description: 'Designing relational database schemas, query optimization, and secure data storage solutions.'
  },
  {
    name: 'Figma & UI/UX',
    category: 'Design',
    level: 90,
    icon: 'Briefcase',
    description: 'Prototyping intuitive designs, creating design systems, and conducting user research for optimal experience.'
  },
  {
    name: 'Digital Entrepreneurship',
    category: 'Entrepreneurship',
    level: 80,
    icon: 'Rocket',
    description: 'Focusing on strategic business growth, project management, and delivering high-value digital products.'
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Lead Web Developer',
    company: 'Tech Innovators Co.',
    period: '2025 - Present',
    description: [
      'Leading end-to-end web product development.',
      'Architecting and implementing scalable front-end and back-end systems.',
      'Mentoring junior developers and defining technical best practices.',
      'Collaborating with UI/UX designers to bring vision to life.'
    ],
    skills: ['Next.js', 'Node.js', 'PostgreSQL', 'Architecture']
  },
  {
    id: 'exp-2',
    role: 'UI/UX Designer & Frontend Lead',
    company: 'Creative Visions Agency',
    period: '2024 - 2025',
    description: [
      'Designing client-centric digital experiences from wireframe to deployment.',
      'Developing high-performance responsive interfaces.',
      'Implementing accessibility guidelines and web performance best practices.',
      'Successfully delivered over 20 client projects.'
    ],
    skills: ['Figma', 'React', 'CSS3', 'Accessibility']
  },
  {
    id: 'exp-3',
    role: 'Digital Entrepreneur & Freelance Developer',
    company: 'Self-Employed Ventures',
    period: '2023 - 2024',
    description: [
      'Building and maintaining a range of digital tools and websites.',
      'Managing client relationships, delivering high-impact solutions.',
      'Driving project lifecycles from proposal to post-launch maintenance.',
      'Gaining deep insights into business scaling.'
    ],
    skills: ['Entrepreneurship', 'Full Stack Development', 'Sales', 'Project Management']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    quote: "Senitha is an exceptionally skilled developer. His ability to blend technical precision with deep design thinking resulted in a product we are truly proud of.",
    author: "CEO, Tech Corp",
    role: "Client",
    company: "Innovative Tech",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100"
  },
  {
    id: 't-2',
    quote: "Professional, fast, and highly reliable. Senitha delivered our platform ahead of time with quality that far exceeded our expectations.",
    author: "Operations Lead",
    role: "E-Commerce",
    company: "Retail Inc.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100"
  },
  {
    id: 't-3',
    quote: "An incredible UI/UX designer. Senitha understands the user so well, making every interaction feeling natural and intuitive.",
    author: "Product Designer",
    role: "Freelance",
    company: "Creative Co.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100"
  }
];
