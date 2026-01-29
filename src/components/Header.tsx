import DateRangeFilter from './DateRangeFilter'
import './Header.css'

interface Stats {
  total: number
  photos: number
  videos: number
  favorites: number
}

export type ViewMode = 'grid' | 'timeline'

interface HeaderProps {
  stats: Stats | null
  isScanning: boolean
  favoritesOnly: boolean
  dateFrom: number | null
  dateTo: number | null
  viewMode: ViewMode
  onRescan: () => void
  onToggleFavorites: () => void
  onDateChange: (dateFrom: number | null, dateTo: number | null) => void
  onViewModeChange: (mode: ViewMode) => void
}

export default function Header({ 
  stats, 
  isScanning, 
  favoritesOnly, 
  dateFrom, 
  dateTo,
  viewMode,
  onRescan, 
  onToggleFavorites,
  onDateChange,
  onViewModeChange
}: HeaderProps) {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="header-title">Home Gallery</h1>
        
        {stats && (
          <div className="header-stats">
            <span>{stats.total} items</span>
            <span className="separator">•</span>
            <span>{stats.photos} photos</span>
            <span className="separator">•</span>
            <span>{stats.videos} videos</span>
            {stats.favorites > 0 && (
              <>
                <span className="separator">•</span>
                <span className="favorites-count">❤️ {stats.favorites} favorites</span>
              </>
            )}
          </div>
        )}

        <div className="header-actions">
          <div className="filter-buttons">
            <button 
              className={`filter-button ${!favoritesOnly ? 'active' : ''}`}
              onClick={() => !favoritesOnly ? null : onToggleFavorites()}
              title="Show all media"
            >
              All
            </button>
            <button 
              className={`filter-button ${favoritesOnly ? 'active' : ''}`}
              onClick={() => favoritesOnly ? null : onToggleFavorites()}
              title="Show favorites only"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
              Favorites
            </button>
            <DateRangeFilter 
              dateFrom={dateFrom}
              dateTo={dateTo}
              onDateChange={onDateChange}
            />
          </div>

          <div className="view-mode-buttons">
            <button
              className={`view-mode-button ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => onViewModeChange('grid')}
              title="Grid view"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="7" height="7"/>
                <rect x="14" y="3" width="7" height="7"/>
                <rect x="14" y="14" width="7" height="7"/>
                <rect x="3" y="14" width="7" height="7"/>
              </svg>
            </button>
            <button
              className={`view-mode-button ${viewMode === 'timeline' ? 'active' : ''}`}
              onClick={() => onViewModeChange('timeline')}
              title="Timeline view"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="2" x2="12" y2="22"/>
                <circle cx="12" cy="6" r="2"/>
                <circle cx="12" cy="12" r="2"/>
                <circle cx="12" cy="18" r="2"/>
              </svg>
            </button>
          </div>

          <button 
            className={`rescan-button ${isScanning ? 'scanning' : ''}`}
            onClick={onRescan}
            disabled={isScanning}
          >
            {isScanning ? '🔄 Scanning...' : '🔄 Rescan'}
          </button>
        </div>
      </div>
    </header>
  )
}
