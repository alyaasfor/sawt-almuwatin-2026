// Admin adds a staff account, or edits one (/:id/edit); the employee changes the first password after logging in

import { Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageHeader from '../../layouts/PageHeader'
import Card from '../../components/Card'
import TextField from '../../components/TextField'
import Button from '../../components/Button'
import { ACCOUNT_PAGES } from '../../constants/accounts'
import { PERSON_FIELDS } from '../../constants/accountFields'
import { DEMO_DEPARTMENTS } from '../../data/demoDepartments'
import { DEMO_USERS } from '../../data/demoUser'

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

// Name and national number stay as registered; only contact and work data change
const CONTACT_FIELDS = PERSON_FIELDS.filter(({ name }) => name === 'phone' || name === 'email')

// role = 'officer' | 'admin'
export default function AccountFormPage({ role }) {
  const navigate = useNavigate()
  const { id } = useParams()
  const [params] = useSearchParams()
  const { single, to } = ACCOUNT_PAGES[role]
  const account = DEMO_USERS.find((item) => item.id === id && item.role === role)

  // Edit link with an unknown number: back to the list
  if (id && !account) return <Navigate to={to} replace />

  const page = account
    ? {
        title: `تعديل بيانات ${account.name}`,
        subtitle: 'الاسم والرقم الوطني لا يتغيّران من هنا',
        back: `${to}/${account.id}`,
        fields: [...CONTACT_FIELDS, ...WORK_FIELDS[role]],
        submit: 'حفظ التعديلات',
      }
    : {
        title: `إضافة ${single}`,
        subtitle: 'أعطِ صاحب الحساب بريده وكلمة المرور الأولية ليدخل بهما',
        back: to,
        fields: [...PERSON_FIELDS, ...WORK_FIELDS[role], PASSWORD_FIELD],
        submit: 'إضافة الحساب',
      }

  // Demo: back where the admin came from; the real request goes through the service later
  const handleSubmit = (event) => {
    event.preventDefault()
    navigate(page.back)
  }

  return (
    <>
      <PageHeader
        title={page.title}
        subtitle={page.subtitle}
        actions={
          <Button to={page.back} variant="secondary">
            <ArrowRight size={18} />
            رجوع
          </Button>
        }
      />
      <Card>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid gap-3 sm:grid-cols-2">
            {page.fields.map((field) => (
              <TextField key={field.name} required defaultValue={account ? account[field.name] : (params.get(field.name) ?? undefined)} {...field} />
            ))}
          </div>
          <Button type="submit" className="self-start">
            {page.submit}
          </Button>
        </form>
      </Card>
    </>
  )
}
