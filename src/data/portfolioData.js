export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export const skillCategories = [
  {
    title: 'Frontend',
    icon: '🎨',
    skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'UI/UX Design'],
  },
  {
    title: 'Backend',
    icon: '⚙️',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'Java', 'Authentication', 'SQL'],
  },
  {
    title: 'Embedded Systems',
    icon: '💡',
    skills: ['C', 'C++', 'Arduino', 'Microcontrollers', 'Firmware', 'Sensors'],
  },
  {
    title: 'Modeling & Tools',
    icon: '🛠️',
    skills: ['Figma', 'Blender', 'CAD Sketching', 'Git', 'VS Code', 'GitHub'],
  },
]

export const projects = [
  {
    id: 'atlas-analytics',
    title: 'Atlas Analytics',
    tagline: 'Product analytics platform for SaaS teams',
    image:
      'https://images.unsplash.com/photo-1551281044-8b1f3c0c1f17?auto=format&fit=crop&w=1200&q=80',
    problem:
      'Growth teams struggled to identify retention bottlenecks quickly across fragmented event dashboards.',
    solution:
      'Built a unified analytics workspace with cohort exploration, funnel analysis, and alerting to reduce time-to-insight.',
    features: [
      'Realtime dashboards with event stream ingestion',
      'Custom cohort filters and conversion funnels',
      'Automated anomaly alerts in Slack and email',
    ],
    challenges:
      'Designed a low-latency query experience while preserving cost efficiency for high-cardinality event data.',
    learnings:
      'Learned to balance UX polish with backend scalability through query caching and progressive loading.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Tailwind', 'Framer Motion'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
  },
  {
    id: 'relay-commerce',
    title: 'Relay Commerce',
    tagline: 'Headless commerce experience with smart checkout',
    image:
      'https://images.unsplash.com/photo-1556745757-8d76bdb6984b?auto=format&fit=crop&w=1200&q=80',
    problem:
      'The legacy storefront had slow page loads and a high checkout drop-off rate on mobile.',
    solution:
      'Developed a high-performance headless frontend with streamlined checkout and trust-building UX patterns.',
    features: [
      'Optimized cart with inline shipping and tax estimate',
      'Mobile-first checkout with address autocomplete',
      'CMS-driven product and campaign landing pages',
    ],
    challenges:
      'Maintained accessibility and conversion quality while introducing heavy visual merchandising modules.',
    learnings:
      'Refined component architecture for composable product sections and improved Lighthouse performance practices.',
    technologies: ['React', 'Express', 'MongoDB', 'Tailwind', 'Stripe API'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
  },
  {
    id: 'pulse-collab',
    title: 'Pulse Collab',
    tagline: 'Collaborative planning tool for distributed teams',
    image:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
    problem:
      'Remote teams lacked a focused, async-first workspace for sprint alignment and execution visibility.',
    solution:
      'Designed and built a collaborative planning app with timelines, ownership clarity, and team health indicators.',
    features: [
      'Drag-and-drop sprint board with timeline sync',
      'Role-based access and collaborative comments',
      'Project health scoring and risk highlighting',
    ],
    challenges:
      'Synchronizing shared state in collaborative views without causing interaction lag.',
    learnings:
      'Applied optimistic UI and reusable state patterns to improve reliability and perceived responsiveness.',
    technologies: ['React', 'Node.js', 'WebSockets', 'Tailwind', 'Docker'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
  },
  {
    id: 'nova-finance',
    title: 'Nova Finance',
    tagline: 'Personal finance dashboard with predictive insights',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    problem:
      'Users needed a simple way to track spending behavior and forecast cash flow with actionable guidance.',
    solution:
      'Crafted an intuitive dashboard that surfaces trends, budgeting insights, and custom goal tracking.',
    features: [
      'Budgeting planner with trend-based forecasting',
      'Category insights and monthly spending digest',
      'Goal tracking with milestone notifications',
    ],
    challenges:
      'Simplifying dense financial data into visuals that remain trustworthy and easy to understand.',
    learnings:
      'Strengthened data storytelling skills and visual hierarchy decisions for complex interfaces.',
    technologies: ['React', 'Express', 'PostgreSQL', 'Charting', 'Framer Motion'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
  },
]
