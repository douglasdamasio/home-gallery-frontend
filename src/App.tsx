import { useState, useEffect } from 'react'
import Gallery from './components/Gallery'
import Header, { ViewMode } from './components/Header'
import { rescanMedia, getStats } from './api'
import './App.css'

interface Stats {
  total: number
  photos: number
  videos: number
  favorites: number
}

function App() {
  const [isScanning, setIsScanning] = useState(false)
  const [stats, setStats] = useState<Stats | null>(null)
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const [dateFrom, setDateFrom] = useState<number | null>(null)
  const [dateTo, setDateTo] = useState<number | null>(null)
  const [viewMode, setViewMode] = useState<ViewMode>('grid')

  useEffect(() => {
    loadStats()
  }, [])

  const loadStats = async () => {
    try {
      const data = await getStats()
      setStats(data)
    } catch (error) {
      console.error('Error loading statistics:', error)
    }
  }

  const handleRescan = async () => {
    setIsScanning(true)
    try {
      await rescanMedia()
      
      alert('✅ Scan started!\n\nThe system is scanning your external drive in the background.\nDepending on the number of files, this may take several minutes.\n\nReload the page after a few minutes to see the results.')
      
      // Wait and reload
      setTimeout(() => {
        window.location.reload()
      }, 3000)
    } catch (error) {
      console.error('Error during rescan:', error)
      alert('❌ Error starting scan.\n\nPlease check if the backend is running at http://127.0.0.1:8000')
      setIsScanning(false)
    }
  }

  const handleToggleFavorites = () => {
    setFavoritesOnly(prev => !prev)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDateChange = (from: number | null, to: number | null) => {
    setDateFrom(from)
    setDateTo(to)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleViewModeChange = (mode: ViewMode) => {
    setViewMode(mode)
    // Preserva a posição de scroll ao trocar de modo
  }

  return (
    <div className="app">
      <Header 
        stats={stats}
        isScanning={isScanning}
        favoritesOnly={favoritesOnly}
        dateFrom={dateFrom}
        dateTo={dateTo}
        viewMode={viewMode}
        onRescan={handleRescan}
        onToggleFavorites={handleToggleFavorites}
        onDateChange={handleDateChange}
        onViewModeChange={handleViewModeChange}
      />
      <Gallery 
        favoritesOnly={favoritesOnly}
        dateFrom={dateFrom}
        dateTo={dateTo}
        viewMode={viewMode}
      />
    </div>
  )
}

export default App
