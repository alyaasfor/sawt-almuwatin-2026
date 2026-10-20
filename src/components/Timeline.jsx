// K13 — Timeline · Alia

const NODE = 'mt-0.5 size-3.5 shrink-0 rounded-full'
const CURRENT = `${NODE} bg-forest-500`
const PAST = `${NODE} border-3 border-wheat-400 bg-white`

// Newest first — the first item is the current step
// items = [{ title, time, actor?, note? }]
export default function Timeline({ items }) {
  return (
    <ol>
      {items.map((item, index) => (
        <li key={`${item.title}-${item.time}`} className="group flex gap-3">
          <div className="flex flex-col items-center">
            <span className={index === 0 ? CURRENT : PAST} />
            <span className="w-0.5 flex-1 bg-line group-last:hidden" />
          </div>

          <div className="flex flex-col gap-0.5 pb-4 group-last:pb-0">
            <b className="text-table font-medium text-ink">{item.title}</b>
            <span className="text-label font-light text-ink-2">
              {item.actor ? `${item.time} · ${item.actor}` : item.time}
            </span>
            {item.note && (
              <p className="mt-2 rounded-btn border-s-2 border-wheat-400 bg-page px-3 py-2 text-table text-ink-2">{item.note}</p>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}