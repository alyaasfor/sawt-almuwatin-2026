// Not found: shown for any unknown link

import { useNavigate } from 'react-router-dom'
import Button from '../../components/Button'
import { RULE } from '../../components/styles'
import { CONTAINER } from '../../layouts/container'

export default function NotFoundPage() {
  const navigate = useNavigate()
  // React Router counts the pages visited inside the site; 0 = the visitor opened this link first (e.g. from a shared link)
  const canGoBack = window.history.state?.idx > 0

  return (
    <section className={`flex flex-1 flex-col items-center justify-center py-20 text-center ${CONTAINER}`}>
      <title>الصفحة غير موجودة</title>
      <p dir="ltr" className="text-giant font-bold text-forest-700">
        4<span className="text-wheat-400">0</span>4
      </p>
      <span className={`my-6 w-14 ${RULE}`} />
      <h1 className="text-h1 font-bold text-forest-700 md:text-section">عذرًا، هذه الصفحة غير موجودة</h1>
      <p className="mt-2 text-body-lg text-ink-2">ربما نُقلت أو حُذفت، أو أن الرابط غير صحيح.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button to="/" size="xl">
          العودة للصفحة الرئيسية
        </Button>
        {canGoBack && (
          <Button variant="secondary" size="xl" onClick={() => navigate(-1)}>
            الصفحة السابقة
          </Button>
        )}
      </div>
    </section>
  )
}
