// Appeals on a closed complaint: how long the citizen has, and how many times

import { DAY } from '../utils/formatDate'

export const APPEAL_DAYS = 15
export const MAX_APPEALS = 2

// Whole days left to appeal; 0 or less = the window is over
export const appealDaysLeft = ({ closedAt }) => (closedAt ? APPEAL_DAYS - Math.floor((Date.now() - new Date(closedAt)) / DAY) : 0)

// Why the citizen cannot appeal now, or '' when they can
export function appealBlock(complaint) {
  if (complaint.appeals.length >= MAX_APPEALS) return 'استُنفد الاعتراضان المسموح بهما على هذه الشكوى.'
  if (appealDaysLeft(complaint) <= 0) return `انتهت مهلة الاعتراض، فهو يُقبل خلال ${APPEAL_DAYS} يومًا من إغلاق الشكوى.`
  return ''
}
