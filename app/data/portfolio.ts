export const profile = {
  name: 'Matina Safaei',
  role: 'Frontend-focused full-stack developer',
  email: 'matina.safaei@gmail.com',
  resume: '/matina-safaei-resume.pdf',
  linkedin: 'https://www.linkedin.com/in/matina-safaei/',
  github: 'https://github.com/mattina-dev',
}

export const experience = [
  {
    company: 'Saba Holding',
    role: 'Team Lead & Full-Stack Developer',
    dates: 'Jun 2026 – Present',
    description: 'Lead the team and stay hands-on with day-to-day delivery. On the FioTrix client project, I work directly with a dental clinic to build a React dashboard for scheduling, patient records, and daily operations. I also contribute to the Python backend at a junior level.',
  },
  {
    company: 'Independent Freelance',
    role: 'Frontend Developer',
    dates: 'Sep 2025 – Present',
    description: 'Deliver frontend projects for international clients, from defining the scope to handing over the finished work.',
  },
  {
    company: 'Eivan Online',
    role: 'Frontend Developer',
    dates: 'Apr 2025 – Sep 2025',
    description: 'Delivered a customer-facing e-commerce app, an admin dashboard, and a finance module in Vue and TypeScript. Built a shared component library for consistent mobile and desktop interfaces.',
  },
  {
    company: 'Majara.io & TritApp',
    role: 'Frontend Developer',
    dates: 'Aug 2024 – Apr 2025',
    description: 'Refactored a core module in Majara’s admin panel and built interfaces for TritApp, including live WebRTC classrooms for medical students.',
  },
  {
    company: 'Gama Train',
    role: 'Frontend Developer',
    dates: 'Apr 2024 – Aug 2024',
    description: 'Built a responsive Vue and TypeScript education dashboard with Pinia and REST APIs, collaborating remotely with an Amsterdam-based team.',
  },
  {
    company: 'Cyclical Waves',
    role: 'Frontend Developer',
    dates: 'Jan 2023 – Jun 2024',
    description: 'Built trading rooms, analytics tools, and live charts in Vue and TypeScript. Integrated cryptocurrency market feeds over WebSockets and REST.',
  },
]

export const skills = [
  { title: 'Frontend', items: ['React', 'Vue.js', 'Nuxt', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS'] },
  { title: 'Backend & APIs', items: ['Python (junior)', 'REST APIs', 'WebSockets', 'WebRTC', 'GraphQL basics'] },
  { title: 'State & UI', items: ['Pinia', 'Vuex', 'Vuetify', 'Bootstrap', 'Tailwind CSS'] },
  { title: 'Tools', items: ['Git', 'Figma', 'Jira', 'Notion', 'Slack', 'Shopify', 'Google Analytics'] },
]

export const projects = [
  {
    title: 'Real-time trading dashboard',
    category: 'Fintech · Interactive demo',
    description: 'Explore a simulated market feed and compare two rendering modes as live prices stream in.',
    tags: ['Vue', 'TypeScript', 'Canvas'],
    image: '/projects/trading-demo.webp',
    alt: 'Trading demo with a live price chart and market data',
    to: '/demo/trading',
  },
  {
    title: 'Cyclical Waves',
    category: 'Fintech · Trading platform',
    description: 'Live crypto charts, trading rooms, and analytics powered by streaming market data.',
    tags: ['Vue', 'TypeScript', 'WebSockets'],
    image: '/projects/cyc.webp',
    alt: 'Cyclical Waves platform showing its market tools and quick-access navigation',
  },
  {
    title: 'TritApp',
    category: 'Healthcare education · Web app',
    description: 'A networking platform for medical students, with live video classrooms for sessions with professors.',
    tags: ['Vue', 'Vuex', 'WebRTC'],
    image: '/projects/tritapp.webp',
    alt: 'TritApp community feed and navigation',
  },
  {
    title: 'Gama Train',
    category: 'Edtech · Dashboard',
    description: 'Responsive dashboard development and API integration for a learning platform.',
    tags: ['Vue', 'TypeScript', 'Pinia'],
    image: '/projects/gama.webp',
    alt: 'Gama Train learning platform with subject filters and resource counts',
  },
  {
    title: 'Majara.io',
    category: 'Travel · Admin interface',
    description: 'Refactored a core admin module and worked with designers to make its workflows easier to navigate.',
    tags: ['Vue', 'Admin UI', 'Refactoring'],
    image: '/projects/majara.webp',
    alt: 'Majara.io public site with an illustrated travel banner',
    href: 'https://www.majara.io/',
  },
]
