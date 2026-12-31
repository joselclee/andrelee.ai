// All the text on the page. Anything in [brackets] is a placeholder to replace.

export const areas = [
  { id: 'quant', label: 'Quant' },
  { id: 'data', label: 'Data' },
  { id: 'eng', label: 'Engineering' },
  { id: 'other', label: 'Other interests' },
] as const

export type Area = (typeof areas)[number]['id']

export const profile = {
  name: 'Andre Lee',
  intro:
    'Quantitative developer in investment management. Curious well beyond it.',
  // A link only appears once it has a URL, such as 'mailto:you@example.com'.
  links: [
    { label: 'Email', url: '' },
    { label: 'GitHub', url: '' },
    { label: 'LinkedIn', url: '' },
  ],
  // Put the PDF in public/ and set this to '/resume.pdf'.
  resumeUrl: '',
}

export const facts = [
  { label: 'Role', value: 'Quant developer' },
  { label: 'Industry', value: 'Investments' },
  { label: 'Based in', value: '[City]' },
]

export const experience: { title: string; when: string; areas: Area[] }[] = [
  {
    title: 'Quantitative Developer, [Firm]',
    when: '[Year]–now',
    areas: ['quant', 'data'],
  },
  {
    title: '[Previous role, Company]',
    when: '[Years]',
    areas: ['data', 'eng'],
  },
  { title: '[Degree, School]', when: '[Year]', areas: ['other'] },
]

export const skills: { name: string; areas: Area[] }[] = [
  { name: 'Python', areas: ['quant', 'eng'] },
  { name: 'SQL', areas: ['data'] },
  { name: 'Statistics', areas: ['quant'] },
  { name: 'Portfolio analytics', areas: ['quant'] },
  { name: 'Data pipelines', areas: ['data', 'eng'] },
  { name: 'React', areas: ['eng'] },
  { name: 'Cloud', areas: ['eng'] },
  { name: '[Another interest]', areas: ['other'] },
]

export const work: { title: string; summary: string; areas: Area[] } = {
  title: '[A personal project on public data]',
  summary:
    '[One or two lines on the problem and what you built, in your own time.]',
  areas: ['quant', 'data'],
}

export const exploring: { topics: string[]; areas: Area[] } = {
  topics: ['[A topic]', '[Another topic]', '[One more]'],
  areas: ['other'],
}
