import { getBadgeStyle } from '@/app/utils/badgeStyles'

interface MedicalBadgeProps {
  issue: string
}

export default function MedicalBadge({ issue }: MedicalBadgeProps) {
  const style = getBadgeStyle(issue)

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium ${style.bg} ${style.text} whitespace-nowrap`}
    >
      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${style.dot}`} />
      {style.label}
    </span>
  )
}
