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