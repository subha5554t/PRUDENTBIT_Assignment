'use client'

import { MapPin, Phone, Mail } from 'lucide-react'
import type { Patient } from '@/app/types'
import Avatar from './Avatar'
import MedicalBadge from './MedicalBadge'
import { getBadgeStyle } from '@/app/utils/badgeStyles'

interface CardViewProps {
  patients: Patient[]
  isLoading: boolean
}

function getAgeBadgeColor(age: number): string {
  if (age < 18) return 'bg-green-500'
  if (age < 40) return 'bg-blue-500'
  if (age < 60) return 'bg-amber-500'
  return 'bg-purple-500'
}

function PatientCard({ patient }: { patient: Patient }) {
  const contact = patient.contact[0] ?? {}
  const formatId = (id: number) => `ID-${String(id).padStart(4, '0')}`
  const ageBadgeColor = getAgeBadgeColor(patient.age)
  const issueStyle = getBadgeStyle(patient.medical_issue)

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col">
      {/* Card Header with gradient */}
      <div className={`relative px-3 pt-3 pb-3 ${issueStyle.bg}`}>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <Avatar patientId={patient.patient_id} name={patient.patient_name} size="md" />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-gray-800 leading-tight truncate">{patient.patient_name}</p>
              <p className="text-[10px] text-gray-500 mt-0.5">{formatId(patient.patient_id)}</p>
            </div>
          </div>
          <span className={`flex-shrink-0 text-[10px] font-bold text-white ${ageBadgeColor} px-2 py-0.5 rounded-full`}>
            Age {patient.age}
          </span>
        </div>

        <div className="mt-2">
          <MedicalBadge issue={patient.medical_issue} />
        </div>
      </div>

      {/* Card Body */}
      <div className="px-3 py-3 space-y-2 flex-1 bg-white">
        <div className="flex items-start gap-2 min-h-[20px]">
          <MapPin className="w-3 h-3 text-gray-400 flex-shrink-0 mt-0.5" />
          <span className="text-[11px] text-gray-500 leading-tight">
            {contact.address ?? <span className="text-gray-300">N/A</span>}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Phone className="w-3 h-3 text-gray-400 flex-shrink-0" />
          <span className="text-[11px] text-gray-500">
            {contact.number ?? <span className="text-gray-300">N/A</span>}
          </span>
        </div>

        <div className="flex items-start gap-2">
          <Mail className="w-3 h-3 text-gray-400 flex-shrink-0 mt-0.5" />
          <span className="text-[11px] text-gray-500 truncate">
            {contact.email ?? <span className="text-gray-300">N/A</span>}
          </span>
        </div>
      </div>
    </div>
  )
}

function SkeletonCard() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden animate-pulse">
      <div className="bg-gray-100 px-3 pt-3 pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-gray-200" />
            <div>
              <div className="h-3 bg-gray-200 rounded w-24 mb-1" />
              <div className="h-2.5 bg-gray-200 rounded w-16" />
            </div>
          </div>
          <div className="h-5 w-14 bg-gray-200 rounded-full" />
        </div>
        <div className="mt-2 h-6 bg-gray-200 rounded w-24" />
      </div>
      <div className="px-3 py-3 space-y-2">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-3 bg-gray-100 rounded w-full" />
        ))}
      </div>
    </div>
  )
}

export default function CardView({ patients, isLoading }: CardViewProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 p-1">
        {Array.from({ length: 8 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    )
  }

  if (patients.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <p className="text-sm">No patients found</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 p-1">
      {patients.map((patient) => (
        <PatientCard key={patient.patient_id} patient={patient} />
      ))}
    </div>
  )
}
