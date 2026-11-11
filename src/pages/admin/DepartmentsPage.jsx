// 21 — Departments and officers: each department, its officers and its open complaints

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Building2, Plus } from 'lucide-react'
import PageHeader from '../../layouts/PageHeader'
import Card from '../../components/Card'
import Button from '../../components/Button'
import Alert from '../../components/Alert'
import TextField from '../../components/TextField'
import { COMPLAINT_TYPES } from '../../constants/complaintTypes'
import { ADMIN_LINKS } from '../../constants/navigation'
import { isDone, isLate } from '../../constants/statuses'
import { DEMO_COMPLAINTS } from '../../data/demoComplaints'
import { DEMO_DEPARTMENTS } from '../../data/demoDepartments'
import { DEMO_OFFICERS } from '../../data/demoUser'

// A department uses the icon of its complaint type; a new one gets a building
const ICONS = Object.fromEntries(COMPLAINT_TYPES.map(({ value, icon }) => [value, icon]))

const CHIP = 'rounded-full px-3 py-1 text-label'

export default function DepartmentsPage() {
  const [departments, setDepartments] = useState(DEMO_DEPARTMENTS)
  // null = form closed, {} = new department, a department = editing it
  const [editing, setEditing] = useState(null)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')

  const open = DEMO_COMPLAINTS.filter((complaint) => !isDone(complaint))

  // Shown at once; sent to the backend later
  const save = (event) => {
    event.preventDefault()
    const name = new FormData(event.currentTarget).get('name').trim()
    if (!name) return
    if (departments.some((department) => department.name === name && department.id !== editing.id)) return setError('يوجد قسم بهذا الاسم')

    if (editing.id) {
      setDepartments(departments.map((department) => (department.id === editing.id ? { ...department, name } : department)))
      setNotice(`حُفظ تعديل «${name}».`)
    } else {
      setDepartments([...departments, { id: `dep-${Date.now()}`, name }])
      setNotice(`أُضيف «${name}».`)
    }
    close()
  }

  const close = () => {
    setEditing(null)
    setError('')
  }

  return (
    <>
      <PageHeader
        title="الأقسام والمسؤولون"
        subtitle={`${departments.length} أقسام — ${DEMO_OFFICERS.length} مسؤولين`}
        actions={
          <Button onClick={() => setEditing({})}>
            <Plus size={18} />
            إضافة قسم
          </Button>
        }
      />
      {notice && <Alert type="success">{notice}</Alert>}
      {editing && (
        <Card title={editing.id ? 'تعديل القسم' : 'إضافة قسم جديد'}>
          <form key={editing.id ?? 'new'} onSubmit={save} onChange={() => setError('')} className="flex flex-wrap items-end gap-2">
            <TextField name="name" label="اسم القسم" defaultValue={editing.name} placeholder="مثال: قسم الصيانة العامة" error={error} required className="min-w-64 flex-1" />
            <Button type="submit">حفظ</Button>
            <Button variant="secondary" onClick={close}>
              إلغاء
            </Button>
          </form>
        </Card>
      )}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {departments.map((department) => (
          <DepartmentCard
            key={department.id}
            department={department}
            complaints={open.filter(({ departmentId }) => departmentId === department.id)}
            onEdit={() => setEditing(department)}
          />
        ))}
      </div>
    </>
  )
}

// Icon and name, its officers, then its open and late complaints
function DepartmentCard({ department, complaints, onEdit }) {
  const Icon = ICONS[department.id] ?? Building2
  const officers = DEMO_OFFICERS.filter(({ departmentId }) => departmentId === department.id)
  const late = complaints.filter(isLate).length

  return (
    <Card
      title={
        <span className="flex items-center gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-icon bg-forest-50 text-forest-700">
            <Icon size={22} />
          </span>
          {department.name}
        </span>
      }
      action={
        <Button variant="secondary" size="sm" onClick={onEdit}>
          تعديل
        </Button>
      }
    >
      {officers.length > 0 ? (
        <ul className="flex flex-col gap-1.5 text-body">
          {officers.map(({ id, name }) => (
            <li key={id}>
              <Link to={`${ADMIN_LINKS.officers}/${id}`} className="text-ink hover:text-forest-700 hover:underline">
                {name}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-body text-umber-500">لا يوجد مسؤول — لا يمكن إسناد شكاوى لهذا القسم</p>
      )}
      <Button to={`${ADMIN_LINKS.officers}/new?departmentId=${department.id}`} variant="link" className="self-start">
        <Plus size={16} />
        إضافة موظف للقسم
      </Button>
      <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-line-2 pt-3">
        <span className={`${CHIP} bg-page text-ink-2`}>{officers.length} مسؤول</span>
        <span className={`${CHIP} bg-page text-ink-2`}>{complaints.length} شكوى مفتوحة</span>
        {late > 0 && <span className={`${CHIP} bg-umber-50 text-umber-500`}>{late} متأخرة</span>}
        {/* No link to an empty list */}
        {complaints.length > 0 && (
          <Button to={`${ADMIN_LINKS.complaints}?department=${department.id}`} variant="link" className="ms-auto">
            عرض الشكاوى
          </Button>
        )}
      </div>
    </Card>
  )
}
