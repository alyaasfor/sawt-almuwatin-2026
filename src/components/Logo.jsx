// T1 / T3 — Logo · Alia

import logo from '../assets/images/logo-horizontal.png'
import logoLight from '../assets/images/logo-horizontal-light.png'

// light = white logo for green panels; onDark keeps the dark logo in a white box
export default function Logo({ light = false, onDark = false, className = '' }) {
  const box = onDark ? 'h-11 rounded-btn bg-white px-2 py-1' : 'h-10'

  return <img src={light ? logoLight : logo} alt="صوت المواطن" width={1996} height={480} className={`w-auto shrink-0 ${box} ${className}`} />
}
