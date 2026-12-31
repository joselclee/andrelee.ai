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
  { name: 'Rugby', areas: ['other'] },
]

export const work: { title: string; summary: string; areas: Area[] } = {
  title: 'A personal project on investment analytics and risk management',
  summary:
    '[One or two lines on the problem and what you built, in your own time.]',
  areas: ['quant', 'data'],
}

export const exploring: { topics: string[]; areas: Area[] } = {
  topics: ['AI assisted financial analysis', '', 'Internet of things with houseplants'],
  areas: ['other'],
}
