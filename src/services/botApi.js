// Chat assistant — the data it reads; demo complaints now, the backend later

import { DEMO_COMPLAINTS } from '../data/demoComplaints'

// Only what the home page tracking box shows; null when there is no such complaint
export async function trackComplaint(id) {
  const complaint = DEMO_COMPLAINTS.find((item) => item.id === id)
  if (!complaint) return null
  const { title, status, createdAt } = complaint
  return { id, title, status, createdAt }
}
