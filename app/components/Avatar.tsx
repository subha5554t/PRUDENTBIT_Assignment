'use client'

import { useState } from 'react'

interface AvatarProps {
  patientId: number
  name: string
  size?: 'sm' | 'md' | 'lg'
}

const sizeMap = {
  sm: 'w-7 h-7 text-xs',
  md: 'w-9 h-9 text-sm',
  lg: 'w-14 h-14 text-base',
}

function getAvatarColor(name: string): string {
  const colors = [
    'bg-blue-400', 'bg-purple-400', 'bg-green-400', 'bg-pink-400',
    'bg-orange-400', 'bg-teal-400', 'bg-indigo-400', 'bg-rose-400',
  ]
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash)
  }
  return colors[Math.abs(hash) % colors.length]
}

function getInitials(name: string): string {
  const parts = name.trim().split(' ')
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase()
  return name.slice(0, 2).toUpperCase()
}

// pravatar.cc provides 70 real face photos — cycle using patient ID as seed
function getPravatarUrl(patientId: number): string {
  const imgIndex = (patientId % 70) + 1
  return `https://i.pravatar.cc/150?img=${imgIndex}`
}

export default function Avatar({ patientId, name, size = 'md' }: AvatarProps) {
  const [imgError, setImgError] = useState(false)
  const sizeClass = sizeMap[size]
  const photoUrl = getPravatarUrl(patientId)

  if (!imgError) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={photoUrl}
        alt={name}
        className={`${sizeClass} rounded-full object-cover flex-shrink-0 bg-gray-100`}
        onError={() => setImgError(true)}
      />
    )
  }

  // Fallback: colored initials
  const color = getAvatarColor(name)
  return (
    <div className={`${sizeClass} ${color} rounded-full flex items-center justify-center flex-shrink-0 text-white font-semibold`}>
      {getInitials(name)}
    </div>
  )
}
