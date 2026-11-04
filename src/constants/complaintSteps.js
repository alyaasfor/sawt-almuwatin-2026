import { CITIZEN_LINKS } from './navigation'

// Steps of the new complaint form, in order
export const COMPLAINT_STEPS = [
  { label: 'بيانات الشكوى', to: CITIZEN_LINKS.newComplaint },
  { label: 'تحديد الموقع', to: `${CITIZEN_LINKS.newComplaint}/location` },
  { label: 'المراجعة والإرسال', to: `${CITIZEN_LINKS.newComplaint}/review` },
]

// Confirmation after sending; not one of the form steps
export const COMPLAINT_SENT = `${CITIZEN_LINKS.newComplaint}/success`

// The only area the municipality serves
export const AREA = 'تادف'

// Area, street and the optional landmark, without empty parts
export const fullAddress = ({ street, landmark }) => [AREA, street, landmark].filter(Boolean).join('، ')
