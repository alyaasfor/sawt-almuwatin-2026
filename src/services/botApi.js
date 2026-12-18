// Chat assistant — the data it reads; demo complaints now, the backend later

import { DEMO_COMPLAINTS } from '../data/demoComplaints'
import { DEMO_DEPARTMENTS } from '../data/demoDepartments'
import { WAITING_STATUSES, WORKING_STATUSES, isDone, isLate } from '../constants/statuses'
import { isToday } from '../utils/formatDate'

// Only what the home page tracking box shows; null when there is no such complaint
export async function trackComplaint(id) {
  const complaint = DEMO_COMPLAINTS.find((item) => item.id === id)
  if (!complaint) return null
  const { title, status, createdAt } = complaint
  return { id, title, status, createdAt }
}

// Citizen: their own complaints that are not finished
export async function getCitizenOpen(citizenId) {
  return DEMO_COMPLAINTS.filter((item) => item.citizenId === citizenId && !isDone(item)).map(({ id, title, status }) => ({ id, title, status }))
}

// Officer: their own complaints still in work, the nearest due date first
export async function getOfficerSummary(officerId) {
  const open = DEMO_COMPLAINTS.filter((item) => item.officerId === officerId && WORKING_STATUSES.includes(item.status)).toSorted(
    (a, b) => new Date(a.dueDate) - new Date(b.dueDate),
  )
  return {
    open: open.length,
    late: open.filter(isLate).length,
    first: open.slice(0, 3).map(({ id, title, dueDate }) => ({ id, title, dueDate })),
  }
}

// Admin: counts for the whole system today
export async function getAdminSummary() {
  return {
    newToday: DEMO_COMPLAINTS.filter((item) => isToday(item.createdAt)).length,
    waiting: DEMO_COMPLAINTS.filter((item) => WAITING_STATUSES.includes(item.status)).length,
    late: DEMO_COMPLAINTS.filter(isLate).length,
    appealsToday: DEMO_COMPLAINTS.flatMap((item) => item.appeals ?? []).filter((appeal) => isToday(appeal.time)).length,
    byDepartment: DEMO_DEPARTMENTS.map(({ id, name }) => ({
      name,
      open: DEMO_COMPLAINTS.filter((item) => item.departmentId === id && WORKING_STATUSES.includes(item.status)).length,
    })).filter(({ open }) => open > 0),
  }
}
