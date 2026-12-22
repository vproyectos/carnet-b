import { ArrowRight, Check, Play, RotateCcw, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'

import { buildRoute, play, temas, type Question } from '../content'
import { cx } from '../lib/cx'
import { recordRun } from '../lib/scores'
import { Visual } from './Art'
import { Button, ButtonLink } from './Button'
import { Chip, Frame, Tag } from './UI'

type Phase = 'ready' | 'playing' | 'over'
export type TemaChoice = number | 'all'
type Result = { score: number; total: number; isBest: boolean; tema: TemaChoice; review: number[] }

const LETTERS = ['A', 'B', 'C', 'D']

function overText(r: Result) {
  if (r.score === r.total) return play.overPerfect
  if (r.score >= r.total * 0.8) return play.overGood(r.score, r.total)
  if (r.score >= r.total * 0.5) return play.overMid(r.score, r.total)
  return play.overLow(r.score, r.total)
}

/** La Ruta B: 10 preguntas con dibujo, opciones grandes y explicación corta. */
export function QuizStage({ initialTema = 'all' }: { initialTema?: TemaChoice }) {
  const [tema, setTema] = useState<TemaChoice>(initialTema)
  const [phase, setPhase] = useState<Phase>('ready')
  const [route, setRoute] = useState<Question[]>([])
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [result, setResult] = useState<Result | null>(null)
  const nextRef = useRef<HTMLButtonElement>(null)
  const answersRef = useRef<Array<{ tema: number; ok: boolean }>>([])

  const total = route.length
  const q = phase === 'playing' ? route[index] : undefined

  const start = useCallback((choice: TemaChoice) => {
    answersRef.current = []
    setTema(choice)
    setRoute(buildRoute(choice))
    setIndex(0)
    setSelected(null)
    setScore(0)
    setResult(null)
    setPhase('playing')
  }, [])

  const select = useCallback(
    (i: number) => {
      if (selected !== null || !q) return
      const ok = i === q.answer
      answersRef.current = [...answersRef.current, { tema: q.tema, ok }]
      if (ok) setScore((s) => s + 1)
      setSelected(i)
    },
    [selected, q],
  )

  const next = () => {
    if (!q) return
    if (index + 1 < total) {
      setIndex(index + 1)
      setSelected(null)
      return
    }
    const answers = answersRef.current
    const finalScore = answers.filter((a) => a.ok).length
    const saved = recordRun({ score: finalScore, total, tema, answers })
    const review = [...new Set(answers.filter((a) => !a.ok).map((a) => a.tema))]
    setScore(finalScore)
    setResult({ score: finalScore, total, isBest: saved.isBest, tema, review })
    setPhase('over')
  }

  // Al responder, el foco pasa a "Siguiente" para poder pulsar Enter.
  useEffect(() => {
    if (phase === 'playing' && selected !== null) nextRef.current?.focus({ preventScroll: true })
  }, [phase, selected, index])

  // Teclas 1, 2 y 3 para responder.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (phase !== 'playing' || !q || selected !== null) return
      const n = Number(e.key)
      if (Number.isInteger(n) && n >= 1 && n <= q.options.length) {
        e.preventDefault()
        select(n - 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [phase, q, selected, select])

  const progress = phase === 'over' ? 100 : total ? ((index + (selected !== null ? 1 : 0)) / total) * 100 : 0

  return (
    <div className="flex flex-col gap-3">
      {/* Marcador y carretera de progreso */}
      <div className="rounded-[var(--radius-md)] border-[2.5px] border-ink bg-card px-4 py-3 shadow-[var(--shadow-offset-sm)]">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-5">
            <div>
              <span className="block text-[0.75rem] font-extrabold text-graphite">Aciertos</span>
              <span className="font-display text-[1.875rem] leading-none font-black tabular-nums" data-testid="score">
                {score}
                <span className="text-[1.25rem] text-graphite">/{total || 10}</span>
              </span>
            </div>
            <div>
              <span className="block text-[0.75rem] font-extrabold text-graphite">{tema === 'all' ? play.allTemas : play.temaTag(tema)}</span>
              <span className="font-display text-[1.25rem] leading-none font-black">
                {phase === 'playing' ? play.progressLabel(index + 1, total) : phase === 'over' ? '¡Meta!' : '—'}
              </span>
            </div>
          </div>
          <span className="round hidden h-10 items-center rounded-full border-2 border-ink bg-butter px-3 text-[0.8125rem] font-extrabold sm:inline-flex">{play.progressLabel(Math.min(index + 1, total || 10), total || 10)}</span>
        </div>
        <div className="relative mt-1 h-11" aria-hidden="true">
          <div className="absolute inset-x-6 top-1/2 h-3.5 -translate-y-1/2 overflow-hidden rounded-full border-2 border-ink bg-paper-2">
            <div className="h-full bg-butter transition-[width] duration-500 ease-[var(--ease-out-soft)]" style={{ width: `${progress}%` }} />
          </div>
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 transition-[left] duration-500 ease-[var(--ease-out-soft)]" style={{ left: `calc(24px + (100% - 48px) * ${progress / 100})` }}>
            <Visual name="car" size={44} />
          </div>
        </div>
      </div>

      <Frame className="rounded-[var(--radius-lg)] border-[3.5px]">
        {phase === 'ready' && (
          <div className="flex flex-col items-center px-4 py-9 text-center sm:px-8">
            <div className="flex items-end gap-4" aria-hidden="true">
              <Visual name="yield" size={62} className="-rotate-6" boil />
              <Visual name="steering" size={94} boil />
              <Visual name="stop" size={58} className="rotate-6" boil />
            </div>
            <h2 className="mt-4 font-display text-[2.5rem] leading-none font-black sm:text-[3rem]">{play.readyTitle}</h2>
            <p className="mt-2 font-semibold text-graphite">{play.readyBody}</p>
            <div className="mt-5 flex max-w-2xl flex-wrap justify-center gap-2" role="group" aria-label={play.chooseTema}>
              <Chip active={tema === 'all'} onClick={() => setTema('all')}>
                {play.allTemas}
              </Chip>
              {temas.map((t) => (
                <Chip key={t.n} active={tema === t.n} onClick={() => setTema(t.n)}>
                  <span className="tabular-nums opacity-55">{t.n}</span> {t.title}
                </Chip>
              ))}
            </div>
            <Button size="lg" className="mt-7" onClick={() => start(tema)} icon={<Play className="size-4" strokeWidth={3} />}>
              {tema === 'all' ? play.start : play.startTema(temas.find((t) => t.n === tema)?.title ?? '')}
            </Button>
            <p className="mt-4 text-[0.8125rem] font-bold text-graphite">{play.controlsKeys}</p>
          </div>
        )}

        {phase === 'playing' && q && (
          <div className="flex flex-col px-4 py-6 sm:px-7 sm:py-8">
            <div className="relative flex flex-col items-center rounded-[var(--radius-md)] border-2 border-ink/15 bg-white/70 px-4 pt-11 pb-4">
              <div className="absolute top-3 left-3">
                <Tag>{play.temaTag(q.tema)}</Tag>
              </div>
              <div className="absolute top-3 right-3">
                <Tag tone="butter">{`${index + 1}/${total}`}</Tag>
              </div>
              <Visual key={q.id} name={q.visual} value={q.value} size={150} boil className="animate-pop sm:h-[176px] sm:w-[176px]" />
            </div>
            <h2 className="mt-6 text-center font-display text-[1.9rem] leading-[0.98] font-black text-balance sm:text-[2.5rem]">{q.prompt}</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-3" role="group" aria-label="Respuestas">
              {q.options.map((opt, i) => {
                const isAnswer = i === q.answer
                const isPicked = selected === i
                const revealed = selected !== null
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={revealed}
                    onClick={() => select(i)}
                    className={cx(
                      'round flex min-h-[62px] items-center gap-3 rounded-[20px] border-[2.5px] border-ink px-4 py-3 text-left text-[1rem] leading-tight font-extrabold transition-[transform,box-shadow,background-color] duration-150',
                      !revealed && 'bg-card shadow-[var(--shadow-offset-sm)] hover:-translate-y-0.5 active:translate-y-[2px] active:shadow-none',
                      revealed && isAnswer && 'bg-ok text-white shadow-[var(--shadow-offset-sm)]',
                      revealed && isPicked && !isAnswer && 'bg-alert text-white shadow-[var(--shadow-offset-sm)]',
                      revealed && !isAnswer && !isPicked && 'bg-card opacity-45',
                    )}
                  >
                    <span className={cx('round grid size-7 shrink-0 place-items-center rounded-full border-2 border-ink text-[0.8125rem] font-black', revealed && (isAnswer || isPicked) ? 'bg-white text-ink' : 'bg-paper text-ink')}>
                      {revealed && isAnswer ? <Check className="size-4" strokeWidth={3.5} /> : revealed && isPicked ? <X className="size-4" strokeWidth={3.5} /> : LETTERS[i]}
                    </span>
                    <span>{opt}</span>
                  </button>
                )
              })}
            </div>
            {selected !== null && (
              <div role="status" className={cx('mt-4 flex flex-col gap-3 rounded-[var(--radius-md)] border-[2.5px] border-ink p-4 sm:flex-row sm:items-center', selected === q.answer ? 'bg-pale-ok' : 'bg-pale-alert')}>
                <div className="flex items-start gap-3">
                  <span className={cx('round grid size-9 shrink-0 place-items-center rounded-full border-2 border-ink text-white', selected === q.answer ? 'bg-ok' : 'bg-alert')}>
                    {selected === q.answer ? <Check className="size-5" strokeWidth={3.5} /> : <X className="size-5" strokeWidth={3.5} />}
                  </span>
                  <div>
                    <p className="font-display text-[1.625rem] leading-none font-black">{selected === q.answer ? play.correct : play.wrong}</p>
                    <p className="mt-1 leading-snug font-bold text-ink-2">{q.why}</p>
                  </div>
                </div>
                <Button ref={nextRef} className="shrink-0 sm:ml-auto" onClick={next} icon={<ArrowRight className="size-4" strokeWidth={3} />}>
                  {index + 1 === total ? play.finish : play.next}
                </Button>
              </div>
            )}
          </div>
        )}

        {phase === 'over' && result && (
          <div className="flex flex-col items-center px-4 py-9 text-center sm:px-8">
            <Visual name={result.score === result.total ? 'key' : 'steering'} size={100} boil />
            <h2 className="mt-3 font-display text-[2.5rem] leading-none font-black sm:text-[3rem]">{play.overTitle}</h2>
            <p className="mt-2 font-display text-[5rem] leading-none font-black tabular-nums">
              {result.score}
              <span className="text-[2.5rem] text-graphite">/{result.total}</span>
            </p>
            <p className="mt-1 text-[1.0625rem] font-bold text-ink-2">{overText(result)}</p>
            {result.isBest && (
              <p className="mt-3">
                <Tag tone="butter">{play.newBest}</Tag>
              </p>
            )}
            <div className="mt-5 w-full max-w-xl">
              <p className="text-[0.8125rem] font-extrabold text-graphite">{play.reviewTitle}</p>
              {result.review.length ? (
                <div className="mt-2 flex flex-wrap justify-center gap-2">
                  {result.review.map((n) => (
                    <Link key={n} to={`/temas?tema=${n}`} className="round inline-flex min-h-9 items-center rounded-full border-2 border-ink bg-card px-3.5 py-1 text-[0.8125rem] font-extrabold hover:bg-paper-2">
                      {`Tema ${n} · ${temas.find((t) => t.n === n)?.title ?? ''}`}
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="mt-1.5 font-bold text-ink-2">{play.reviewEmpty}</p>
              )}
            </div>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Button onClick={() => start(result.tema)} icon={<RotateCcw className="size-4" strokeWidth={3} />}>
                {play.again}
              </Button>
              <Button variant="paper" onClick={() => setPhase('ready')}>
                {play.chooseTema}
              </Button>
              <ButtonLink to="/temas" variant="paper">
                Ver los temas
              </ButtonLink>
            </div>
          </div>
        )}
      </Frame>
    </div>
  )
}
