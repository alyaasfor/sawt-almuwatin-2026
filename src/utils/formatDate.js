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


// Arabic count of days; 1 and 2 change with the sentence, e.g. «يوم» or «متأخرة يومًا»
export function daysText(days, one = 'يوم', two = 'يومان') {
  if (days === 1) return one
  if (days === 2) return two
  if (days <= 10) return `${days} أيام`
  return `${days} يومًا`
}