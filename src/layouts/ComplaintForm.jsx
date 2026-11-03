// Shared frame of the complaint steps: header, stepper and action bar

import { useLocation } from 'react-router-dom'
import PageHeader from './PageHeader'
import Card from '../components/Card'
import Stepper from '../components/Stepper'
import Button from '../components/Button'
import { COMPLAINT_STEPS } from '../constants/complaintSteps'
import { CITIZEN_LINKS } from '../constants/navigation'

const LABELS = COMPLAINT_STEPS.map(({ label }) => label)

// step = index of this step; onSubmit(data) runs after the browser checks required fields
// submitLabel replaces «التالي: …» on the last form step
export default function ComplaintForm({ step, title, subtitle, submitLabel, onSubmit, children }) {
  // Everything entered so far; «السابق» carries it back so the previous step shows it again
  const { state } = useLocation()
  const previous = COMPLAINT_STEPS[step - 1]
  const next = COMPLAINT_STEPS[step + 1]

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit?.(Object.fromEntries(new FormData(event.target)))
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <PageHeader title={title} subtitle={subtitle} />

      <Card>
        <Stepper steps={LABELS} current={step} />
      </Card>

      {children}

      <Card>
        <div className="flex flex-wrap items-center gap-3">
          {previous ? (
            <Button to={previous.to} state={state} variant="secondary">
              السابق
            </Button>
          ) : (
            <Button to={CITIZEN_LINKS.dashboard} variant="link">
              إلغاء
            </Button>
          )}
          <Button type="submit" className="ms-auto">
            {submitLabel ?? `التالي: ${next.label}`}
          </Button>
        </div>
      </Card>
    </form>
  )
}