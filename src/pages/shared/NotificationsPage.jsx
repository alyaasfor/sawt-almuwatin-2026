// 11 — Notifications for all roles: list, read state and channels

import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { CheckCheck } from 'lucide-react'
import PageHeader from '../../layouts/PageHeader'
import Card from '../../components/Card'
import Tabs from '../../components/Tabs'
import Button from '../../components/Button'
import NotificationList from '../../components/NotificationList'
import { Checkbox, Toggle } from '../../components/Choices'
import { ROLE_LINKS } from '../../constants/navigation'
import { isToday } from '../../utils/formatDate'

const CHANNELS = [
  { name: 'site', label: 'داخل المنصة' },
  { name: 'whatsapp', label: 'واتساب' },
]

// What differs per role
const ROLE_CONTENT = {
  citizen: {
    subtitle: 'كل التنبيهات المتعلقة بشكاواك',
    types: [
      { name: 'received', label: 'استلام الشكوى' },
      { name: 'progress', label: 'التحويل والتحديث' },
      { name: 'closed', label: 'الحل والإغلاق' },
    ],
  },
  officer: {
    subtitle: 'كل التنبيهات المتعلقة بالشكاوى المسندة إليك',
    types: [
      { name: 'assigned', label: 'إسناد شكوى جديدة' },
      { name: 'reminder', label: 'تذكير بتحديث الحالة' },
      { name: 'late', label: 'تجاوز المهلة' },
    ],
  },
  admin: {
    subtitle: 'كل التنبيهات المتعلقة بشكاوى البلدية',
    types: [
      { name: 'new', label: 'شكوى جديدة بانتظار الإسناد' },
      { name: 'returned', label: 'إعادة شكوى إلى الإدارة' },
      { name: 'late', label: 'تجاوز المهلة' },
      { name: 'awaiting_close', label: 'شكوى بانتظار الإغلاق' },
    ],
  },
}

export default function NotificationsPage() {
  const { user, notifications: items, setNotifications } = useOutletContext()
  const { subtitle, types } = ROLE_CONTENT[user.role]
  const [tab, setTab] = useState('all')

  const unread = items.filter((item) => item.unread)
  const tabs = [
    { value: 'all', label: 'الكل', count: items.length },
    { value: 'unread', label: 'غير المقروءة', count: unread.length },
  ]
  const empty = tab === 'unread' ? 'لا توجد إشعارات غير مقروءة' : 'لا توجد إشعارات بعد'
  const visible = (tab === 'unread' ? unread : items).map((item) => ({ ...item, to: `${ROLE_LINKS[user.role].complaints}/${item.complaintId}` }))
  const groups = [
    { title: 'اليوم', items: visible.filter((item) => isToday(item.createdAt)) },
    { title: 'سابقًا', items: visible.filter((item) => !isToday(item.createdAt)) },
  ].filter((group) => group.items.length > 0)

  const markAllRead = () => setNotifications(items.map((item) => ({ ...item, unread: false })))
  const markRead = (id) => setNotifications(items.map((item) => (item.id === id ? { ...item, unread: false } : item)))

  // Demo: the backend saves the preferences later
  const savePreferences = (event) => event.preventDefault()

  return (
    <>
      <PageHeader
        title="الإشعارات"
        subtitle={subtitle}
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
            {groups.length === 0 && <NotificationList items={[]} empty={empty} />}
            {groups.map((group) => (
              <section key={group.title} className="flex flex-col gap-1">
                <h2 className="text-label font-medium text-ink-2">{group.title}</h2>
                <NotificationList items={group.items} onOpen={markRead} />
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
            {types.map(({ name, label }) => (
              <Checkbox key={name} name={name} label={label} defaultChecked />
            ))}
            <Button type="submit">حفظ التفضيلات</Button>
          </form>
        </Card>
      </div>
    </>
  )
}