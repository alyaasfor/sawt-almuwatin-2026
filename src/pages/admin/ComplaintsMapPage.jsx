// Complaints map: every complaint on the map of Tadef; placeholder until the map is built

import PageHeader from '../../layouts/PageHeader'
import Card from '../../components/Card'
import MapPlaceholder from '../../components/MapPlaceholder'

export default function ComplaintsMapPage() {
  return (
    <>
      <PageHeader title="خريطة الشكاوى" subtitle="مواقع شكاوى البلدية على الخريطة" />

      <Card>
        <MapPlaceholder className="min-h-120 flex-1" />
      </Card>
    </>
  )
}
