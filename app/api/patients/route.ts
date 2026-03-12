import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'
import type { Patient, ApiResponse } from '@/app/types'

// Cache the data in memory to avoid reading the file on every request
let cachedData: Patient[] | null = null

function loadData(): Patient[] {
  if (cachedData) return cachedData

  try {
    const filePath = path.join(process.cwd(), 'data', 'MOCK_DATA.json')
    const raw = fs.readFileSync(filePath, 'utf-8')
    cachedData = JSON.parse(raw) as Patient[]
    return cachedData
  } catch (error) {
    console.error('Failed to load patient data:', error)
    throw new Error('Could not load patient data')
  }
}

export async function GET(request: NextRequest): Promise<NextResponse<ApiResponse | { error: string }>> {
  try {
    const { searchParams } = new URL(request.url)

    // Pagination params
    const page = Math.max(1, parseInt(searchParams.get('page') ?? '1', 10))
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get('limit') ?? '10', 10)))

    // Search param
    const search = (searchParams.get('search') ?? '').trim().toLowerCase()

    // Filter params
    const medicalIssues = searchParams.getAll('medical_issue').map((v) => v.toLowerCase())
    const minAge = searchParams.get('min_age') ? parseInt(searchParams.get('min_age')!, 10) : null
    const maxAge = searchParams.get('max_age') ? parseInt(searchParams.get('max_age')!, 10) : null

    // Sort params
    const sortBy = (searchParams.get('sort_by') ?? 'patient_id') as keyof Patient
    const sortOrder = searchParams.get('sort_order') === 'desc' ? 'desc' : 'asc'

    let patients = loadData()

    // Apply search filter
    if (search) {
      patients = patients.filter((p) => {
        const contact = p.contact[0]
        return (
          p.patient_name.toLowerCase().includes(search) ||
          p.medical_issue.toLowerCase().includes(search) ||
          (contact?.address?.toLowerCase().includes(search) ?? false) ||
          (contact?.email?.toLowerCase().includes(search) ?? false) ||
          String(p.patient_id).includes(search)
        )
      })
    }

    // Apply medical issue filter
    if (medicalIssues.length > 0) {
      patients = patients.filter((p) =>
        medicalIssues.includes(p.medical_issue.toLowerCase())
      )
    }

    // Apply age range filter
    if (minAge !== null) {
      patients = patients.filter((p) => p.age >= minAge)
    }
    if (maxAge !== null) {
      patients = patients.filter((p) => p.age <= maxAge)
    }

    // Apply sorting
    patients = [...patients].sort((a, b) => {
      let aVal: string | number = a[sortBy] as string | number
      let bVal: string | number = b[sortBy] as string | number

      if (typeof aVal === 'string') aVal = aVal.toLowerCase()
      if (typeof bVal === 'string') bVal = bVal.toLowerCase()

      if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1
      if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1
      return 0
    })

    const total = patients.length
    const totalPages = Math.ceil(total / limit)
    const offset = (page - 1) * limit
    const paginated = patients.slice(offset, offset + limit)

    return NextResponse.json({
      data: paginated,
      total,
      page,
      limit,
      totalPages,
    })
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch patient data' },
      { status: 500 }
    )
  }
}
