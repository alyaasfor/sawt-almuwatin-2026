// K10 — Image upload with previews

import { useId, useState } from 'react'
import { ImageUp, X } from 'lucide-react'
import { Message } from './TextField'

export const IMAGE_TYPES = ['image/jpeg', 'image/png']
export const IMAGE_TYPE_ERROR = 'يُقبل JPG أو PNG فقط'
export const IMAGE_MAX_MB = 5
export const IMAGE_SIZE_ERROR = `حجم الصورة يجب ألا يزيد عن ${IMAGE_MAX_MB} ميغابايت`
const ZONE = 'flex min-h-28 flex-1 basis-56 cursor-pointer flex-col items-center justify-center gap-1 rounded-card border-2 border-dashed p-4 text-center text-table text-ink-2'

const isImage = (file) => IMAGE_TYPES.includes(file.type)
const isSmall = (file) => file.size <= IMAGE_MAX_MB * 1024 * 1024

// onChange(files) gives the page the chosen files, to send with the complaint later
// initial = files chosen before, e.g. when the citizen comes back to this step
export default function ImageUpload({ max = 5, initial = [], onChange }) {
  const id = useId()
  const [images, setImages] = useState(() => initial.map((file) => ({ file, url: URL.createObjectURL(file) }))) // [{ file, url }]
  const [error, setError] = useState('')
  const [dragging, setDragging] = useState(false)

  const update = (next) => {
    setImages(next)
    onChange?.(next.map((image) => image.file))
  }

  const add = (fileList) => {
    const files = [...fileList]
    const valid = files.filter((file) => isImage(file) && isSmall(file))
    const room = max - images.length

    if (files.some((file) => !isImage(file))) setError(IMAGE_TYPE_ERROR)
    else if (files.some((file) => !isSmall(file))) setError(IMAGE_SIZE_ERROR)
    else if (valid.length > room) setError(`الحد الأقصى ${max} صور`)
    else setError('')

    update([...images, ...valid.slice(0, room).map((file) => ({ file, url: URL.createObjectURL(file) }))])
  }

  const remove = (index) => {
    URL.revokeObjectURL(images[index].url)
    setError('')
    update(images.filter((_, i) => i !== index))
  }

  const handleDrop = (event) => {
    event.preventDefault()
    setDragging(false)
    add(event.dataTransfer.files)
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-3">
        {images.length < max && (
          <label
            onDragOver={(event) => {
              event.preventDefault()
              setDragging(true)
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            className={`${ZONE} ${dragging ? 'border-forest-500 bg-forest-50' : 'border-wheat-400 bg-wheat-50'}`}
          >
            <input
              type="file"
              accept={IMAGE_TYPES.join(',')}
              multiple
              aria-describedby={error ? `${id}-message` : undefined}
              onChange={(event) => {
                add(event.target.files)
                event.target.value = ''
              }}
              className="sr-only"
            />
            <ImageUp size={22} className="text-wheat-600" />
            <b className="font-medium text-ink">أرفق صورة للمشكلة</b>
            <span className="text-caption">
              JPG / PNG · حتى {IMAGE_MAX_MB} ميغابايت · حتى {max} صور
            </span>
          </label>
        )}

        {images.map(({ file, url }, index) => (
          <figure key={url} className="relative size-28 overflow-hidden rounded-card border border-img-border">
            <img src={url} alt={file.name} className="size-full object-cover" />
            <button
              type="button"
              onClick={() => remove(index)}
              aria-label={`حذف ${file.name}`}
              className="absolute end-1 top-1 flex size-6 items-center justify-center rounded-full border border-line bg-white text-umber-500"
            >
              <X size={14} />
            </button>
          </figure>
        ))}
      </div>

      {error && <Message id={`${id}-message`} state="error" text={error} />}
    </div>
  )
}