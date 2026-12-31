export const areas = [
  { id: 'quant', label: 'Quant' },
  { id: 'data', label: 'Data' },
  { id: 'eng', label: 'Engineering' },
  { id: 'it', label: 'DevOps' },
  { id: 'support', label: 'Support' },
  { id: 'other', label: 'Other interests' },
] as const

export type Area = (typeof areas)[number]['id']

export const profile = {
  name: 'Andre Lee',
  intro:
    'Quantitative engineer in investment management. Curious well beyond it.',
  // A link only appears once it has a URL, such as 'mailto:you@example.com'.
  links: [
    { label: 'Email', url: 'mailto:andrelee089@gmail.com' },
    { label: 'GitHub', url: 'https://github.com/joselclee' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/joselclee/' },
  ],
  // Put the PDF in public/ and set this to '/resume.pdf'.
  resumeUrl: '',
}

export const facts = [
  { label: 'Role', value: 'Quantitative Engineer' },
  { label: 'Industry', value: 'Finance' },
  { label: 'Based in', value: 'Los Angeles' },
]

// The last three fields show when a visitor opens a row.
export const experience: {
  title: string
  when: string
  areas: Area[]
  story: string
  learned: string
  offResume: string
}[] = [
  {
    title: 'Quantitative Engineer, TCW',
    when: '2025 – Present',
    areas: ['quant', 'data'],
    story: '[How you got there and what the job was really like.]',
    learned: '[Something this job taught you about how you work.]',
    offResume: '[A moment, side quest or detail your résumé leaves out.]',
  },
  {
    title: 'Student Supervisor, California State University - Northridge',
    when: '2023 – 2025',
    areas: ['it', 'support'],
    story: '[How you got there and what the job was really like.]',
    learned: '[Something this job taught you about how you work.]',
    offResume: '[A moment, side quest or detail your résumé leaves out.]',
  },
  {
    title: 'Software Engineer Intern, Entertainment Partners',
    when: '2024',
    areas: ['data', 'eng'],
    story: '[How you got there and what the job was really like.]',
    learned: '[Something this job taught you about how you work.]',
    offResume: '[A moment, side quest or detail your résumé leaves out.]',
  },
  {
    title: 'Computer Management & Maintenance Intern, LACMA',
    when: '2022 – 2023',
    areas: ['data', 'eng'],
    story: '[How you got there and what the job was really like.]',
    learned: '[Something this job taught you about how you work.]',
    offResume: '[A moment, side quest or detail your résumé leaves out.]',
  },
]

export const education: {
  school: string
  degree: string
  when: string
  areas: Area[]
} = {
  school: 'California State University, Northridge',
  degree: 'B.S. in Computer Science',
  when: '2025',
  areas: ['eng', 'data'],
}

// A subsection of Education. Everything after `areas` shows when it is opened.
export const rugby: {
  when: string
  areas: Area[]
  team: string
  position: string
  story: string
  learned: string
} = {
  when: '2024',
  areas: ['other'],
  team: 'CSUN Rugby',
  position: 'Treasurer & Player',
  story: 'I hadn\'t played rugby in 4 years but couldn\'t resist the opportunity to play again. I joined and immediately pitched for funding, presenting growth projections while playing in the 2024 season, which helped revive the team and win best new team at CSUN that year.',
  learned: 'You can be a superstar but the team\'s performance is always the driver. I learned to be a better teammate and leader, and that the best way to lead is by example.',
}

export const skills: { name: string; areas: Area[] }[] = [
  { name: 'Python', areas: ['quant', 'eng'] },
  { name: 'SQL', areas: ['data'] },
  { name: 'Statistics', areas: ['quant'] },
  { name: 'Go', areas: ['eng'] },
  { name: 'Risk analytics', areas: ['quant'] },
  { name: 'Security analytics', areas: ['quant'] },
  { name: 'Data pipelines', areas: ['data', 'eng'] },
  { name: 'React', areas: ['eng'] },
  { name: 'Cloud', areas: ['eng'] },
]

export const work: { title: string; summary: string; areas: Area[] } = {
  title: 'A personal project on investment analytics and risk management',
  summary:
    'I wanted an easier way to view my portfolio and analyze my risk exposure. I built a web application that pulls in my portfolio data and provides analytics and visualizations to help me make better investment decisions.',
  areas: ['quant', 'data'],
}

// Open questions. `why` and `tried` show when a visitor opens one.
export const questions: {
  question: string
  areas: Area[]
  why: string
  tried: string
}[] = [
  {
    question: 'How far can I trust AI with a financial analysis?',
    areas: ['other'],
    why: '[Why this question has your attention.]',
    tried: '[What you have tried or read, and what you think so far.]',
  },
  {
    question: 'Can a houseplant tell me it’s thirsty?',
    areas: ['other'],
    why: '[Why this question has your attention.]',
    tried: '[What you have tried or read, and what you think so far.]',
  },
]
