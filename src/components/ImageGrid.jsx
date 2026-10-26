// Complaint images; placeholders until real uploads arrive · Alia
export default function ImageGrid({ images }) {
  return (
    <div className="grid grid-cols-3 gap-3">
      {images.map((label) => (
        <div key={label} className="flex aspect-4/3 items-center justify-center rounded-card border border-img-border bg-img-1 p-2 text-center text-label text-ink-2">
          {label}
        </div>
      ))}
    </div>
  )
}