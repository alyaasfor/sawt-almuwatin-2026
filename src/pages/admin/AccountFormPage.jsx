// Admin adds a staff account; the employee changes the first password after logging in

import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageHeader from '../../layouts/PageHeader'
import Card from '../../components/Card'
import TextField from '../../components/TextField'
import Button from '../../components/Button'
import { ACCOUNT_PAGES } from '../../constants/accounts'
import { PERSON_FIELDS } from '../../constants/accountFields'
import { DEMO_DEPARTMENTS } from '../../data/demoDepartments'

const JOB_TITLE = { name: 'jobTitle', label: 'المسمّى الوظيفي' }

// Work fields per kind: only officers belong to a department
const WORK_FIELDS = {
  officer: [
    {
      name: 'departmentId',
      label: 'القسم',
      as: 'select',
      options: [{ value: '', label: 'اختر القسم' }, ...DEMO_DEPARTMENTS.map(({ id, name }) => ({ value: id, label: name }))],
    },
    { ...JOB_TITLE, placeholder: 'مثل: مراقب أشغال' },
    { name: 'hireDate', label: 'تاريخ التعيين', type: 'date' },
  ],
  admin: [{ ...JOB_TITLE, placeholder: 'مثل: مدير النظام' }],
}

const PASSWORD_FIELD = { name: 'password', label: 'كلمة المرور الأولية', autoComplete: 'new-password', minLength: 8, placeholder: '8 أحرف على الأقل' }

// role = 'officer' | 'admin'
export default function AccountFormPage({ role }) {
  const navigate = useNavigate()
  const { single, to } = ACCOUNT_PAGES[role]
  const fields = [...PERSON_FIELDS, ...WORK_FIELDS[role], PASSWORD_FIELD]

  // Demo: back to the list; the real request goes through the service later
  const handleSubmit = (event) => {
    event.preventDefault()
    navigate(to)
  }

  return (
    <>
      <PageHeader
        title={`إضافة ${single}`}
        subtitle="أعطِ صاحب الحساب بريده وكلمة المرور الأولية ليدخل بهما"
        actions={
          <Button to={to} variant="secondary">
            <ArrowRight size={18} />
            العودة للقائمة
          </Button>
        }
      />
      <Card>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid gap-3 sm:grid-cols-2">
            {fields.map((field) => (
              <TextField key={field.name} required {...field} />
            ))}
          </div>
          <Button type="submit" className="self-start">
            إضافة الحساب
          </Button>
        </form>
      </Card>
    </>
  )
}
