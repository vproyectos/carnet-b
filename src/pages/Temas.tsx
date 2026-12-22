import { useState } from 'react'
import { useSearchParams } from 'react-router'

import { ApuntesMap } from '../components/ApuntesMap'
import { Visual } from '../components/Art'
import { Button, ButtonLink } from '../components/Button'
import { Modal } from '../components/Overlay'
import { Card, Chip, Container, EmptyState, PageHeader, Tag } from '../components/UI'
import { categories, categoryLabel, temas, temasPage, type FilterId } from '../content'
import { cx } from '../lib/cx'
import { topicStat, useSave } from '../lib/scores'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const speedValue = (visual: string, n: number) => (visual === 'speed' ? (n === 3 ? '120' : '50') : undefined)

export function Temas() {
  useDocumentTitle(temasPage.title)
  const save = useSave()
  const [params, setParams] = useSearchParams()
  const [filter, setFilter] = useState<FilterId>('all')
  const openTema = temas.find((t) => t.n === Number(params.get('tema'))) ?? null

  const setOpen = (n: number | null) => {
    const next = new URLSearchParams(params)
    if (n === null) next.delete('tema')
    else next.set('tema', String(n))
    setParams(next, { replace: true })
  }

  const list = temas.filter((t) => filter === 'all' || t.category === filter)

  return (
    <Container>
      <PageHeader title={temasPage.title} intro={temasPage.intro} />

      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label={temasPage.filterLabel}>
        {categories.map((c) => (
          <Chip key={c.id} active={filter === c.id} onClick={() => setFilter(c.id)}>
            {c.label}
          </Chip>
        ))}
      </div>

      {list.length ? (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((t) => {
            const stat = topicStat(save, t.n)
            return (
              <li key={t.n}>
                <Card interactive className="flex h-full flex-col overflow-hidden">
                  <div className="relative grid h-36 place-items-center border-b-[2.5px] border-ink bg-white/60">
                    <span className="absolute top-3 left-3">
                      <Tag tone="ink">{`Tema ${t.n}`}</Tag>
                    </span>
                    <span className="absolute top-3 right-3">
                      <Tag>{categoryLabel[t.category]}</Tag>
                    </span>
                    <Visual name={t.visual} value={speedValue(t.visual, t.n)} size={76} boil className="mt-4" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="font-display text-[1.75rem] leading-[0.98] font-black">
                      <button
                        type="button"
                        onClick={() => setOpen(t.n)}
                        className="inline-flex min-h-10 items-center text-left after:absolute after:inset-0 after:rounded-[var(--radius-lg)] focus:outline-none focus-visible:after:outline-3 focus-visible:after:outline-offset-3 focus-visible:after:outline-ink"
                      >
                        {t.title}
                      </button>
                    </h2>
                    <div className="mt-auto pt-4">
                      {stat ? (
                        <div>
                          <div className="flex items-center justify-between text-[0.75rem] font-extrabold text-graphite">
                            <span>{temasPage.practiced(stat.ok, stat.total)}</span>
                            <span>{stat.pct}%</span>
                          </div>
                          <span className="mt-1.5 block h-2.5 overflow-hidden rounded-full border-2 border-ink bg-card">
                            <span className={cx('block h-full rounded-full', stat.pct >= 70 ? 'bg-ok' : 'bg-sign-red')} style={{ width: `${stat.pct}%` }} />
                          </span>
                        </div>
                      ) : (
                        <span className="text-[0.8125rem] font-extrabold text-graphite">{temasPage.unpracticed}</span>
                      )}
                    </div>
                  </div>
                </Card>
              </li>
            )
          })}
        </ul>
      ) : (
        <EmptyState title={temasPage.empty} action={<Button onClick={() => setFilter('all')}>{categories[0].label}</Button>} />
      )}

      <Modal
        open={!!openTema}
        onClose={() => setOpen(null)}
        title={temasPage.modalEssentials}
        description={openTema ? `Tema ${openTema.n} · ${categoryLabel[openTema.category]}` : undefined}
        className="sm:max-w-5xl!"
      >
        {openTema && (
          <div>
            <ApuntesMap tema={openTema} speedValue={speedValue(openTema.visual, openTema.n)} />
            <div className="mt-8 flex items-start gap-3 rounded-[20px] border-[2.5px] border-ink bg-butter p-5 shadow-[0_4px_0_0_var(--color-ink)]">
              <Visual name="key" size={44} />
              <div>
                <p className="text-[0.75rem] font-extrabold text-ink-2/70">{temasPage.modalTip}</p>
                <p className="mt-0.5 text-[1.0625rem] leading-snug font-extrabold text-ink">{openTema.tip}</p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <Button variant="paper" onClick={() => setOpen(null)}>
                {temasPage.close}
              </Button>
              <ButtonLink to={`/play?tema=${openTema.n}`}>{temasPage.practice}</ButtonLink>
            </div>
          </div>
        )}
      </Modal>
    </Container>
  )
}
