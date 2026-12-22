import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'

import { Visual } from '../components/Art'
import { ButtonLink } from '../components/Button'
import { Card, Container, Frame, SectionTitle, Tag } from '../components/UI'
import { Wordmark } from '../components/Wordmark'
import { brand, chuletas, home, play, temas } from '../content'
import { useSave } from '../lib/scores'
import { useDocumentTitle } from '../lib/useDocumentTitle'

/** Signs and a small car on a strip of road. Pure decoration. */
function HeroArt() {
  return (
    <div aria-hidden="true" className="relative mx-auto h-[290px] w-full max-w-[520px] sm:h-[340px]">
      <span className="absolute top-[2%] left-[2%] animate-float">
        <Visual name="stop" size={86} className="-rotate-6" boil />
      </span>
      <span className="absolute top-0 left-[33%] animate-float [animation-delay:0.5s]">
        <Visual name="speed" value="50" size={90} boil />
      </span>
      <span className="absolute top-[4%] right-[2%] animate-float [animation-delay:1s]">
        <Visual name="yield" size={86} className="rotate-6" boil />
      </span>
      <span className="absolute bottom-[34%] left-[1%] hidden animate-float [animation-delay:1.4s] sm:block">
        <Visual name="roundabout" size={72} boil />
      </span>
      <span className="absolute right-[2%] bottom-[36%] hidden animate-float [animation-delay:0.8s] sm:block">
        <Visual name="trafficLight" size={68} boil />
      </span>

      <div className="absolute inset-x-0 bottom-4 h-16 rounded-[30px] border-[3.5px] border-ink bg-paper-2">
        <div className="absolute inset-x-6 top-1/2 h-[3px] -translate-y-1/2 rounded-full opacity-50 [background:repeating-linear-gradient(90deg,var(--color-ink)_0_18px,transparent_18px_36px)]" />
      </div>
      <span className="absolute bottom-[36px] left-1/2 -translate-x-1/2 animate-float">
        <Visual name="car" size={164} />
      </span>
    </div>
  )
}

function TitleScreen() {
  const save = useSave()
  return (
    <Container className="max-w-[1320px]">
      <Frame className="min-h-[600px] md:min-h-[640px]">
        <div className="relative z-10 grid items-center gap-6 px-4 pt-10 pb-10 sm:px-8 md:grid-cols-[1.05fr_1fr] md:gap-8 md:px-12 md:py-12">
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <Tag tone="butter" className="mb-5">
              {home.eyebrow}
            </Tag>
            <Wordmark className="text-[5.4rem] sm:text-[6.8rem] md:text-[7.4rem]" />
            <p className="mt-6 max-w-[30rem] text-[1.0625rem] leading-snug font-semibold text-ink-2 md:text-[1.25rem]">{brand.tagline}</p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4 md:justify-start">
              <ButtonLink to="/play" size="lg">
                {home.start}
              </ButtonLink>
              <ButtonLink to="/temas" variant="paper" size="lg">
                {home.temas}
              </ButtonLink>
            </div>
            {save.best > 0 && (
              <p className="mt-5">
                <Tag tone="butter">
                  {home.bestLabel}: {play.bestOf(save.best)}
                </Tag>
              </p>
            )}
            <p className="mt-4 text-[0.8125rem] font-bold text-graphite">{home.heroNote}</p>
          </div>
          <HeroArt />
        </div>
      </Frame>
    </Container>
  )
}

const PREVIEW_TEMAS = [3, 5, 7, 8, 10, 13]

export function Home() {
  useDocumentTitle()
  return (
    <>
      <TitleScreen />

      <Container className="mt-20">
        <div className="grid gap-6 md:grid-cols-3">
          {home.features.map((f) => (
            <Card key={f.title} className="p-6 md:p-7">
              <div className="mb-4 grid size-20 place-items-center rounded-[var(--radius-md)] border-2 border-ink/15 bg-white/70">
                <Visual name={f.visual} size={56} boil />
              </div>
              <h2 className="font-display text-[1.875rem] leading-none font-black">{f.title}</h2>
              <p className="mt-3 leading-relaxed text-graphite">{f.body}</p>
            </Card>
          ))}
        </div>
      </Container>

      <Container className="mt-20">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <SectionTitle>{home.temasTitle}</SectionTitle>
            <p className="mt-3 leading-relaxed text-graphite">{home.temasBody}</p>
          </div>
          <ButtonLink to="/temas" variant="paper" className="shrink-0" icon={<ArrowRight className="size-4" strokeWidth={3} />}>
            {home.temasCta}
          </ButtonLink>
        </div>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {PREVIEW_TEMAS.map((n) => {
            const t = temas.find((x) => x.n === n)!
            return (
              <li key={t.n}>
                <Link to={`/temas?tema=${t.n}`} className="group block h-full rounded-[var(--radius-lg)]">
                  <Card interactive className="flex h-full flex-col items-center p-4 text-center">
                    <div className="grid h-24 w-full place-items-center">
                      <Visual name={t.visual} value={t.visual === 'speed' ? '120' : undefined} size={68} boil />
                    </div>
                    <span className="mt-2 text-[0.75rem] font-extrabold text-graphite">{`Tema ${t.n}`}</span>
                    <span className="mt-0.5 font-display text-[1.375rem] leading-[0.98] font-black group-hover:underline">{t.title}</span>
                  </Card>
                </Link>
              </li>
            )
          })}
        </ul>
      </Container>

      <Container className="mt-20">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <SectionTitle>{home.chuletasTitle}</SectionTitle>
            <p className="mt-3 leading-relaxed text-graphite">{home.chuletasBody}</p>
          </div>
          <ButtonLink to="/chuletas" variant="paper" className="shrink-0" icon={<ArrowRight className="size-4" strokeWidth={3} />}>
            {home.chuletasCta}
          </ButtonLink>
        </div>
        <ul className="grid gap-6 md:grid-cols-3">
          {chuletas.slice(0, 3).map((s) => (
            <li key={s.id}>
              <Link to={`/chuletas#${s.id}`} className="group block h-full rounded-[var(--radius-lg)]">
                <Card interactive className="flex h-full flex-col overflow-hidden">
                  <div className="flex items-center gap-3 border-b-[2.5px] border-ink bg-white/60 px-5 py-4">
                    <Visual name={s.visual} size={48} boil />
                    <h3 className="font-display text-[1.75rem] leading-none font-black group-hover:underline">{s.title}</h3>
                  </div>
                  <ul className="flex flex-1 flex-col gap-2 p-4">
                    {s.rows.slice(0, 3).map((r, i) => (
                      <li key={i} className="flex items-center gap-3 rounded-[var(--radius-md)] border-2 border-ink/15 bg-white/60 px-3 py-2">
                        {r.dot ? (
                          <span className={`round size-5 shrink-0 rounded-full border-[3px] border-ink ${r.dot === 'red' ? 'bg-sign-red' : r.dot === 'amber' ? 'bg-butter' : 'bg-ok'}`} />
                        ) : r.visual ? (
                          <Visual name={r.visual} size={34} />
                        ) : (
                          <span className="min-w-[52px] shrink-0 text-center font-display text-[1.5rem] leading-none font-black tabular-nums">{r.value}</span>
                        )}
                        <span className="text-[0.875rem] leading-snug font-bold text-ink-2">{r.text}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      </Container>

      <Container className="mt-20">
        <div className="relative overflow-hidden rounded-[var(--radius-frame)] bg-ink px-6 py-12 text-center text-white md:px-12 md:py-16">
          <div aria-hidden="true" className="mb-6 flex items-end justify-center gap-5">
            {(['stop', 'car', 'yield'] as const).map((v) => (
              <span key={v} className="rounded-[var(--radius-md)]">
                <Visual name={v} size={56} className="rounded-[16px] bg-paper" />
              </span>
            ))}
          </div>
          <h2 className="font-display text-[2.5rem] leading-none font-black md:text-[3.5rem]">{home.finalTitle}</h2>
          <p className="mx-auto mt-4 max-w-xl text-white/80">{home.finalBody}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <ButtonLink to="/play" variant="paper" size="lg">
              {home.finalCta}
            </ButtonLink>
            <ButtonLink to="/tutorial" variant="ghost" size="lg" className="text-white hover:bg-white/10">
              {home.finalSecondary}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </>
  )
}
