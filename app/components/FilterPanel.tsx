'use client'

import { X } from 'lucide-react'
import { ALL_MEDICAL_ISSUES } from '@/app/utils/badgeStyles'

interface FilterPanelProps {
  selectedIssues: string[]
  onIssuesChange: (issues: string[]) => void
  onClose: () => void
}

export default function FilterPanel({ selectedIssues, onIssuesChange, onClose }: FilterPanelProps) {
  const toggleIssue = (value: string) => {
    if (selectedIssues.includes(value)) {
      onIssuesChange(selectedIssues.filter((i) => i !== value))
    } else {
      onIssuesChange([...selectedIssues, value])
    }
  }

  const clearAll = () => onIssuesChange([])

  return (
    <div className="absolute top-full left-0 mt-1 z-50 bg-white border border-gray-200 rounded-lg shadow-lg w-72 p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-gray-800">Filter by Medical Issue</h3>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
        {ALL_MEDICAL_ISSUES.map(({ value, label, style }) => (
          <label
            key={value}
            className="flex items-center gap-2.5 cursor-pointer hover:bg-gray-50 rounded px-2 py-1.5"
          >
            <input
              type="checkbox"
              checked={selectedIssues.includes(value)}
              onChange={() => toggleIssue(value)}
              className="w-3.5 h-3.5 rounded accent-blue-600"
            />
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${style.bg} ${style.text}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
              {label}
            </span>
          </label>
        ))}
      </div>

      {selectedIssues.length > 0 && (
        <button
          onClick={clearAll}
          className="mt-3 w-full text-xs text-blue-600 hover:text-blue-800 font-medium"
        >
          Clear all filters
        </button>
      )}
    </div>
  )
}
