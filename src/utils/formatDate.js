// Milliseconds in one day
export const DAY = 24 * 60 * 60 * 1000

// Date without time, e.g. 24/10/2026
export const DATE_ONLY = { dateStyle: 'short' }

// Arabic date with Latin digits, e.g. 24/10/2026، 7:30 م
// The hidden RTL marks are removed so the digits keep the 24/10 order
export const formatDate = (iso, options = { dateStyle: 'short', timeStyle: 'short' }) =>
  new Date(iso).toLocaleString('ar-u-nu-latn', options).replaceAll('\u200f', '')

// Whole days from now to the date; negative when it has passed
export const daysLeft = (iso) => Math.ceil((new Date(iso) - Date.now()) / DAY)

// Same calendar day as today
export const isToday = (iso) => new Date(iso).toDateString() === new Date().toDateString()

// Short time for lists, e.g. «الآن», «منذ 10 د», «منذ ساعة», «أمس», «منذ 3 أيام», then the date
export function timeAgo(iso) {
  const minutes = Math.floor((Date.now() - new Date(iso)) / (60 * 1000))
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)
  // Also covers a date slightly in the future, e.g. a server clock a little ahead
  if (minutes < 1) return 'الآن'
  if (minutes < 60) return `منذ ${minutes} د`
  if (hours === 1) return 'منذ ساعة'
  if (hours === 2) return 'منذ ساعتين'
  if (hours < 24) return `منذ ${hours} س`
  if (days === 1) return 'أمس'
  if (days < 7) return `منذ ${daysText(days, 'يوم', 'يومين')}`
  return formatDate(iso, { day: '2-digit', month: '2-digit' })
}

// Arabic count of days; 1 and 2 change with the sentence, e.g. «يوم» or «متأخرة يومًا»
export function daysText(days, one = 'يوم', two = 'يومان') {
  if (days === 1) return one
  if (days === 2) return two
  if (days <= 10) return `${days} أيام`
  return `${days} يومًا`
}