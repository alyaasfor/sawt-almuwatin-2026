// K17 — Tabs · Alia

const TAB = 'flex h-10 shrink-0 items-center gap-2 border-b-2 border-transparent px-3 text-body whitespace-nowrap text-ink-2 hover:text-forest-700 aria-selected:border-forest-500 aria-selected:font-bold aria-selected:text-forest-700'

// Controlled tabs: the page keeps the selected value
export default function Tabs({ tabs, value, onChange }) {
  return (
    <div className="border-b border-line">
      <div role="tablist" className="-mb-px flex overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={tab.value === value}
            onClick={() => onChange(tab.value)}
            className={TAB}
          >
            {tab.label}
            {tab.count != null && (
              <span className="rounded-full bg-wheat-50 px-1.5 text-caption text-wheat-600">{tab.count}</span>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}