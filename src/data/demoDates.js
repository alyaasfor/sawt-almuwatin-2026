import { DAY } from '../utils/formatDate'

// Dates counted from now, so the demo never goes stale
export const inDays = (days) => new Date(Date.now() + days * DAY).toISOString()
export const minutesAgo = (minutes) => new Date(Date.now() - minutes * 60 * 1000).toISOString()
