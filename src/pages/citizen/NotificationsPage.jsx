// 11 — Citizen notifications: list, read state and channels · Alia

import { useState } from 'react'
import { CheckCheck } from 'lucide-react'
import PageHeader from '../../layouts/PageHeader'
import Card from '../../components/Card'
import Tabs from '../../components/Tabs'
import Button from '../../components/Button'
import NotificationList from '../../components/NotificationList'
import { Checkbox, Toggle } from '../../components/Choices'
import { CITIZEN_LINKS } from '../../constants/navigation'
import { DEMO_NOTIFICATIONS } from '../../data/demoNotifications'

const CHANNELS = [
  { name: 'site', label: 'داخل المنصة' },
  { name: 'whatsapp', label: 'واتساب' },
]
const TYPES = [
  { name: 'received', label: 'استلام الشكوى' },
  { name: 'progress', label: 'التحويل والتحديث' },
  { name: 'closed', label: 'الحل والإغلاق' },
]

export default function NotificationsPage() {
  const [items, setItems] = useState(DEMO_NOTIFICATIONS)
  const [tab, setTab] = useState('all')

  const unread = items.filter((item) => item.unread)
  const tabs = [
    { value: 'all', label: 'الكل', count: items.length },
    { value: 'unread', label: 'غير المقروءة', count: unread.length },
  ]
  const visible = (tab === 'unread' ? unread : items).map((item) => ({ ...item, to: `${CITIZEN_LINKS.complaints}/${item.complaintId}` }))
  const groups = [
    { title: 'اليوم', items: visible.filter((item) => item.today) },
    { title: 'سابقًا', items: visible.filter((item) => !item.today) },
  ].filter((group) => group.items.length > 0)

  const markAllRead = () => setItems(items.map((item) => ({ ...item, unread: false })))

  // Demo: the backend saves the preferences later
  const savePreferences = (event) => event.preventDefault()

  return (
    <>
      <PageHeader
        title="الإشعارات"
        subtitle="كل التنبيهات المتعلقة بشكاواك"
        actions={
          <Button variant="secondary" onClick={markAllRead} disabled={unread.length === 0}>
            <CheckCheck size={16} />
            تعليم الكل كمقروء
          </Button>
        }
      />

      <Tabs tabs={tabs} value={tab} onChange={setTab} />

      <div className="grid items-start gap-4 lg:grid-cols-3">
        <div className="min-w-0 lg:col-span-2">
          <Card>
            {groups.length === 0 && <NotificationList items={[]} empty="لا توجد إشعارات غير مقروءة" />}
            {groups.map((group) => (
              <section key={group.title} className="flex flex-col gap-1">
                <h2 className="text-label font-medium text-ink-2">{group.title}</h2>
                <NotificationList items={group.items} />
              </section>
            ))}
          </Card>
        </div>

        <Card title="تفضيلات الإشعارات">
          <form onSubmit={savePreferences} className="flex flex-col gap-3">
            {CHANNELS.map(({ name, label }) => (
              <Toggle key={name} name={name} label={label} defaultChecked />
            ))}
            <hr className="border-line-2" />
            {TYPES.map(({ name, label }) => (
              <Checkbox key={name} name={name} label={label} defaultChecked />
            ))}
            <Button type="submit">حفظ التفضيلات</Button>
          </form>
        </Card>
      </div>
    </>
  )
}