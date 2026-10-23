// K15 — Table · Alia

const CELL = 'px-3 text-start whitespace-nowrap'

// columns = [{ key, label, render? }]; render(row) draws a custom cell
export default function Table({ columns, rows, rowKey = 'id', empty = 'لا توجد بيانات' }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-table text-ink">
        <thead className="bg-wheat-50 text-label text-ink-2">
          <tr>
            {columns.map(({ key, label }) => (
              <th key={key} className={`h-10 font-medium ${CELL}`}>
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && (
            <tr>
              <td colSpan={columns.length} className="h-24 text-center text-ink-2">
                {empty}
              </td>
            </tr>
          )}
          {rows.map((row) => (
            <tr key={row[rowKey]} className="h-12 border-t border-line-2 hover:bg-unread">
              {columns.map(({ key, render }) => (
                <td key={key} className={CELL}>
                  {render ? render(row) : row[key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}