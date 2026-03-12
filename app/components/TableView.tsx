'use client'

import { ChevronRight, ArrowUp, ArrowDown, ChevronsUpDown } from 'lucide-react'
import type { Patient, SortField, SortOrder } from '@/app/types'
import Avatar from './Avatar'
import MedicalBadge from './MedicalBadge'

interface TableViewProps {
  patients: Patient[]
  isLoading: boolean
  sortBy: SortField
  sortOrder: SortOrder
  onToggleSort: (field: SortField) => void
}

interface Column {
  key: SortField | 'contact_address' | 'contact_number' | 'contact_email' | 'actions'
  label: string
  sortable?: SortField
  width?: string
}

const COLUMNS: Column[] = [
  { key: 'patient_id', label: 'ID', sortable: 'patient_id', width: 'w-24' },
  { key: 'patient_name', label: 'Name', sortable: 'patient_name', width: 'w-44' },
  { key: 'age', label: 'Age', sortable: 'age', width: 'w-16' },
  { key: 'medical_issue', label: 'Medical Issue', sortable: 'medical_issue', width: 'w-36' },
  { key: 'contact_address', label: 'Address', width: 'w-44' },
  { key: 'contact_number', label: 'Phone Number', width: 'w-36' },
  { key: 'contact_email', label: 'Email ID', width: '' },
  { key: 'actions', label: '', width: 'w-10' },
]

function SortIcon({ field, sortBy, sortOrder }: { field: SortField; sortBy: SortField; sortOrder: SortOrder }) {
  if (sortBy !== field) return <ChevronsUpDown className="w-3 h-3 text-gray-400" />
  if (sortOrder === 'asc') return <ArrowUp className="w-3 h-3 text-blue-600" />
  return <ArrowDown className="w-3 h-3 text-blue-600" />
}

export default function TableView({ patients, isLoading, sortBy, sortOrder, onToggleSort }: TableViewProps) {
  const formatId = (id: number) => `ID-${String(id).padStart(4, '0')}`

  if (isLoading) {
    return (
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              {COLUMNS.map((col) => (
                <th key={col.key} className={`text-left py-3 px-4 text-xs font-semibold text-gray-500 ${col.width}`}>
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 10 }).map((_, i) => (
              <tr key={i} className="border-b border-gray-50 animate-pulse">
                {COLUMNS.map((col) => (
                  <td key={col.key} className="py-3 px-4">
                    <div className="h-4 bg-gray-100 rounded w-3/4" />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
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
    <div className="overflow-x-auto">
      <table className="w-full min-w-[800px]">
        <thead>
          <tr className="border-b border-gray-100 bg-gray-50/50">
            {COLUMNS.map((col) => (
              <th
                key={col.key}
                className={`text-left py-3 px-4 text-xs font-semibold text-blue-700 ${col.width}`}
              >
                {col.sortable ? (
                  <button
                    onClick={() => onToggleSort(col.sortable!)}
                    className="flex items-center gap-1 hover:text-blue-900 transition-colors"
                  >
                    {col.label}
                    <SortIcon field={col.sortable} sortBy={sortBy} sortOrder={sortOrder} />
                  </button>
                ) : (
                  col.label
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {patients.map((patient) => {
            const contact = patient.contact[0] ?? {}
            return (
              <tr
                key={patient.patient_id}
                className="border-b border-gray-50 hover:bg-blue-50/30 transition-colors group"
              >
                {/* ID */}
                <td className="py-3 px-4 text-xs font-medium text-gray-500">
                  {formatId(patient.patient_id)}
                </td>

                {/* Name */}
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2.5">
                    <Avatar patientId={patient.patient_id} name={patient.patient_name} size="sm" />
                    <span className="text-sm font-medium text-gray-800 truncate">{patient.patient_name}</span>
                  </div>
                </td>

                {/* Age */}
                <td className="py-3 px-4 text-sm text-gray-700">{patient.age}</td>

                {/* Medical Issue */}
                <td className="py-3 px-4">
                  <MedicalBadge issue={patient.medical_issue} />
                </td>

                {/* Address */}
                <td className="py-3 px-4 text-xs text-gray-500">
                  {contact.address ?? <span className="text-gray-300">N/A</span>}
                </td>

                {/* Phone */}
                <td className="py-3 px-4 text-xs text-gray-500">
                  {contact.number ?? <span className="text-gray-300">N/A</span>}
                </td>

                {/* Email */}
                <td className="py-3 px-4 text-xs text-gray-500 truncate max-w-[200px]">
                  {contact.email ?? <span className="text-gray-300">N/A</span>}
                </td>

                {/* Arrow */}
                <td className="py-3 px-4">
                  <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-blue-400 transition-colors" />
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
