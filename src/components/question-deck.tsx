import { useState } from 'react'
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { questions } from '@/content'
import { cn } from '@/lib/utils'

const fade = 'animate-in fade-in duration-500 motion-reduce:animate-none'

// Shows one question at a time. "My take" swaps it for the answer.
export function QuestionDeck() {
  const [index, setIndex] = useState(0)
  const [answering, setAnswering] = useState(false)

  const step = (by: number) => {
    setIndex((index + by + questions.length) % questions.length)
    setAnswering(false)
  }

  return (
    <>
      {/* Every face shares one grid cell, so the tile keeps its height. */}
      <div className="grid" aria-live="polite">
        {questions.map((item, i) => (
          <div key={item.question} className="contents">
            <p
              className={cn(
                'font-heading text-2xl font-semibold [grid-area:1/1]',
                i === index && !answering ? fade : 'invisible',
              )}
            >
              {item.question}
            </p>
            <dl
              className={cn(
                'space-y-3 [grid-area:1/1]',
                i === index && answering ? fade : 'invisible',
              )}
            >
              <div className="text-muted-foreground italic">{item.question}</div>
              <div>
                <dt className="font-semibold">Why I’m asking</dt>
                <dd className="text-muted-foreground">{item.why}</dd>
              </div>
              <div>
                <dt className="font-semibold">So far</dt>
                <dd className="text-muted-foreground">{item.tried}</dd>
              </div>
            </dl>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between gap-2 pt-2">
        <Button variant="outline" onClick={() => setAnswering(!answering)}>
          {answering ? 'Back to question' : 'My take'}
        </Button>
        {questions.length > 1 && (
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground tabular-nums">
              {index + 1} / {questions.length}
            </span>
            <Button
              variant="outline"
              size="icon-sm"
              aria-label="Previous question"
              onClick={() => step(-1)}
            >
              <ChevronLeftIcon />
            </Button>
            <Button
              variant="outline"
              size="icon-sm"
              aria-label="Next question"
              onClick={() => step(1)}
            >
              <ChevronRightIcon />
            </Button>
          </div>
        )}
      </div>
    </>
  )
}
