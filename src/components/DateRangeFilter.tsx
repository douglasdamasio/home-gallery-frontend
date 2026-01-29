import { useState, useEffect } from 'react'
import './DateRangeFilter.css'

interface DateRangeFilterProps {
  onDateChange: (dateFrom: number | null, dateTo: number | null) => void
  dateFrom: number | null
  dateTo: number | null
}

export default function DateRangeFilter({ onDateChange, dateFrom, dateTo }: DateRangeFilterProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [localDateFrom, setLocalDateFrom] = useState<string>('')
  const [localDateTo, setLocalDateTo] = useState<string>('')

  // Convert Unix timestamp to YYYY-MM-DD
  useEffect(() => {
    if (dateFrom) {
      const date = new Date(dateFrom * 1000)
      setLocalDateFrom(date.toISOString().split('T')[0])
    } else {
      setLocalDateFrom('')
    }

    if (dateTo) {
      const date = new Date(dateTo * 1000)
      setLocalDateTo(date.toISOString().split('T')[0])
    } else {
      setLocalDateTo('')
    }
  }, [dateFrom, dateTo])

  const handleFromChange = (value: string) => {
    setLocalDateFrom(value)
    if (value) {
      const timestamp = Math.floor(new Date(value).getTime() / 1000)
      onDateChange(timestamp, dateTo)
    } else {
      onDateChange(null, dateTo)
    }
  }

  const handleToChange = (value: string) => {
    setLocalDateTo(value)
    if (value) {
      // Set to end of day (23:59:59)
      const date = new Date(value)
      date.setHours(23, 59, 59, 999)
      const timestamp = Math.floor(date.getTime() / 1000)
      onDateChange(dateFrom, timestamp)
    } else {
      onDateChange(dateFrom, null)
    }
  }

  const handleClear = () => {
    setLocalDateFrom('')
    setLocalDateTo('')
    onDateChange(null, null)
  }

  const hasDateFilter = dateFrom !== null || dateTo !== null

  return (
    <div className="date-range-filter">
      <button 
        className={`date-filter-toggle ${hasDateFilter ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        title="Filter by date"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
          <line x1="16" y1="2" x2="16" y2="6"/>
          <line x1="8" y1="2" x2="8" y2="6"/>
          <line x1="3" y1="10" x2="21" y2="10"/>
        </svg>
        Date
        {hasDateFilter && <span className="filter-badge">•</span>}
      </button>

      {isOpen && (
        <>
          <div className="date-filter-backdrop" onClick={() => setIsOpen(false)} />
          <div className="date-filter-panel">
            <div className="date-filter-header">
              <h3>Filter by Date</h3>
              <button className="close-button" onClick={() => setIsOpen(false)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            <div className="date-filter-content">
              <div className="date-input-group">
                <label htmlFor="date-from">From</label>
                <input
                  id="date-from"
                  type="date"
                  value={localDateFrom}
                  onChange={(e) => handleFromChange(e.target.value)}
                  max={localDateTo || undefined}
                />
              </div>

              <div className="date-input-group">
                <label htmlFor="date-to">To</label>
                <input
                  id="date-to"
                  type="date"
                  value={localDateTo}
                  onChange={(e) => handleToChange(e.target.value)}
                  min={localDateFrom || undefined}
                />
              </div>
            </div>

            <div className="date-filter-footer">
              <button 
                className="clear-button" 
                onClick={handleClear}
                disabled={!hasDateFilter}
              >
                Clear
              </button>
              <button className="apply-button" onClick={() => setIsOpen(false)}>
                Done
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
