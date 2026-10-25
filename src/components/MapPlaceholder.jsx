// Map placeholder until the map component is built · Alia

import { MapPin } from 'lucide-react'

// className sets the size, e.g. «h-40»
export default function MapPlaceholder({ className = '' }) {
  return (
    <div className={`flex flex-col items-center justify-center gap-2 rounded-card border border-line bg-map-ground text-map-label ${className}`}>
      <MapPin size={32} />
      <span className="text-table">الخريطة — قريبًا</span>
    </div>
  )
}