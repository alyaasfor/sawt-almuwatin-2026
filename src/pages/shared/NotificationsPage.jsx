// 11 — Notifications for all roles: list and read state

import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { CheckCheck } from 'lucide-react'
import PageHeader from '../../layouts/PageHeader'
import Card from '../../components/Card'
import Tabs from '../../components/Tabs'
import Button from '../../components/Button'
import NotificationList from '../../components/NotificationList'
import { ROLE_LINKS } from '../../constants/navigation'
import { isToday } from '../../utils/formatDate'

const SUBTITLES = {
  citizen: 'كل التنبيهات المتعلقة بشكاواك',
  officer: 'كل التنبيهات المتعلقة بالشكاوى المسندة إليك',
  admin: 'كل التنبيهات المتعلقة بشكاوى البلدية',
}

export default function NotificationsPage() {
  const { user, notifications: items, setNotifications } = useOutletContext()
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

  return (
    <>
      <PageHeader
        title="الإشعارات"
        subtitle={SUBTITLES[user.role]}
        actions={
          <Button variant="secondary" onClick={markAllRead} disabled={unread.length === 0}>
            <CheckCheck size={16} />
            تعليم الكل كمقروء
          </Button>
        }
      />
      <Tabs tabs={tabs} value={tab} onChange={setTab} />
      <Card>
        {groups.length === 0 && <NotificationList items={[]} empty={empty} />}
        {groups.map((group) => (
          <section key={group.title} className="flex flex-col gap-1">
            <h2 className="text-label font-medium text-ink-2">{group.title}</h2>
            <NotificationList items={group.items} onOpen={markRead} />
          </section>
        ))}
      </Card>
    </>
  )
}