// K17 — Pagination · Alia

const ELLIPSIS = '…'
const CELL = 'flex size-7 items-center justify-center rounded-tag border text-label'
const PLAIN = 'border-line bg-white text-ink'
const ACTIVE = 'border-forest-500 bg-forest-500 text-white'
const IDLE = `${PLAIN} enabled:hover:bg-forest-50 disabled:text-disabled-text`

// Page numbers to show, e.g. 1 2 3 … 12
function getPages(page, total) {
  const start = Math.max(1, Math.min(page - 1, total - 2))
  const end = Math.min(total, Math.max(page + 1, 3))
  const pages = []

  for (let n = 1; n <= total; n++) {
    if (n === 1 || n === total || (n >= start && n <= end)) pages.push(n)
    else if (pages.at(-1) !== ELLIPSIS) pages.push(ELLIPSIS)
  }
  return pages
}

// Single square button
function PageButton({ current, label, disabled, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      aria-current={current ? 'page' : undefined}
      className={`${CELL} ${current ? ACTIVE : IDLE}`}
    >
      {children}
    </button>
  )
}

// Controlled pagination: the page keeps the current number
export default function Pagination({ page, total, onChange }) {
  if (total <= 1) return null

  return (
    <nav aria-label="ترقيم الصفحات" className="flex items-center justify-center gap-1.5">
      <PageButton label="الصفحة السابقة" disabled={page === 1} onClick={() => onChange(page - 1)}>
        ›
      </PageButton>

      {getPages(page, total).map((item, index) =>
        item === ELLIPSIS ? (
          <span key={`gap-${index}`} className={`${CELL} ${PLAIN}`}>
            {ELLIPSIS}
          </span>
        ) : (
          <PageButton key={item} current={item === page} onClick={() => onChange(item)}>
            {item}
          </PageButton>
        ),
      )}

      <PageButton label="الصفحة التالية" disabled={page === total} onClick={() => onChange(page + 1)}>
        ‹
      </PageButton>
    </nav>
  )
}