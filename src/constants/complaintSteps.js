import { CITIZEN_LINKS } from './navigation'

// Steps of the new complaint form, in order
export const COMPLAINT_STEPS = [
  { label: 'بيانات الشكوى', to: CITIZEN_LINKS.newComplaint },
  { label: 'تحديد الموقع', to: `${CITIZEN_LINKS.newComplaint}/location` },
  { label: 'المراجعة والإرسال', to: `${CITIZEN_LINKS.newComplaint}/success` },
]