import type { CSSProperties, ReactNode } from 'react'

import type { VisualKey } from '../content'
import { cx } from '../lib/cx'

/*
  Hand-drawn traffic signs and car doodles. Every drawing lives in a 100 × 100
  box, uses the same ink outline and flat colours, and is rendered the same way
  everywhere (signs, quiz visuals, cheat sheets). The `.rough` / `.boil` classes
  add the sketch wobble.
*/

const INK = '#111111'
const RED = '#d9432f'
const BLUE = '#2f5fa8'
const GREEN = '#2f7d46'
const BUTTER = '#f1e7a6'
const GRAY = '#cfcdc6'
const SKY = '#c9dcf2'
const WHITE = '#ffffff'
const FONT = 'Londrina Solid, Arial Black, sans-serif'

/** The three wobble filters the `.rough` and `.boil` classes point at. Render once. */
export function RoughDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" className="absolute">
      <defs>
        {[3, 7, 11].map((seed, i) => (
          <filter key={seed} id={`rough-${'abc'[i]}`} x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed={seed} />
            <feDisplacementMap in="SourceGraphic" scale="2" />
          </filter>
        ))}
      </defs>
    </svg>
  )
}

function SignText({ children, x = 50, y = 62, size = 30, fill = WHITE }: { children: ReactNode; x?: number; y?: number; size?: number; fill?: string }) {
  return (
    <text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={size} fill={fill} stroke="none">
      {children}
    </text>
  )
}

const ART: Record<VisualKey, (value?: string) => ReactNode> = {
  stop: () => (
    <>
      <polygon points="32,7 68,7 93,32 93,68 68,93 32,93 7,68 7,32" fill={RED} strokeWidth={6} />
      <polygon points="34,14 66,14 86,34 86,66 66,86 34,86 14,66 14,34" fill="none" stroke={WHITE} strokeWidth={3} />
      <SignText y={60} size={27}>STOP</SignText>
    </>
  ),
  yield: () => (
    <>
      <polygon points="50,92 6,13 94,13" fill={RED} strokeWidth={6} />
      <polygon points="50,67 27,26 73,26" fill={WHITE} strokeWidth={4} />
    </>
  ),
  roundabout: () => (
    <>
      <circle cx="50" cy="50" r="43" fill={BLUE} strokeWidth={6} />
      <g fill="none" stroke={WHITE} strokeWidth={8}>
        <path d="M50 24a26 26 0 0 1 22 38" />
        <path d="M70 64a26 26 0 0 1-42 4" />
        <path d="M28 62a26 26 0 0 1 4-30" />
      </g>
      <g fill={WHITE} stroke="none">
        <polygon points="82,68 62,68 74,52" />
        <polygon points="20,74 22,54 36,68" />
        <polygon points="22,24 40,26 30,40" />
      </g>
    </>
  ),
  crosswalk: () => (
    <>
      <rect x="7" y="7" width="86" height="86" rx="10" fill={BLUE} strokeWidth={6} />
      <g fill={WHITE} stroke="none">
        <rect x="20" y="80" width="12" height="7" rx="2" />
        <rect x="44" y="80" width="12" height="7" rx="2" />
        <rect x="68" y="80" width="12" height="7" rx="2" />
        <circle cx="50" cy="26" r="9" />
      </g>
      <g stroke={WHITE} strokeWidth={8} fill="none">
        <path d="M50 37v20" />
        <path d="M50 43l-12 10M50 43l12 6" />
        <path d="M50 57l-10 17M50 57l10 15" />
      </g>
    </>
  ),
  trafficLight: () => (
    <>
      <rect x="31" y="6" width="38" height="88" rx="10" fill={INK} strokeWidth={6} />
      <circle cx="50" cy="27" r="10" fill={RED} stroke="none" />
      <circle cx="50" cy="50" r="10" fill={BUTTER} stroke="none" />
      <circle cx="50" cy="73" r="10" fill={GREEN} stroke="none" />
    </>
  ),
  noEntry: () => (
    <>
      <circle cx="50" cy="50" r="43" fill={RED} strokeWidth={6} />
      <rect x="22" y="42" width="56" height="16" rx="3" fill={WHITE} stroke="none" />
    </>
  ),
  speed: (value = '50') => (
    <>
      <circle cx="50" cy="50" r="43" fill={WHITE} strokeWidth={6} />
      <circle cx="50" cy="50" r="34" fill="none" stroke={RED} strokeWidth={9} />
      <SignText y={62} size={value.length > 2 ? 28 : 34} fill={INK}>
        {value}
      </SignText>
    </>
  ),
  noOvertake: () => (
    <>
      <circle cx="50" cy="50" r="43" fill={WHITE} strokeWidth={6} />
      <circle cx="50" cy="50" r="34" fill="none" stroke={RED} strokeWidth={8} />
      <g stroke="none">
        <rect x="21" y="43" width="25" height="12" rx="5" fill={RED} />
        <rect x="27" y="36" width="12" height="10" rx="4" fill={RED} />
        <circle cx="27" cy="57" r="4" fill={INK} />
        <circle cx="40" cy="57" r="4" fill={INK} />
        <rect x="54" y="47" width="25" height="12" rx="5" fill={INK} />
        <rect x="60" y="40" width="12" height="10" rx="4" fill={INK} />
        <circle cx="60" cy="61" r="4" fill={INK} />
        <circle cx="73" cy="61" r="4" fill={INK} />
      </g>
    </>
  ),
  priority: () => (
    <>
      <rect x="20" y="20" width="60" height="60" rx="6" transform="rotate(45 50 50)" fill={WHITE} strokeWidth={6} />
      <rect x="31" y="31" width="38" height="38" rx="4" transform="rotate(45 50 50)" fill={BUTTER} strokeWidth={4} />
    </>
  ),
  danger: () => (
    <>
      <polygon points="50,8 95,87 5,87" fill={RED} strokeWidth={6} />
      <polygon points="50,27 80,79 20,79" fill={WHITE} strokeWidth={4} />
      <rect x="46" y="42" width="8" height="20" rx="3" fill={INK} stroke="none" />
      <circle cx="50" cy="70" r="4.5" fill={INK} stroke="none" />
    </>
  ),
  rightOnly: () => (
    <>
      <circle cx="50" cy="50" r="43" fill={BLUE} strokeWidth={6} />
      <path d="M40 76V52c0-8 5-13 13-13h14" fill="none" stroke={WHITE} strokeWidth={10} />
      <polygon points="84,39 64,26 64,52" fill={WHITE} stroke="none" />
    </>
  ),
  highway: () => (
    <>
      <rect x="7" y="7" width="86" height="86" rx="10" fill={BLUE} strokeWidth={6} />
      <g fill="none" stroke={WHITE} strokeWidth={7}>
        <path d="M32 86V18M68 86V18" />
        <path d="M20 46c14-14 46-14 60 0" />
        <path d="M50 62v8M50 76v6" />
      </g>
    </>
  ),
  city: () => (
    <>
      <rect x="7" y="7" width="86" height="86" rx="8" fill={WHITE} strokeWidth={6} />
      <g fill={INK} stroke="none">
        <rect x="18" y="42" width="18" height="38" />
        <rect x="40" y="24" width="22" height="56" />
        <rect x="66" y="36" width="16" height="44" />
      </g>
      <g fill={WHITE} stroke="none">
        <rect x="44" y="30" width="5" height="6" />
        <rect x="53" y="30" width="5" height="6" />
        <rect x="44" y="42" width="5" height="6" />
        <rect x="53" y="42" width="5" height="6" />
        <rect x="44" y="54" width="5" height="6" />
        <rect x="53" y="54" width="5" height="6" />
        <rect x="22" y="48" width="5" height="6" />
        <rect x="22" y="60" width="5" height="6" />
        <rect x="70" y="42" width="5" height="6" />
        <rect x="70" y="54" width="5" height="6" />
      </g>
    </>
  ),
  car: () => (
    <>
      <ellipse cx="50" cy="83" rx="38" ry="5" fill={INK} opacity={0.14} stroke="none" />
      <path d="M8 62c0-7 5-10 12-11l9-13c3-4 7-6 12-6h20c5 0 9 2 12 6l9 13c7 1 12 4 12 11v7H8Z" fill={WHITE} strokeWidth={5} />
      <path d="M53 37h14c3 0 5 1 7 4l6 9H53Z" fill={SKY} strokeWidth={4} />
      <path d="M38 50V37h11v13Z" fill={SKY} strokeWidth={4} />
      <path d="M45 52v14" strokeWidth={3} />
      <circle cx="30" cy="70" r="11" fill={INK} strokeWidth={4} />
      <circle cx="30" cy="70" r="4.5" fill={WHITE} stroke="none" />
      <circle cx="72" cy="70" r="11" fill={INK} strokeWidth={4} />
      <circle cx="72" cy="70" r="4.5" fill={WHITE} stroke="none" />
      <circle cx="92" cy="59" r="4" fill={BUTTER} strokeWidth={3} />
    </>
  ),
  wheel: () => (
    <>
      <circle cx="50" cy="50" r="36" fill={INK} strokeWidth={6} />
      <g stroke={GRAY} strokeWidth={4} strokeLinecap="butt">
        <path d="M50 10v8M50 82v8M10 50h8M82 50h8M22 22l6 6M72 72l6 6M78 22l-6 6M28 72l-6 6" />
      </g>
      <circle cx="50" cy="50" r="21" fill={WHITE} strokeWidth={5} />
      <g strokeWidth={4}>
        <path d="M50 50V31M50 50l16 10M50 50l-16 10" />
      </g>
      <circle cx="50" cy="50" r="6" fill={INK} stroke="none" />
    </>
  ),
  brake: () => (
    <>
      <circle cx="46" cy="50" r="34" fill={WHITE} strokeWidth={6} />
      <circle cx="46" cy="50" r="20" fill="none" strokeWidth={4} strokeDasharray="4 5" />
      <circle cx="46" cy="50" r="8" fill={INK} stroke="none" />
      <rect x="62" y="24" width="24" height="46" rx="9" fill={RED} strokeWidth={5} />
      <circle cx="74" cy="37" r="3" fill={WHITE} stroke="none" />
      <circle cx="74" cy="51" r="3" fill={WHITE} stroke="none" />
    </>
  ),
  belt: () => (
    <>
      <path d="M20 90V64c0-17 13-29 30-29s30 12 30 29v26Z" fill={WHITE} strokeWidth={5} />
      <circle cx="50" cy="23" r="12" fill={WHITE} strokeWidth={5} />
      <path d="M30 86L72 36" stroke={INK} strokeWidth={15} />
      <path d="M30 86L72 36" stroke={BUTTER} strokeWidth={8} />
      <rect x="40" y="62" width="14" height="12" rx="3" fill={WHITE} strokeWidth={4} />
    </>
  ),
  beer: () => (
    <>
      <rect x="22" y="28" width="44" height="58" rx="7" fill={BUTTER} strokeWidth={5} />
      <path d="M66 40h7c9 0 9 22 0 22h-7" fill="none" strokeWidth={7} />
      <path d="M22 32c0-11 11-17 22-10 6-9 22-6 22 10Z" fill={WHITE} strokeWidth={5} />
      <g fill={WHITE} stroke="none">
        <circle cx="35" cy="47" r="3" />
        <circle cx="50" cy="41" r="3" />
        <circle cx="46" cy="61" r="3" />
        <circle cx="34" cy="69" r="3" />
        <circle cx="54" cy="74" r="3" />
      </g>
    </>
  ),
  phone: () => (
    <>
      <circle cx="50" cy="50" r="43" fill={WHITE} stroke={RED} strokeWidth={8} />
      <rect x="34" y="22" width="32" height="56" rx="8" fill={INK} stroke="none" />
      <rect x="39" y="29" width="22" height="36" rx="3" fill={WHITE} stroke="none" />
      <circle cx="50" cy="71" r="3" fill={WHITE} stroke="none" />
      <path d="M18 18L82 82" stroke={RED} strokeWidth={8} />
    </>
  ),
  sleep: () => (
    <>
      <path d="M62 12a34 34 0 1 0 26 52A30 30 0 0 1 62 12Z" fill={BUTTER} strokeWidth={5} />
      <SignText x={68} y={38} size={26} fill={INK}>Z</SignText>
      <SignText x={82} y={24} size={16} fill={INK}>z</SignText>
    </>
  ),
  rain: () => (
    <>
      <path d="M28 56a14 14 0 0 1 2-28 20 20 0 0 1 38-4 16 16 0 0 1 6 32Z" fill={WHITE} strokeWidth={5} />
      <g stroke={BLUE} strokeWidth={7}>
        <path d="M30 68l-4 12M50 68l-4 12M70 68l-4 12" />
      </g>
    </>
  ),
  fog: () => (
    <>
      <path d="M28 48a14 14 0 0 1 2-28 20 20 0 0 1 38-4 16 16 0 0 1 6 32Z" fill={WHITE} strokeWidth={5} />
      <g stroke={INK} strokeWidth={6} strokeDasharray="14 8">
        <path d="M14 62h72M22 76h62" />
      </g>
    </>
  ),
  snow: () => (
    <g stroke={BLUE} strokeWidth={6}>
      <path d="M50 12v76M17 31l66 38M83 31L17 69" />
      <path d="M42 20l8 8 8-8M42 80l8-8 8 8M24 40l10 1-3-10M76 60l-10-1 3 10M76 40l-10 1 3-10M24 60l10-1-3 10" strokeWidth={4} />
    </g>
  ),
  tunnel: () => (
    <>
      <path d="M8 90V52a42 42 0 0 1 84 0v38Z" fill={GRAY} strokeWidth={5} />
      <path d="M24 90V54a26 26 0 0 1 52 0v36Z" fill={INK} strokeWidth={4} />
      <path d="M50 90V58" stroke={BUTTER} strokeWidth={5} strokeDasharray="8 7" />
    </>
  ),
  key: () => (
    <>
      <circle cx="32" cy="33" r="18" fill={BUTTER} strokeWidth={6} />
      <circle cx="32" cy="33" r="6" fill={WHITE} strokeWidth={4} />
      <path d="M44 47l34 34M64 67l9-9M74 77l7-7M56 59l8-8" strokeWidth={8} />
    </>
  ),
  oil: () => (
    <>
      <path d="M38 24h24v10l8 10v40a6 6 0 0 1-6 6H36a6 6 0 0 1-6-6V44l8-10Z" fill={BUTTER} strokeWidth={5} />
      <rect x="43" y="10" width="14" height="14" rx="3" fill={INK} stroke="none" />
      <path d="M50 54c8 10 10 14 10 19a10 10 0 0 1-20 0c0-5 2-9 10-19Z" fill={SKY} strokeWidth={4} />
    </>
  ),
  battery: () => (
    <>
      <rect x="10" y="32" width="80" height="46" rx="7" fill={WHITE} strokeWidth={6} />
      <rect x="22" y="22" width="14" height="10" rx="2" fill={INK} stroke="none" />
      <rect x="64" y="22" width="14" height="10" rx="2" fill={INK} stroke="none" />
      <path d="M54 40L40 56h9l-4 14 15-18h-9Z" fill={BUTTER} strokeWidth={4} />
    </>
  ),
  triangle: () => (
    <>
      <polygon points="50,10 94,86 6,86" fill={RED} strokeWidth={6} />
      <polygon points="50,34 75,76 25,76" fill={WHITE} strokeWidth={3} />
    </>
  ),
  vest: () => (
    <>
      <path d="M36 16l14 6 14-6 12 8-6 14v44H30V38l-6-14Z" fill={BUTTER} strokeWidth={5} />
      <g fill={GRAY} stroke="none">
        <rect x="30" y="56" width="40" height="7" />
        <rect x="30" y="70" width="40" height="7" />
        <rect x="44" y="24" width="12" height="14" />
      </g>
      <path d="M50 24v58" strokeWidth={4} />
    </>
  ),
  firstAid: () => (
    <>
      <rect x="10" y="10" width="80" height="80" rx="12" fill={WHITE} strokeWidth={6} />
      <rect x="43" y="24" width="14" height="52" rx="3" fill={RED} stroke="none" />
      <rect x="24" y="43" width="52" height="14" rx="3" fill={RED} stroke="none" />
    </>
  ),
  siren: () => (
    <>
      <rect x="10" y="38" width="64" height="36" rx="6" fill={WHITE} strokeWidth={5} />
      <path d="M74 46h10l8 12v16H74Z" fill={SKY} strokeWidth={5} />
      <rect x="17" y="45" width="24" height="12" rx="2" fill={RED} stroke="none" />
      <path d="M18 62h50" stroke={RED} strokeWidth={6} />
      <circle cx="30" cy="76" r="9" fill={INK} strokeWidth={4} />
      <circle cx="30" cy="76" r="3.5" fill={WHITE} stroke="none" />
      <circle cx="72" cy="76" r="9" fill={INK} strokeWidth={4} />
      <circle cx="72" cy="76" r="3.5" fill={WHITE} stroke="none" />
      <rect x="38" y="24" width="14" height="12" rx="5" fill={BLUE} strokeWidth={4} />
      <g stroke={BLUE} strokeWidth={4}>
        <path d="M26 26l-8-4M64 26l8-4M45 16v-6" />
      </g>
    </>
  ),
  bike: () => (
    <>
      <g fill="none" strokeWidth={5}>
        <circle cx="24" cy="66" r="15" fill={WHITE} />
        <circle cx="76" cy="66" r="15" fill={WHITE} />
        <path d="M24 66l16-26h22l14 26M40 40h-8M62 40l-10 26H40M56 30h10" />
      </g>
      <circle cx="56" cy="27" r="5" fill={INK} stroke="none" />
    </>
  ),
  child: () => (
    <>
      <circle cx="50" cy="24" r="13" fill={WHITE} strokeWidth={5} />
      <path d="M36 44c0-5 6-9 14-9s14 4 14 9v26H36Z" fill={BUTTER} strokeWidth={5} />
      <path d="M36 48l-9 16M64 48l9 16M44 70v16M56 70v16" strokeWidth={5} />
      <path d="M66 40c9 0 9 18 0 18h-4" fill="none" strokeWidth={5} />
    </>
  ),
  truck: () => (
    <>
      <rect x="10" y="26" width="52" height="42" rx="5" fill={WHITE} strokeWidth={5} />
      <path d="M62 40h14l10 12v16H62Z" fill={SKY} strokeWidth={5} />
      <path d="M10 54h52" strokeWidth={4} />
      <circle cx="30" cy="72" r="10" fill={INK} strokeWidth={4} />
      <circle cx="30" cy="72" r="4" fill={WHITE} stroke="none" />
      <circle cx="74" cy="72" r="10" fill={INK} strokeWidth={4} />
      <circle cx="74" cy="72" r="4" fill={WHITE} stroke="none" />
    </>
  ),
  cargo: () => (
    <>
      <rect x="14" y="40" width="42" height="36" rx="4" fill={BUTTER} strokeWidth={5} />
      <rect x="54" y="52" width="32" height="24" rx="4" fill={WHITE} strokeWidth={5} />
      <path d="M14 58h42M35 40v36M54 64h32" strokeWidth={4} />
      <path d="M10 86h80" strokeWidth={6} />
    </>
  ),
  clock: () => (
    <>
      <circle cx="50" cy="50" r="42" fill={WHITE} strokeWidth={6} />
      <path d="M50 26v26l16 10" fill="none" strokeWidth={7} />
    </>
  ),
  heart: () => (
    <>
      <path d="M50 86S12 62 12 36a20 20 0 0 1 38-9 20 20 0 0 1 38 9c0 26-38 50-38 50Z" fill={RED} strokeWidth={6} />
      <path d="M22 50h14l6-12 8 22 6-14h22" fill="none" stroke={WHITE} strokeWidth={5} />
    </>
  ),
  seat: () => (
    <>
      <rect x="34" y="38" width="26" height="44" rx="10" fill={WHITE} strokeWidth={5} />
      <rect x="34" y="64" width="48" height="20" rx="10" fill={WHITE} strokeWidth={5} />
      <rect x="35" y="10" width="24" height="20" rx="8" fill={BUTTER} strokeWidth={5} />
      <path d="M47 30v8" strokeWidth={5} />
    </>
  ),
  steering: () => (
    <>
      <circle cx="50" cy="50" r="40" fill={WHITE} strokeWidth={9} />
      <g strokeWidth={8}>
        <path d="M50 61v28M40 46L13 40M60 46l27-6" />
      </g>
      <circle cx="50" cy="50" r="11" fill={INK} stroke="none" />
    </>
  ),
  eye: () => (
    <>
      <path d="M8 50c14-22 70-22 84 0-14 22-70 22-84 0Z" fill={WHITE} strokeWidth={5} />
      <circle cx="50" cy="50" r="15" fill={BLUE} strokeWidth={4} />
      <circle cx="50" cy="50" r="7" fill={INK} stroke="none" />
      <circle cx="55" cy="45" r="3" fill={WHITE} stroke="none" />
    </>
  ),
  pill: () => (
    <g transform="rotate(-40 50 50)">
      <rect x="12" y="36" width="76" height="28" rx="14" fill={WHITE} strokeWidth={5} />
      <path d="M50 36h24a14 14 0 0 1 0 28H50Z" fill={BUTTER} strokeWidth={5} />
      <path d="M50 36v28" strokeWidth={4} />
    </g>
  ),
  radar: () => (
    <>
      <g fill="none" stroke={BLUE} strokeWidth={5}>
        <path d="M40 34c5-5 15-5 20 0" />
        <path d="M32 25c10-10 26-10 36 0" />
        <path d="M24 16c16-16 36-16 52 0" opacity={0.6} />
      </g>
      <path d="M8 84c0-10 6-16 16-18l8-14c3-4 7-6 12-6h12c5 0 9 2 12 6l8 14c10 2 16 8 16 18v4H8Z" fill={WHITE} strokeWidth={5} />
      <circle cx="30" cy="80" r="9" fill={INK} strokeWidth={4} />
      <circle cx="30" cy="80" r="3.5" fill={WHITE} stroke="none" />
      <circle cx="70" cy="80" r="9" fill={INK} strokeWidth={4} />
      <circle cx="70" cy="80" r="3.5" fill={WHITE} stroke="none" />
    </>
  ),
  helmet: () => (
    <>
      <path d="M14 62a36 36 0 0 1 72 0v8H14Z" fill={WHITE} strokeWidth={6} />
      <path d="M14 58h54c7 0 12 5 12 12" fill="none" strokeWidth={6} />
      <path d="M38 38c8-8 22-7 29 3" fill="none" strokeWidth={5} />
      <rect x="22" y="48" width="42" height="16" rx="8" fill={BLUE} strokeWidth={4} />
    </>
  ),
  lights: () => (
    <>
      <path d="M10 50a22 22 0 0 1 22-22h8v44h-8a22 22 0 0 1-22-22Z" fill={BUTTER} strokeWidth={5} />
      <path d="M22 36a14 14 0 0 1 10-6" fill="none" strokeWidth={4} />
      <g stroke={INK} strokeWidth={5}>
        <path d="M52 34l26-12M52 50h32M52 66l26 12" />
      </g>
    </>
  ),
  road: () => (
    <>
      <path d="M26 92L40 8h20l14 84Z" fill={GRAY} strokeWidth={5} />
      <path d="M50 88V12" stroke={WHITE} strokeWidth={5} strokeDasharray="10 8" />
    </>
  ),
  cone: () => (
    <>
      <polygon points="50,10 76,86 24,86" fill={RED} strokeWidth={6} />
      <path d="M38 40h24M34 58h32" stroke={WHITE} strokeWidth={9} />
      <rect x="10" y="84" width="80" height="10" rx="3" fill={INK} stroke="none" />
    </>
  ),
}

export type VisualProps = {
  name: VisualKey
  /** Texto o número dentro del dibujo (velocidad, etc.). */
  value?: string
  size?: number
  className?: string
  label?: string
  boil?: boolean
  style?: CSSProperties
}

export function Visual({ name, value, size = 64, className, label, boil, style }: VisualProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={cx('shrink-0 overflow-visible text-ink', boil ? 'boil' : 'rough', className)}
      style={style}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <g stroke={INK} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" fill="none">
        {ART[name](value)}
      </g>
    </svg>
  )
}

/** A speech bubble with a little tail. */
export function Bubble({ children, className, tail = 'left' }: { children: ReactNode; className?: string; tail?: 'left' | 'center' | 'right' }) {
  return (
    <span className={cx('relative inline-flex min-h-7 items-center whitespace-nowrap rounded-[11px] border-2 bg-card px-2.5 text-[13px] leading-none font-bold text-ink-2 shadow-[0_2px_0_0_rgb(17_17_17/0.15)]', className)}>
      {children}
      <span
        aria-hidden="true"
        className={cx('absolute -bottom-[7px] h-3 w-3 rotate-45 border-r-2 border-b-2 bg-card', tail === 'left' && 'left-3', tail === 'center' && 'left-1/2 -ml-1.5', tail === 'right' && 'right-3')}
      />
    </span>
  )
}
