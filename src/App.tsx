import { useState, type ReactNode } from 'react'
import { QuestionDeck } from '@/components/question-deck'
import { ThemeToggle } from '@/components/theme-toggle'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { Button, buttonVariants } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  areas,
  education,
  experience,
  facts,
  profile,
  questions,
  rugby,
  skills,
  work,
  type Area,
} from '@/content'
import { cn } from '@/lib/utils'

type Filter = Area | 'all'

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'Everything' },
  ...areas,
]

function Tile({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return (
    <Card
      className={cn(
        'transition-[opacity,box-shadow] hover:ring-primary motion-reduce:transition-none',
        className,
      )}
    >
      <CardContent>{children}</CardContent>
    </Card>
  )
}

function Label({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-sans text-[13px] font-semibold text-muted-foreground">
      {children}
    </h2>
  )
}

// A row that opens to show more. font-sans undoes the serif on its h3 wrapper.
function DetailRow({
  title,
  when,
  className,
  children,
}: {
  title: string
  when: string
  className?: string
  children: ReactNode
}) {
  return (
    <AccordionItem value={title} className={className}>
      <AccordionTrigger className="items-center gap-3 py-2 font-sans font-normal hover:text-primary hover:no-underline">
        <span className="flex-1">{title}</span>
        <span className="shrink-0 text-muted-foreground tabular-nums">
          {when}
        </span>
      </AccordionTrigger>
      <AccordionContent>
        <div className="space-y-3 border-l-2 border-primary pl-4">
          {children}
        </div>
      </AccordionContent>
    </AccordionItem>
  )
}

function Detail({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div>
      <dt className="font-semibold">{term}</dt>
      <dd className="text-muted-foreground">{children}</dd>
    </div>
  )
}

function App() {
  const [filter, setFilter] = useState<Filter>('all')

  // Items outside the chosen area fade back instead of disappearing.
  const dim = (itemAreas: Area[]) =>
    cn(
      'transition-opacity motion-reduce:transition-none',
      filter !== 'all' && !itemAreas.includes(filter) && 'opacity-25',
    )

  return (
    <main className="mx-auto max-w-5xl p-4 sm:py-10">
      <div className="mb-4 flex justify-end">
        <ThemeToggle />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        <Tile className="bg-hero text-hero-foreground md:col-span-8">
          <h1 className="text-5xl font-semibold">{profile.name}</h1>
          <p className="text-base text-hero-muted-foreground">
            {profile.intro}
          </p>
          <ul className="flex gap-4">
            {profile.links.map(({ label, url }) => (
              <li key={label}>
                {url ? (
                  <a
                    className="underline underline-offset-4"
                    href={url}
                    // A mail link opens the mail app; a new tab would stay blank.
                    {...(url.startsWith('http') && {
                      target: '_blank',
                      rel: 'noopener noreferrer',
                    })}
                  >
                    {label}
                  </a>
                ) : (
                  <span className="text-hero-muted-foreground">{label}</span>
                )}
              </li>
            ))}
          </ul>
          <div
            className="flex flex-wrap gap-2 pt-2"
            role="group"
            aria-label="Highlight an area"
          >
            {filters.map(({ id, label }) => (
              <Button
                key={id}
                variant="outline"
                aria-pressed={filter === id}
                onClick={() => setFilter(id)}
                className="border-hero-foreground/30 bg-transparent text-hero-foreground hover:bg-hero-foreground/10 hover:text-hero-foreground aria-pressed:bg-hero-foreground aria-pressed:text-hero dark:border-hero-foreground/30 dark:bg-transparent dark:hover:bg-hero-foreground/10 dark:aria-pressed:bg-hero-foreground"
              >
                {label}
              </Button>
            ))}
          </div>
        </Tile>

        <Tile className="md:col-span-4">
          <Label>At a glance</Label>
          <dl className="divide-y border-y">
            {facts.map(({ label, value }) => (
              <div key={label} className="flex justify-between gap-3 py-2">
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          {profile.resumeUrl ? (
            <a
              className={cn(buttonVariants(), 'self-start')}
              href={profile.resumeUrl}
              download
            >
              Download résumé
            </a>
          ) : (
            <Button variant="outline" className="self-start" disabled>
              Résumé coming soon
            </Button>
          )}
        </Tile>

        <Tile className="md:col-span-7">
          <Label>Experience</Label>
          <Accordion className="border-y">
            {experience.map((job) => (
              <DetailRow
                key={job.title}
                title={job.title}
                when={job.when}
                className={dim(job.areas)}
              >
                <p>{job.story}</p>
                <dl className="space-y-3">
                  <Detail term="What I took from it">{job.learned}</Detail>
                  <Detail term="Off the résumé">{job.offResume}</Detail>
                </dl>
              </DetailRow>
            ))}
          </Accordion>
        </Tile>

        <Tile className="md:col-span-5">
          <Label>Skills</Label>
          <ul className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <li key={skill.name} className={dim(skill.areas)}>
                <Badge variant="secondary" className="h-7 px-3 text-[13px]">
                  {skill.name}
                </Badge>
              </li>
            ))}
          </ul>
        </Tile>

        <Tile className="md:col-span-12">
          <Label>Education</Label>
          <div
            className={cn(
              'flex flex-wrap justify-between gap-x-3',
              dim(education.areas),
            )}
          >
            <div>
              <h3 className="text-2xl font-semibold">{education.school}</h3>
              <p>{education.degree}</p>
            </div>
            <span className="text-muted-foreground tabular-nums">
              {education.when}
            </span>
          </div>
          <Accordion className="border-y">
            <DetailRow
              title="Rugby"
              when={rugby.when}
              className={dim(rugby.areas)}
            >
              <p>{rugby.story}</p>
              <dl className="space-y-3">
                <Detail term="Team">{rugby.team}</Detail>
                <Detail term="Position">{rugby.position}</Detail>
                <Detail term="What I took from it">{rugby.learned}</Detail>
              </dl>
            </DetailRow>
          </Accordion>
        </Tile>

        <Tile className={cn('md:col-span-8', dim(work.areas))}>
          <Label>Recent Work</Label>
          {/* Decorative only: it does not show real data. */}
          <svg
            className="h-28 w-full rounded-lg bg-secondary"
            viewBox="0 0 300 80"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className="fill-none stroke-primary stroke-2"
              vectorEffect="non-scaling-stroke"
              d="M0 62 25 55 50 60 75 44 100 50 125 36 150 41 175 28 200 34 225 22 250 26 275 14 300 18"
            />
          </svg>
          <h3 className="text-2xl font-semibold">{work.title}</h3>
          <p className="text-muted-foreground">{work.summary}</p>
        </Tile>

        <Tile className={cn('md:col-span-4', dim(questions.flatMap((item) => item.areas)))}>
          <Label>Open questions</Label>
          <QuestionDeck />
        </Tile>
      </div>
    </main>
  )
}

export default App
