// Patient data types

export interface PatientContact {
  address: string | null
  number: string | null
  email: string | null
}

export interface Patient {
  patient_id: number
  patient_name: string
  age: number
  photo_url: string | null
  contact: PatientContact[]
  medical_issue: string
}

export type ViewMode = 'table' | 'card'

export type SortField = 'patient_name' | 'age' | 'medical_issue' | 'patient_id'
export type SortOrder = 'asc' | 'desc'

export interface FilterState {
  medicalIssue: string[]
  ageRange: [number, number]
}

export interface PaginationState {
  page: number
  limit: number
  total: number
}

export interface ApiResponse {
  data: Patient[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface ApiError {
  error: string
  message: string
}
