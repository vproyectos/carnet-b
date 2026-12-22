import type { Essential, Tema } from '../content'
import { Visual } from './Art'

/** Colores pastel del mapa: píldora del grupo y fondo de sus fichas. */
const PALETTE = [
  { pill: '#ffd9a0', soft: '#fff3e0' },
  { pill: '#bfe6e2', soft: '#e8f6f4' },
  { pill: '#f8c6d4', soft: '#fdebf1' },
  { pill: '#d3c4f3', soft: '#f1ebfb' },
  { pill: '#cfe7a8', soft: '#eff7e2' },
  { pill: '#fbe38a', soft: '#fff7da' },
]

function groupCards(essentials: Essential[]) {
  const out: { name: string; cards: Essential[] }[] = []
  for (const e of essentials) {
    if (e.group || !out.length) out.push({ name: e.group ?? '', cards: [] })
    out[out.length - 1].cards.push(e)
  }
  return out
}

/** Mapa conceptual del tema: raíz → grupos → fichas con dibujo. */
export function ApuntesMap({ tema, speedValue }: { tema: Tema; speedValue?: string }) {
  const groups = groupCards(tema.essentials)
  return (
    <div className="mt-2">
      <div className="flex flex-col items-center">
        <div className="flex items-center gap-4 rounded-[22px] border-[3px] border-ink bg-butter px-6 py-4 shadow-[0_6px_0_0_var(--color-ink)]">
          <Visual name={tema.visual} value={speedValue} size={68} boil />
          <p className="font-display text-[2rem] leading-none font-black">{tema.title}</p>
        </div>
        <span aria-hidden="true" className="h-9 w-[3px] rounded-full bg-ink" />
      </div>

      <ol className="flex flex-col gap-12">
        {groups.map((g, gi) => {
          const pal = PALETTE[gi % PALETTE.length]
          return (
            <li key={gi} className="relative">
              {gi > 0 && <span aria-hidden="true" className="absolute top-[-3rem] left-1/2 h-[3rem] w-[3px] -translate-x-1/2 bg-ink" />}
              <div className="flex flex-col items-center">
                <span aria-hidden="true" className="size-4 rounded-full border-[3px] border-ink" style={{ background: pal.pill }} />
                <span aria-hidden="true" className="h-3 w-[3px] rounded-full bg-ink" />
                <h3
                  className="rounded-full border-[2.5px] border-ink px-5 py-1.5 text-center font-display text-[1.45rem] leading-none font-black shadow-[0_3px_0_0_var(--color-ink)]"
                  style={{ background: pal.pill }}
                >
                  {g.name}
                </h3>
                <span aria-hidden="true" className="h-6 w-[3px] rounded-full bg-ink" />
              </div>

              <ul className="grid gap-5 sm:grid-cols-2">
                {g.cards.map((e, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-4 rounded-[20px] border-[2.5px] border-ink px-5 py-4 shadow-[0_4px_0_0_var(--color-ink)]"
                    style={{ background: pal.soft }}
                  >
                    {e.visual ? (
                      <Visual name={e.visual} value={e.value} size={62} className="shrink-0" />
                    ) : (
                      <span className="min-w-[84px] shrink-0 text-center">
                        <span className="block font-display text-[2.25rem] leading-none font-black tabular-nums">{e.value}</span>
                        {e.sub && <span className="mt-1 block text-[0.75rem] leading-tight font-extrabold text-graphite">{e.sub}</span>}
                      </span>
                    )}
                    <span className="text-[1.0625rem] leading-snug font-bold text-ink">
                      {e.visual && e.value && !e.sub ? <span className="mr-1.5 font-display text-[1.375rem] font-black">{e.value}</span> : null}
                      {e.text}
                    </span>
                  </li>
                ))}
              </ul>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
