import { Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useSearchParams } from 'react-router'

import { Button } from '../components/Button'
import { Modal } from '../components/Overlay'
import { QuizStage, type TemaChoice } from '../components/QuizStage'
import { Card, Container, Kbd, PageHeader } from '../components/UI'
import { play, temas } from '../content'
import { cx } from '../lib/cx'
import { timeAgo } from '../lib/format'
import { clearScores, topicStat, useSave } from '../lib/scores'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Play() {
  useDocumentTitle(play.title)
  const save = useSave()
  const [params] = useSearchParams()
  const temaParam = temas.find((t) => t.n === Number(params.get('tema')))?.n
  const initialTema: TemaChoice = temaParam ?? 'all'
  const [confirm, setConfirm] = useState(false)

  return (
    <Container>
      <PageHeader title={play.title} intro={play.intro} className="md:mb-8" />
      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <QuizStage key={String(initialTema)} initialTema={initialTema} />
        <aside className="flex flex-col gap-5">
          <Card className="p-5">
            <h2 className="text-[0.8125rem] font-extrabold text-graphite">{play.best}</h2>
            <p className="mt-1 font-display text-[3.25rem] leading-none font-black tabular-nums">
              {save.best > 0 ? play.bestOf(save.best) : <span className="text-[2rem] text-graphite">{play.bestNone}</span>}
            </p>
            <p className="mt-2 text-[0.8125rem] leading-snug text-graphite">La mejor marca se guarda al jugar con todos los temas.</p>
          </Card>

          <Card className="p-5">
            <h2 className="font-display text-[1.5rem] leading-none font-black">{play.controlsTitle}</h2>
            <p className="mt-3 flex flex-wrap items-center gap-1.5 text-[0.9375rem] font-bold text-ink-2">
              <Kbd>1</Kbd>
              <Kbd>2</Kbd>
              <Kbd>3</Kbd> responder
            </p>
            <p className="mt-2 flex flex-wrap items-center gap-1.5 text-[0.9375rem] font-bold text-ink-2">
              <Kbd>Enter</Kbd> siguiente
            </p>
            <p className="mt-3 text-[0.8125rem] leading-snug text-graphite">{play.controlsKeys}</p>
          </Card>

          <Card className="p-5">
            <h2 className="font-display text-[1.5rem] leading-none font-black">{play.topicProgress}</h2>
            <ul className="mt-3 flex flex-col gap-2.5">
              {temas.map((t) => {
                const stat = topicStat(save, t.n)
                return (
                  <li key={t.n} className="flex items-center gap-2.5 text-[0.8125rem]">
                    <span className="w-5 shrink-0 text-right font-display text-[1.125rem] leading-none font-black tabular-nums">{t.n}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-bold">{t.title}</span>
                      <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-paper-2">
                        <span
                          className={cx('block h-full rounded-full', stat && stat.pct >= 70 ? 'bg-ok' : 'bg-sign-red')}
                          style={{ width: `${stat ? stat.pct : 0}%` }}
                        />
                      </span>
                    </span>
                    <span className="w-10 shrink-0 text-right text-[0.75rem] font-extrabold text-graphite tabular-nums">{stat ? `${stat.ok}/${stat.total}` : '—'}</span>
                  </li>
                )
              })}
            </ul>
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-[1.5rem] leading-none font-black">{play.history}</h2>
              <Button variant="ghost" size="sm" className="-mr-2" disabled={!save.runs.length} onClick={() => setConfirm(true)} icon={<Trash2 className="size-4" strokeWidth={2.5} />}>
                {play.clear}
              </Button>
            </div>
            {save.runs.length ? (
              <ol className="mt-3 flex flex-col divide-y-2 divide-ink/10" data-testid="runs">
                {save.runs.slice(0, 6).map((r) => (
                  <li key={r.at} className="flex items-center justify-between gap-2 py-2 text-[0.9375rem]">
                    <span className="min-w-0">
                      <span className="font-display text-[1.375rem] font-black tabular-nums">
                        {r.score}/{r.total}
                      </span>
                      <span className="ml-2 text-[0.8125rem] text-graphite">{play.historyTema(r.tema)}</span>
                    </span>
                    <span className="shrink-0 text-[0.8125rem] text-graphite">{timeAgo(r.at)}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-3 text-[0.9375rem] text-graphite">{play.historyEmpty}</p>
            )}
          </Card>
        </aside>
      </div>

      <Modal open={confirm} onClose={() => setConfirm(false)} title={play.clearTitle} description={play.clearBody}>
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <Button variant="paper" onClick={() => setConfirm(false)} data-autofocus>
            {play.keep}
          </Button>
          <Button
            variant="danger"
            onClick={() => {
              clearScores()
              setConfirm(false)
            }}
          >
            {play.clear}
          </Button>
        </div>
      </Modal>
    </Container>
  )
}
