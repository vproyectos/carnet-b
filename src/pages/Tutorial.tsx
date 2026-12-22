import { ArrowLeft, ArrowRight, Check, Play } from 'lucide-react'
import { useRef, useState } from 'react'

import { Bubble, Visual } from '../components/Art'
import { Button, ButtonLink } from '../components/Button'
import { Card, Container, Frame, PageHeader, SectionTitle, Tag } from '../components/UI'
import { tutorial } from '../content'
import { cx } from '../lib/cx'
import { useDocumentTitle } from '../lib/useDocumentTitle'

function Road({ carClass, carLeft }: { carClass?: string; carLeft?: string }) {
  return (
    <div className="relative h-14 w-full max-w-[340px]">
      <div className="absolute inset-x-0 top-1/2 h-4 -translate-y-1/2 rounded-full border-[3px] border-ink bg-paper-2" />
      <div className="absolute inset-x-4 top-1/2 h-[3px] -translate-y-1/2 rounded-full opacity-50 [background:repeating-linear-gradient(90deg,var(--color-ink)_0_14px,transparent_14px_28px)]" />
      <Visual name="car" size={60} className={cx('absolute top-1/2 -translate-y-[60%]', carLeft ?? 'left-1/2 -translate-x-1/2', carClass)} />
    </div>
  )
}

function Scene({ scene }: { scene: string }) {
  return (
    <div aria-hidden="true" className="relative flex h-full w-full flex-col items-center justify-center gap-5 p-5">
      {scene === 'route' && (
        <>
          <Visual name="steering" size={84} boil />
          <div className="flex flex-wrap justify-center gap-2">
            <span className="round inline-flex h-9 items-center rounded-full border-2 border-ink bg-ink px-4 text-[0.8125rem] font-extrabold text-white">Todos los temas</span>
            {['Velocidad', 'Señales', 'El coche'].map((t) => (
              <span key={t} className="round inline-flex h-9 items-center rounded-full border-2 border-ink bg-card px-4 text-[0.8125rem] font-extrabold">
                {t}
              </span>
            ))}
          </div>
          <Road carClass="animate-[tut-slide_3s_ease-in-out_infinite]" />
        </>
      )}

      {scene === 'visual' && (
        <div className="flex items-center justify-center gap-5 sm:gap-8">
          <Visual name="stop" size={126} className="-rotate-6 animate-float" boil />
          <div className="flex flex-col items-center gap-4">
            <Visual name="car" size={110} />
            <Bubble tail="center">¡Para siempre!</Bubble>
          </div>
        </div>
      )}

      {scene === 'answer' && (
        <>
          <div className="flex items-center gap-3">
            <Visual name="yield" size={62} boil />
            <span className="font-display text-[1.5rem] leading-none font-black sm:text-[1.875rem]">Ceda el paso = ?</span>
          </div>
          <div className="grid w-full max-w-[360px] gap-2">
            <span className="round flex min-h-12 items-center gap-3 rounded-[16px] border-[2.5px] border-ink bg-ok px-4 py-2 text-[0.9375rem] font-extrabold text-white">
              <span className="round grid size-6 shrink-0 place-items-center rounded-full bg-white text-ink">
                <Check className="size-4" strokeWidth={3.5} />
              </span>
              Triángulo invertido
            </span>
            {['Círculo rojo', 'Rombo amarillo'].map((label, i) => (
              <span key={label} className="round flex min-h-12 items-center gap-3 rounded-[16px] border-[2.5px] border-ink bg-card px-4 py-2 text-[0.9375rem] font-extrabold">
                <span className="round grid size-6 shrink-0 place-items-center rounded-full border-2 border-ink bg-paper text-[0.75rem] font-black">{'BC'[i]}</span>
                {label}
              </span>
            ))}
          </div>
        </>
      )}

      {scene === 'progress' && (
        <>
          <Visual name="key" size={84} boil />
          <Road carLeft="left-[74%] -translate-x-1/2" />
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="round inline-flex h-9 items-center rounded-full border-2 border-ink bg-butter px-4 text-[0.8125rem] font-extrabold">8/10 aciertos</span>
            <span className="round inline-flex h-9 items-center rounded-full border-2 border-ink bg-card px-4 text-[0.8125rem] font-extrabold">¡Nueva mejor ruta!</span>
          </div>
        </>
      )}
    </div>
  )
}

export function Tutorial() {
  useDocumentTitle(tutorial.title)
  const [i, setI] = useState(0)
  const steps = tutorial.steps
  const step = steps[i]
  const headRef = useRef<HTMLHeadingElement>(null)
  const go = (n: number) => {
    setI(n)
    requestAnimationFrame(() => headRef.current?.focus())
  }
  const last = i === steps.length - 1
  return (
    <Container>
      <PageHeader title={tutorial.title} intro={tutorial.intro} />
      <div className="grid items-stretch gap-6 lg:grid-cols-[1.25fr_1fr]">
        <Frame className="aspect-[4/3] rounded-[var(--radius-lg)] border-[3.5px] lg:aspect-auto lg:min-h-[420px]">
          <Scene key={step.scene} scene={step.scene} />
        </Frame>
        <Card className="flex flex-col p-6 md:p-8">
          <p className="text-[0.875rem] font-extrabold text-graphite" aria-live="polite">
            {tutorial.stepLabel(i + 1, steps.length)}
          </p>
          <h2 ref={headRef} tabIndex={-1} className="mt-2 font-display text-[2.75rem] leading-[0.95] font-black focus:outline-none">
            {step.title}
          </h2>
          <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-2">{step.body}</p>
          <p className="mt-4">
            <Tag tone="butter">{step.tip}</Tag>
          </p>
          <div className="mt-auto pt-8">
            <ol className="mb-5 flex gap-2" aria-label="Pasos">
              {steps.map((s, n) => (
                <li key={s.title}>
                  <button
                    type="button"
                    aria-label={`${tutorial.stepLabel(n + 1, steps.length)}: ${s.title}`}
                    aria-current={n === i ? 'step' : undefined}
                    onClick={() => go(n)}
                    className="round grid size-10 place-items-center rounded-full"
                  >
                    <span className={cx('round block size-3.5 rounded-full border-2 border-ink transition-colors', n === i ? 'bg-ink' : n < i ? 'bg-pencil' : 'bg-card')} />
                  </button>
                </li>
              ))}
            </ol>
            <div className="flex flex-wrap gap-3">
              <Button variant="paper" disabled={i === 0} onClick={() => go(i - 1)} icon={<ArrowLeft className="size-4" strokeWidth={3} />}>
                {tutorial.back}
              </Button>
              {last ? (
                <ButtonLink to="/play" icon={<Play className="size-4" strokeWidth={3} />}>
                  {tutorial.finish}
                </ButtonLink>
              ) : (
                <Button onClick={() => go(i + 1)}>
                  {tutorial.next}
                  <ArrowRight className="size-4" strokeWidth={3} />
                </Button>
              )}
            </div>
          </div>
        </Card>
      </div>

      <section className="mt-20">
        <SectionTitle>{tutorial.blocksTitle}</SectionTitle>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {tutorial.blocks.map((b) => (
            <li key={b.title}>
              <Card className="flex h-full items-start gap-4 p-5">
                <Visual name={b.visual} size={56} boil />
                <div>
                  <h3 className="font-display text-[1.75rem] leading-none font-black">{b.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-graphite">{b.body}</p>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </section>
    </Container>
  )
}
