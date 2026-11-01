// Curved edge between two page bands; its color comes from a fill-* class · Alia

const PATHS = {
  down: 'M0 0H1440V18C1080 63 720 8 360 38C200 51 80 39 0 30Z',
  up: 'M0 60C300 0 600 44 900 16C1140 -6 1300 22 1440 32V60Z',
}

export default function Wave({ direction = 'down', className = '' }) {
  return (
    <svg viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true" className={`block h-12 w-full md:h-16 ${className}`}>
      <path d={PATHS[direction]} />
    </svg>
  )
}