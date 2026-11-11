// Where the complaint is: the GPS point with a map link, or the citizen's own description

export default function ComplaintLocation({ method, coords, placeDescription }) {
  if (method !== 'gps') return placeDescription

  return (
    <a
      href={`https://www.google.com/maps?q=${coords.lat},${coords.lng}`}
      target="_blank"
      rel="noreferrer"
      className="text-forest-500 underline hover:text-forest-700"
    >
      موقع محدد بالـ GPS — عرض على الخريطة
    </a>
  )
}
