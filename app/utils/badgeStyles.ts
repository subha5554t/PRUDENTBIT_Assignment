// Maps medical issue names to badge styles matching the Figma design

export interface BadgeStyle {
  bg: string
  text: string
  dot: string
  label: string
}

const ISSUE_STYLES: Record<string, BadgeStyle> = {
  'fever': {
    bg: 'bg-red-100',
    text: 'text-red-700',
    dot: 'bg-red-500',
    label: 'Fever',
  },
  'headache': {
    bg: 'bg-amber-100',
    text: 'text-amber-700',
    dot: 'bg-amber-500',
    label: 'Headache',
  },
  'sore throat': {
    bg: 'bg-purple-100',
    text: 'text-purple-700',
    dot: 'bg-purple-500',
    label: 'Sore throat',
  },
  'sprained ankle': {
    bg: 'bg-orange-100',
    text: 'text-orange-700',
    dot: 'bg-orange-500',
    label: 'Sprained ankle',
  },
  'rash': {
    bg: 'bg-pink-100',
    text: 'text-pink-700',
    dot: 'bg-pink-500',
    label: 'Rash',
  },
  'ear infection': {
    bg: 'bg-teal-100',
    text: 'text-teal-700',
    dot: 'bg-teal-500',
    label: 'Ear infection',
  },
  'sinusitis': {
    bg: 'bg-gray-200',
    text: 'text-gray-700',
    dot: 'bg-gray-500',
    label: 'Sinusitis',
  },
  'allergic reaction': {
    bg: 'bg-yellow-100',
    text: 'text-yellow-700',
    dot: 'bg-yellow-500',
    label: 'Allergic reaction',
  },
  'stomach ache': {
    bg: 'bg-lime-100',
    text: 'text-lime-700',
    dot: 'bg-lime-500',
    label: 'Stomach ache',
  },
  'migraine': {
    bg: 'bg-indigo-100',
    text: 'text-indigo-700',
    dot: 'bg-indigo-500',
    label: 'Migraine',
  },
  'fracture': {
    bg: 'bg-blue-100',
    text: 'text-blue-700',
    dot: 'bg-blue-500',
    label: 'Fracture',
  },
}

const DEFAULT_STYLE: BadgeStyle = {
  bg: 'bg-gray-100',
  text: 'text-gray-600',
  dot: 'bg-gray-400',
  label: '',
}

export function getBadgeStyle(issue: string): BadgeStyle {
  const key = issue.toLowerCase().trim()
  const style = ISSUE_STYLES[key] ?? DEFAULT_STYLE
  return {
    ...style,
    label: style.label || issue.charAt(0).toUpperCase() + issue.slice(1),
  }
}

export const ALL_MEDICAL_ISSUES = Object.keys(ISSUE_STYLES).map((key) => ({
  value: key,
  label: ISSUE_STYLES[key].label,
  style: ISSUE_STYLES[key],
}))
