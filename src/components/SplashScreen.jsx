// Splash screen: shown once when the site opens, then fades out; a tap skips it

import { useEffect, useState } from 'react'
import logo from '../assets/images/logo-stacked-light.svg'
import { PATTERN, RING } from './styles'

// Same length as the gold bar animation (animate-load in index.css)
const SHOW_MS = 2500
const FADE_MS = 400
const SEEN_KEY = 'splash-seen'

// Once per browser tab; storage may be blocked, then it simply shows again
const seenBefore = () => {
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1'
  } catch {
    return false
  }
}

export default function SplashScreen() {
  const [visible, setVisible] = useState(() => !seenBefore())
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    if (!visible) return
    try {
      sessionStorage.setItem(SEEN_KEY, '1')
    } catch {
      // Not saved: the splash shows again next time
    }
    const fade = setTimeout(() => setLeaving(true), SHOW_MS)
    const hide = setTimeout(() => setVisible(false), SHOW_MS + FADE_MS)
    return () => {
      clearTimeout(fade)
      clearTimeout(hide)
    }
  }, [visible])

  // A tap starts the fade at once
  useEffect(() => {
    if (!leaving) return
    const hide = setTimeout(() => setVisible(false), FADE_MS)
    return () => clearTimeout(hide)
  }, [leaving])

  if (!visible) return null

  return (
    <div
      role="status"
      aria-label="جارٍ تحميل صوت المواطن"
      onClick={() => setLeaving(true)}
      className={`fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-forest-700 transition-opacity duration-400 ${leaving ? 'opacity-0' : ''}`}
    >
      <span className={PATTERN} />
      <span className={`${RING} -end-24 -top-24 size-96 border-48`} />
      <img src={logo} alt="صوت المواطن — نظام الشكاوى البلدية" width={359} height={250} className="relative w-60 animate-logo motion-reduce:animate-none" />
      <span className="relative mt-10 h-1 w-36 overflow-hidden rounded-full bg-white/15">
        <span className="block h-full w-0 animate-load rounded-full bg-wheat-400 motion-reduce:w-full motion-reduce:animate-none" />
      </span>
      <span className="absolute inset-x-0 bottom-12 text-center text-body text-hero-text">بلدية تادف</span>
    </div>
  )
}
