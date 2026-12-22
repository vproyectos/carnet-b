import { cx } from '../lib/cx'

/** Big stacked logotype: CARNET over a yellow B badge. */
export function Wordmark({ className, as: As = 'h1' }: { className?: string; as?: 'h1' | 'div' }) {
  return (
    <As aria-label="Carnet B" className={cx('font-display leading-[0.8] font-black tracking-[-0.005em] text-ink select-none', className)}>
      <span aria-hidden="true" className="block">
        CARNET
      </span>
      <span aria-hidden="true" className="mt-[0.08em] flex items-center justify-center">
        <span className="round inline-grid size-[0.92em] -rotate-3 place-items-center rounded-full border-[0.06em] border-ink bg-butter pb-[0.06em] text-[0.8em] leading-none shadow-[0_0.05em_0_0_var(--color-ink)]">
          B
        </span>
      </span>
    </As>
  )
}

/** Small horizontal mark for the header: a steering wheel and the name. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cx('inline-flex items-center gap-2', className)}>
      <svg viewBox="0 0 100 100" className="h-7 w-7 text-ink" aria-hidden="true">
        <circle cx="50" cy="50" r="40" fill="#fff" stroke="currentColor" strokeWidth="10" />
        <path d="M50 61v27M40 46L13 40M60 46l27-6" stroke="currentColor" strokeWidth="9" fill="none" strokeLinecap="round" />
        <circle cx="50" cy="50" r="12" fill="#f1e7a6" stroke="currentColor" strokeWidth="5" />
      </svg>
      <span className="font-display text-[1.5rem] leading-none font-black">Carnet B</span>
    </span>
  )
}
