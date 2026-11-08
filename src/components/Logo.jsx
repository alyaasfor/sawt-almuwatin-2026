// T1 / T3 — Logo

import { Link } from 'react-router-dom'
import logo from '../assets/images/logo-horizontal.png'
import logoLight from '../assets/images/logo-horizontal-light.png'

// light = white logo for green panels; onDark keeps the dark logo in a white box
// to = where a click goes, the home page by default
export default function Logo({ light = false, onDark = false, to = '/', className = '' }) {
  const box = onDark ? 'h-11 rounded-btn bg-white px-2 py-1' : 'h-10'

  return (
    <Link to={to} className={`flex shrink-0 rounded-btn outline-none focus-visible:shadow-focus ${className}`}>
      <img src={light ? logoLight : logo} alt="صوت المواطن" width={1996} height={480} className={`w-auto ${box}`} />
    </Link>
  )
}
