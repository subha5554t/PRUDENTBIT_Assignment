'use client'

import { useState, useRef, useCallback } from 'react'
import {
  Search, SlidersHorizontal, X, ChevronDown,
  FileText, Download, LayoutGrid, Table2
} from 'lucide-react'
import type { ViewMode, SortField, SortOrder } from '@/app/types'
import { usePatientData } from '@/app/hooks/usePatientData'
import { getBadgeStyle, ALL_MEDICAL_ISSUES } from '@/app/utils/badgeStyles'
import TableView from './TableView'
import CardView from './CardView'
import Pagination from './Pagination'
import FilterPanel from './FilterPanel'

const SORT_OPTIONS: { label: string; value: SortField }[] = [
  { label: 'ID', value: 'patient_id' },
  { label: 'Name', value: 'patient_name' },
  { label: 'Age', value: 'age' },
  { label: 'Medical Issue', value: 'medical_issue' },
]

export default function PatientDirectory() {
  const [viewMode, setViewMode] = useState<ViewMode>('table')
  const [showFilterPanel, setShowFilterPanel] = useState(false)
  const [showSortDropdown, setShowSortDropdown] = useState(false)
  const filterBtnRef = useRef<HTMLButtonElement>(null)

  const {
    patients, total, totalPages, page, search, medicalIssueFilter,
    sortBy, sortOrder, isLoading, error,
    setPage, setSearch, setMedicalIssueFilter, toggleSort, setSortBy, setSortOrder
  } = usePatientData({ initialLimit: 10 })

  const removeFilter = useCallback((issue: string) => {
    setMedicalIssueFilter(medicalIssueFilter.filter((i) => i !== issue))
  }, [medicalIssueFilter, setMedicalIssueFilter])

  const handleSortSelect = (field: SortField, order: SortOrder) => {
    setSortBy(field)
    setSortOrder(order)
    setShowSortDropdown(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Banner */}
      <div
        className="relative overflow-hidden px-8 pt-8 pb-6"
        style={{
          background: 'linear-gradient(135deg, #1A6FA8 0%, #2E90D0 50%, #1A6FA8 100%)',
        }}
      >
        {/* Cross pattern overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Cpath d='M17 0h6v17h17v6H23v17h-6V23H0v-6h17z' fill='%23ffffff'/%3E%3C/svg%3E")`,
            backgroundSize: '40px 40px',
          }}
        />
        <div className="relative">
          <h1 className="text-2xl font-bold text-white tracking-tight">Patient Directory</h1>
          <p className="text-blue-100 text-sm mt-0.5 font-medium">
            {isLoading ? 'Loading...' : `${total.toLocaleString()} Patient${total !== 1 ? 's' : ''} Found`}
          </p>
        </div>
      </div>

      {/* Main Content Card */}
      <div className="mx-4 -mt-2 mb-6 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">

        {/* Toolbar Row 1: Tabs + Active Filters count */}
        <div className="flex items-center justify-between px-5 pt-4 pb-0 border-b border-gray-100">
          {/* View Tabs */}
          <div className="flex items-center gap-0">
            <button
              onClick={() => setViewMode('table')}
              className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                viewMode === 'table'
                  ? 'border-blue-600 text-blue-700'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Table2 className="w-3.5 h-3.5" />
              Table View
            </button>
            <button
              onClick={() => setViewMode('card')}
              className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                viewMode === 'card'
                  ? 'border-blue-600 text-blue-700'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              Card View
            </button>
          </div>

          {/* Active Filters count */}
          {medicalIssueFilter.length > 0 && (
            <div className="flex items-center gap-1.5 text-xs text-blue-600 font-medium pb-2">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Active Filters {medicalIssueFilter.length}
            </div>
          )}
        </div>

        {/* Toolbar Row 2: Search + Sort + PDF */}
        <div className="px-5 pt-3 pb-0">
          <div className="flex items-center gap-3">
            {/* Search bar */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search patients by name, ID, issue..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 placeholder-gray-400 transition-all"
              />
              {/* Filter toggle button */}
              <div className="absolute right-0 top-0 bottom-0 flex items-center">
                <div className="w-px h-5 bg-gray-200" />
                <button
                  ref={filterBtnRef}
                  onClick={() => setShowFilterPanel((v) => !v)}
                  className={`px-3 h-full flex items-center gap-1 text-gray-500 hover:text-blue-600 transition-colors ${showFilterPanel ? 'text-blue-600' : ''}`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                </button>
              </div>
              {/* Filter dropdown */}
              {showFilterPanel && (
                <FilterPanel
                  selectedIssues={medicalIssueFilter}
                  onIssuesChange={setMedicalIssueFilter}
                  onClose={() => setShowFilterPanel(false)}
                />
              )}
            </div>

            {/* Sort by */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="text-xs text-gray-500 font-medium whitespace-nowrap">Sort by:</span>
              <div className="relative">
                <button
                  onClick={() => setShowSortDropdown((v) => !v)}
                  className="flex items-center gap-1.5 px-3 py-2 text-xs border border-gray-200 rounded-lg bg-gray-50 text-gray-700 hover:border-gray-300 transition-colors"
                >
                  {SORT_OPTIONS.find((o) => o.value === sortBy)?.label ?? 'ID'}
                  <ChevronDown className="w-3 h-3" />
                </button>
                {showSortDropdown && (
                  <div className="absolute top-full right-0 mt-1 z-50 bg-white border border-gray-200 rounded-lg shadow-md w-40 py-1">
                    {SORT_OPTIONS.map((opt) => (
                      <div key={opt.value}>
                        <button
                          onClick={() => handleSortSelect(opt.value, 'asc')}
                          className={`w-full text-left px-3 py-1.5 text-xs hover:bg-blue-50 flex items-center gap-1.5 ${sortBy === opt.value && sortOrder === 'asc' ? 'text-blue-600 font-medium' : 'text-gray-700'}`}
                        >
                          {opt.label} ↑
                        </button>
                        <button
                          onClick={() => handleSortSelect(opt.value, 'desc')}
                          className={`w-full text-left px-3 py-1.5 text-xs hover:bg-blue-50 flex items-center gap-1.5 ${sortBy === opt.value && sortOrder === 'desc' ? 'text-blue-600 font-medium' : 'text-gray-700'}`}
                        >
                          {opt.label} ↓
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <button
                onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                className="flex items-center gap-1 px-3 py-2 text-xs border border-gray-200 rounded-lg bg-gray-50 text-gray-700 hover:border-gray-300 transition-colors"
              >
                {sortOrder === 'asc' ? '↑ Asc' : '↓ Desc'}
              </button>
            </div>

            {/* PDF + Download */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <button className="flex items-center gap-1.5 px-3 py-2 text-xs text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <FileText className="w-3.5 h-3.5" />
                PDF
              </button>
              <button className="p-2 text-gray-500 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <Download className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Active filter chips */}
          {medicalIssueFilter.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-2.5 pb-2">
              {medicalIssueFilter.map((issue) => {
                const style = getBadgeStyle(issue)
                const label = ALL_MEDICAL_ISSUES.find((i) => i.value === issue)?.label ?? issue
                return (
                  <span
                    key={issue}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${style.bg} ${style.text}`}
                  >
                    {label}
                    <button onClick={() => removeFilter(issue)} className="hover:opacity-70">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )
              })}
            </div>
          )}
        </div>

        {/* Error state */}
        {error && (
          <div className="mx-5 my-3 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Data area */}
        <div className="mt-2">
          {viewMode === 'table' ? (
            <TableView
              patients={patients}
              isLoading={isLoading}
              sortBy={sortBy}
              sortOrder={sortOrder}
              onToggleSort={toggleSort}
            />
          ) : (
            <div className="px-4 pt-2 pb-2">
              <CardView patients={patients} isLoading={isLoading} />
            </div>
          )}
        </div>

        {/* Pagination */}
        {!isLoading && patients.length > 0 && (
          <div className="border-t border-gray-50 px-5">
            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
          </div>
        )}
      </div>
    </div>
  )
}
