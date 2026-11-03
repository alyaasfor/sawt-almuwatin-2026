// Complaint priority keys (shared with the backend) and their Arabic names
// Keep highest first: the dropdown options and the sort below follow this order
export const PRIORITY_LABELS = {
  high: 'عالية',
  medium: 'متوسطة',
  normal: 'عادية',
}

// Dropdown options, highest first
export const PRIORITY_OPTIONS = Object.entries(PRIORITY_LABELS).map(([value, label]) => ({ value, label }))

// Sort rank: 0 for the highest
export const PRIORITY_ORDER = Object.fromEntries(Object.keys(PRIORITY_LABELS).map((key, index) => [key, index]))
