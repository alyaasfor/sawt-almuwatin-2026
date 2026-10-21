// T1 / T3 — Logo placeholder (replaced by the final logo later) · Alia

export default function Logo({ colors = 'border-wheat-400 text-wheat-600' }) {
  return (
    <span className={`flex h-9 w-10 shrink-0 items-center justify-center rounded-btn border-[1.5px] border-dashed text-caption ${colors}`}>
      شعار
    </span>
  )
}