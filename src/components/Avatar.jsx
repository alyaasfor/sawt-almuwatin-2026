// T3 — Avatar: photo, or the first letter of the name · Alia

const TITLES = ['م.', 'أ.', 'د.']
const SIZES = {
  sm: 'size-8 text-table',
  lg: 'size-16 text-h3',
}

// First letter of the name, skipping titles like «م.»
function getInitial(name = '') {
  const words = name.trim().split(/\s+/).filter((word) => !TITLES.includes(word))
  return words[0]?.[0] ?? ''
}

export default function Avatar({ name, src, size = 'sm', colors = 'bg-wheat-100 text-forest-700' }) {
  const shape = `flex shrink-0 items-center justify-center rounded-full font-bold ${SIZES[size]}`

  return src ? (
    <img src={src} alt={name} className={`${shape} object-cover`} />
  ) : (
    <span className={`${shape} ${colors}`}>{getInitial(name)}</span>
  )
}