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

// Statuses with no more work to do
export const DONE_STATUSES = ['resolved', 'closed', 'rejected']