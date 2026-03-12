'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import type { Patient, ApiResponse, SortField, SortOrder } from '@/app/types'

interface UsePatientDataOptions {
  initialPage?: number
  initialLimit?: number
}

interface UsePatientDataReturn {
  patients: Patient[]
  total: number
  totalPages: number
  page: number
  limit: number
  search: string
  medicalIssueFilter: string[]
  sortBy: SortField
  sortOrder: SortOrder
  isLoading: boolean
  error: string | null
  setPage: (page: number) => void
  setSearch: (search: string) => void
  setMedicalIssueFilter: (issues: string[]) => void
  setSortBy: (field: SortField) => void
  setSortOrder: (order: SortOrder) => void
  toggleSort: (field: SortField) => void
  refetch: () => void
}

export function usePatientData(options: UsePatientDataOptions = {}): UsePatientDataReturn {
  const { initialPage = 1, initialLimit = 10 } = options

  const [patients, setPatients] = useState<Patient[]>([])
  const [total, setTotal] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [page, setPage] = useState(initialPage)
  const [limit] = useState(initialLimit)
  const [search, setSearchRaw] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [medicalIssueFilter, setMedicalIssueFilter] = useState<string[]>([])
  const [sortBy, setSortBy] = useState<SortField>('patient_id')
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [fetchTrigger, setFetchTrigger] = useState(0)

  const debounceTimer = useRef<NodeJS.Timeout | null>(null)

  // Debounced search
  const setSearch = useCallback((value: string) => {
    setSearchRaw(value)
    if (debounceTimer.current) clearTimeout(debounceTimer.current)
    debounceTimer.current = setTimeout(() => {
      setDebouncedSearch(value)
      setPage(1) // Reset to page 1 on search
    }, 400)
  }, [])

  const handleSetPage = useCallback((p: number) => setPage(p), [])

  const handleSetMedicalIssueFilter = useCallback((issues: string[]) => {
    setMedicalIssueFilter(issues)
    setPage(1)
  }, [])

  const handleSetSortBy = useCallback((field: SortField) => {
    setSortBy(field)
    setPage(1)
  }, [])

  const toggleSort = useCallback((field: SortField) => {
    if (sortBy === field) {
      setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortBy(field)
      setSortOrder('asc')
    }
    setPage(1)
  }, [sortBy])

  const refetch = useCallback(() => setFetchTrigger((t) => t + 1), [])

  useEffect(() => {
    const controller = new AbortController()

    const fetchData = async () => {
      setIsLoading(true)
      setError(null)

      try {
        const params = new URLSearchParams({
          page: String(page),
          limit: String(limit),
          sort_by: sortBy,
          sort_order: sortOrder,
        })

        if (debouncedSearch) params.set('search', debouncedSearch)
        medicalIssueFilter.forEach((issue) => params.append('medical_issue', issue))

        const res = await fetch(`/api/patients?${params.toString()}`, {
          signal: controller.signal,
        })

        if (!res.ok) throw new Error(`HTTP error ${res.status}`)

        const json: ApiResponse = await res.json()
        setPatients(json.data)
        setTotal(json.total)
        setTotalPages(json.totalPages)
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setError('Failed to load patient data. Please try again.')
        }
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
    return () => controller.abort()
  }, [page, limit, debouncedSearch, medicalIssueFilter, sortBy, sortOrder, fetchTrigger])

  return {
    patients,
    total,
    totalPages,
    page,
    limit,
    search,
    medicalIssueFilter,
    sortBy,
    sortOrder,
    isLoading,
    error,
    setPage: handleSetPage,
    setSearch,
    setMedicalIssueFilter: handleSetMedicalIssueFilter,
    setSortBy: handleSetSortBy,
    setSortOrder,
    toggleSort,
    refetch,
  }
}
