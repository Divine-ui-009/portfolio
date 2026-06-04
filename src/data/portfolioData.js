export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export const skillCategories = [
  {
    title: 'Frontend Development',
    icon: 'Layout',
    description: 'Creating responsive, responsive interface designs.',
    skills: ['React.js', 'JavaScript (ES6+)', 'HTML5 & CSS3', 'Tailwind CSS', 'Bootstrap', 'Responsive Web Design'],
  },
  {
    title: 'Backend & APIs',
    icon: 'Cpu',
    description: 'Designing scalable business logic and database layers.',
    skills: ['Spring Boot (Java)', 'Node.js', 'Express.js', 'Laravel (PHP)', 'REST APIs', 'JWT & OAuth Security'],
  },
  {
    title: 'Embedded Systems',
    icon: 'Radio',
    description: 'Programming hardware and microcontrollers.',
    skills: ['C / C++', 'Arduino', 'Microcontrollers', 'Firmware Development', 'Sensors & Actuators', 'I2C / SPI Protocols'],
  },
  {
    title: 'Database & Tools',
    icon: 'Database',
    description: 'Managing structures, versioning, and modeling tools.',
    skills: ['MongoDB', 'SQL / PostgreSQL', 'Git & GitHub', 'Figma (UI/UX)', 'Blender (3D Modeling)', 'CAD Sketching'],
  },
]

export const projects = [
  {
    id: 'aerolib-system',
    title: 'AeroLib System',
    tagline: 'High-concurrency library inventory and reservation engine',
    image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80',
    problem: 'Manual tracking of book borrow timelines led to inventory mismatching, late returns, and slow search operations.',
    solution: 'Designed and built a full-stack library management system featuring a responsive React frontend and a robust Spring Boot backend with MongoDB to store data dynamically.',
    features: [
      'Secure JWT authentication with role-based dashboard access',
      'Real-time book availability checks and concurrent reservations',
      'Automated email notifications for upcoming return deadlines',
      'Advanced search indexing by title, author, and genre tags'
    ],
    challenges: 'Preventing race conditions when multiple users tried to reserve the same physical book copy simultaneously, and designing a lightweight caching strategy.',
    learnings: 'Refined my knowledge of multi-tier REST API development, database indexes, and state synchronization between parent-child components in React.',
    technologies: ['React.js', 'Spring Boot', 'MongoDB', 'Tailwind CSS', 'Java'],
    liveUrl: 'https://github.com/Divine-ui-009',
    githubUrl: 'https://github.com/Divine-ui-009',
  },
  {
    id: 'edupulse-sms',
    title: 'EduPulse SMS',
    tagline: 'Role-based student administration and attendance portal',
    image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1200&q=80',
    problem: 'Excel spreadsheets and physical registers made grading and attendance reporting highly error-prone and time-consuming.',
    solution: 'Developed a school management system in Laravel using MVC patterns to separate student registration, attendance tracking, and grading.',
    features: [
      'Multi-portal support (Administrator, Teacher, Student, Parent dashboards)',
      'Digital attendance registry with instant parent-facing absent indicators',
      'Flexible grade book module supporting weighted academic averages',
      'Dynamic PDF transcript exporter and automated report generator'
    ],
    challenges: 'Structuring a robust permission-based Access Control List (ACL) to restrict grades modification only to authorized teachers.',
    learnings: 'Mastered Laravel Eloquent relationships, schema migrations, template inheritance, and secure sessions management.',
    technologies: ['Laravel', 'PHP', 'Tailwind CSS', 'SQL', 'Bootstrap'],
    liveUrl: 'https://github.com/Divine-ui-009',
    githubUrl: 'https://github.com/Divine-ui-009',
  },
  {
    id: 'smartgrid-embedded',
    title: 'SmartGrid Embedded Monitor',
    tagline: 'Microcontroller power-grid monitor with active safety relays',
    image: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=80',
    problem: 'Appliances are highly vulnerable to sudden voltage fluctuations and surges, which can cause permanent circuit damage.',
    solution: 'Engineered an Arduino-based monitoring device programmed in C++ that measures voltage spikes and disconnects loads dynamically via safety relays.',
    features: [
      'Active hardware sensors measuring current draw and voltage levels',
      'I2C LCD output panel printing operational status and alert warnings',
      'Dynamic relay isolation switching within milliseconds of surge trigger',
      'Non-volatile EEPROM memory logging the last 10 electrical events'
    ],
    challenges: 'Optimizing the loop runtime and utilizing interrupts to handle immediate analog voltage drops without blocking standard sensor prints.',
    learnings: 'Gained hands-on experience in low-level memory allocation, hardware breadboarding, circuit isolation, and working with microcontrollers.',
    technologies: ['C / C++', 'Arduino', 'Sensors', 'Relay Circuits', 'Hardware Prototyping'],
    liveUrl: 'https://github.com/Divine-ui-009',
    githubUrl: 'https://github.com/Divine-ui-009',
  },
  {
    id: 'nexus-gui-suite',
    title: 'Nexus Administrative GUI',
    tagline: 'Cross-platform desktop administrative tool for resource coordination',
    image: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&w=1200&q=80',
    problem: 'Managing server configuration files and hardware stats manually across terminal nodes slowed administrative tasks.',
    solution: 'Designed and deployed a native Java desktop application using JavaFX to provide a unified portal for systems management.',
    features: [
      'Real-time system load graphs and memory tracking dashboards',
      'Interactive configuration editor with automated backups on save',
      'Secure SSH/FTP communication library for remote command execution',
      'Clean interface layouts adapting beautifully to varying resolutions'
    ],
    challenges: 'Structuring background worker threads to keep the JavaFX UI responsive while performing heavy disk reads/writes and remote calls.',
    learnings: 'Strengthened concurrent programming skills in Java, event-driven architecture, and packaging native desktop clients.',
    technologies: ['Java', 'JavaFX', 'CSS', 'Systems API', 'Git'],
    liveUrl: 'https://github.com/Divine-ui-009',
    githubUrl: 'https://github.com/Divine-ui-009',
  },
]
