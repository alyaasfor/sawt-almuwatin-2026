import { daysLeft } from '../utils/formatDate'

// Complaint status keys (shared with the backend) and their Arabic names
export const STATUS_LABELS = {
  received: 'تم الاستلام',
  review: 'قيد المراجعة',
  assigned: 'تم التحويل',
  in_progress: 'قيد المعالجة',
  resolved: 'تم الحل',
  closed: 'مغلقة',
  rejected: 'مرفوضة',
}

// Before a complaint is assigned to a department
export const WAITING_STATUSES = ['received', 'review']

// With a department, work not finished yet
export const WORKING_STATUSES = ['assigned', 'in_progress']

// Statuses with no more work to do
export const DONE_STATUSES = ['resolved', 'closed', 'rejected']

// Fixed: solved by the department, or confirmed and closed by the admin
export const SOLVED_STATUSES = ['resolved', 'closed']

export const isDone = ({ status }) => DONE_STATUSES.includes(status)

// Count per status for charts, without empty statuses
export const countByStatus = (complaints) =>
  Object.keys(STATUS_LABELS)
    .map((status) => ({ label: STATUS_LABELS[status], value: complaints.filter((complaint) => complaint.status === status).length }))
    .filter(({ value }) => value > 0)

// Open complaint past its due date; one with no due date yet is never late
export const isLate = (complaint) => Boolean(complaint.dueDate) && !isDone(complaint) && daysLeft(complaint.dueDate) < 0
