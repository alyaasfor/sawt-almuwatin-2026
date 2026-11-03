import { DEMO_ASSIGNED } from './demoAssigned'

// New complaints not assigned yet, so they have no officer and no due date
const WAITING = [
  { id: 'CMP-004858', title: 'عمود إنارة مائل', street: 'حي البساتين', priority: 'high', status: 'received' },
  { id: 'CMP-004855', title: 'تسرّب مياه من الشبكة', street: 'شارع السوق', priority: 'high', status: 'received' },
  { id: 'CMP-004849', title: 'حاوية نفايات ممتلئة', street: 'شارع الجامع', priority: 'medium', status: 'review' },
]

// Demo data — every complaint in the municipality, loaded from the backend later
export const DEMO_ALL_COMPLAINTS = [...WAITING, ...DEMO_ASSIGNED]
