// T3 — Avatar · Alia

const TITLES = ['م.', 'أ.', 'د.']

// First letter of the name, skipping titles like «م.»
function getInitial(name = '') {
  const words = name.trim().split(/\s+/).filter((word) => !TITLES.includes(word))
  return words[0]?.[0] ?? ''
}

export default function Avatar({ name, colors = 'bg-wheat-100 text-forest-700' }) {
  return (
    <span className={`flex size-8 shrink-0 items-center justify-center rounded-full text-table font-bold ${colors}`}>
      {getInitial(name)}
    </span>
  )
}
