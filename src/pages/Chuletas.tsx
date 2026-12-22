import { Visual } from '../components/Art'
import { Card, Container, PageHeader } from '../components/UI'
import { chuletas, temasChuleta } from '../content'
import { cx } from '../lib/cx'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Chuletas() {
  useDocumentTitle(temasChuleta.title)
  return (
    <Container>
      <PageHeader title={temasChuleta.title} intro={temasChuleta.intro} />
      <div className="grid gap-6 lg:grid-cols-2">
        {chuletas.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-6">
            <Card className="flex h-full flex-col overflow-hidden">
              <div className="flex items-center gap-4 border-b-[2.5px] border-ink bg-white/60 px-5 py-4">
                <Visual name={s.visual} size={56} boil />
                <h2 className="font-display text-[2rem] leading-none font-black">{s.title}</h2>
              </div>
              <ul className="grid flex-1 content-start gap-2 p-4 sm:grid-cols-2">
                {s.rows.map((r, i) =>
                  r.section ? (
                    <li key={i} className="mt-2 font-display text-[1.25rem] leading-none font-black first:mt-0 sm:col-span-2">
                      <span className="rounded-[6px] bg-butter px-2 py-0.5">{r.section}</span>
                    </li>
                  ) : (
                  <li key={i} className="flex items-center gap-3 rounded-[var(--radius-md)] border-2 border-ink/15 bg-white/60 px-3 py-2.5">
                    {r.visual ? (
                      <Visual name={r.visual} size={44} />
                    ) : r.dot ? (
                      <span
                        aria-hidden="true"
                        className={cx(
                          'round ml-1 size-6 shrink-0 rounded-full border-[3px] border-ink',
                          r.dot === 'red' && 'bg-sign-red',
                          r.dot === 'amber' && 'bg-butter',
                          r.dot === 'green' && 'bg-ok',
                        )}
                      />
                    ) : (
                      <span className="min-w-[60px] shrink-0 text-center">
                        <span className="block font-display text-[1.75rem] leading-none font-black tabular-nums">{r.value}</span>
                        {r.sub && <span className="mt-0.5 block text-[0.6875rem] leading-tight font-extrabold text-graphite">{r.sub}</span>}
                      </span>
                    )}
                    <span className="text-[0.9375rem] leading-snug font-bold text-ink-2">
                      {r.visual && r.value ? <span className="mr-1 font-display text-[1.125rem] font-black">{r.value}</span> : null}
                      {r.text}
                    </span>
                  </li>
                  ),
                )}
              </ul>
            </Card>
          </section>
        ))}
      </div>
    </Container>
  )
}
