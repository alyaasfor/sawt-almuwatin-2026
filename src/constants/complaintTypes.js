// Complaint types — home page and new complaint form · Alia

import { Building2, Construction, Droplet, Ellipsis, Frame, Lightbulb, Recycle, Trees } from 'lucide-react'

export const COMPLAINT_TYPES = [
  { value: 'lighting', label: 'الإنارة', icon: Lightbulb },
  { value: 'roads', label: 'الطرق والحفر', icon: Construction },
  { value: 'cleaning', label: 'النظافة', icon: Recycle },
  { value: 'water', label: 'المياه والصرف', icon: Droplet },
  { value: 'parks', label: 'الحدائق', icon: Trees },
  { value: 'building', label: 'مخالفات البناء', icon: Building2 },
  { value: 'visual', label: 'التشوّه البصري', icon: Frame },
  { value: 'other', label: 'أخرى', icon: Ellipsis },
]

// Type key → Arabic label, e.g. roads → الطرق والحفر
export const TYPE_LABELS = Object.fromEntries(COMPLAINT_TYPES.map(({ value, label }) => [value, label]))