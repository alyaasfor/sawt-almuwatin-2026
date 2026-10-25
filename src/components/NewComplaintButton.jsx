// «تقديم شكوى جديدة» button for page headers · Alia

import { Plus } from 'lucide-react'
import Button from './Button'
import { COMPLAINT_STEPS } from '../constants/complaintSteps'

export default function NewComplaintButton() {
  return (
    <Button to={COMPLAINT_STEPS[0].to}>
      <Plus size={18} />
      تقديم شكوى جديدة
    </Button>
  )
}