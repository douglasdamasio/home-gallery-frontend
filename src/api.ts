const API_BASE_URL = 'http://127.0.0.1:8000'

export interface MediaItem {
  id: string
  path: string
  type: 'photo' | 'video'
  date: number
  mtime: number
  thumbnail_path: string | null
  width: number | null
  height: number | null
  size: number
  is_favorite: number // 0 or 1 (SQLite boolean)
}

export interface MediaListResponse {
  data: MediaItem[]
  pagination: {
    page: number
    limit: number
    total: number
    pages: number
  }
}

export interface Stats {
  total: number
  photos: number
  videos: number
  favorites: number
}

export async function getMediaList(
  page: number = 1,
  limit: number = 50,
  type?: 'photo' | 'video',
  favoritesOnly?: boolean,
  dateFrom?: number,
  dateTo?: number
): Promise<MediaListResponse> {
  const params = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
  })

  if (type) {
    params.append('type', type)
  }

  if (favoritesOnly) {
    params.append('favorites', 'true')
  }

  if (dateFrom) {
    params.append('date_from', dateFrom.toString())
  }

  if (dateTo) {
    params.append('date_to', dateTo.toString())
  }

  const response = await fetch(`${API_BASE_URL}/media?${params}`)
  
  if (!response.ok) {
    throw new Error('Failed to load media')
  }

  return response.json()
}

export async function getMedia(mediaId: string): Promise<MediaItem> {
  const response = await fetch(`${API_BASE_URL}/media/${mediaId}`)
  
  if (!response.ok) {
    throw new Error('Failed to load media')
  }

  return response.json()
}

export function getThumbnailUrl(mediaId: string): string {
  return `${API_BASE_URL}/thumbnail/${mediaId}`
}

export function getBlurThumbnailUrl(mediaId: string): string {
  return `${API_BASE_URL}/thumbnail/${mediaId}/blur`
}

export function getFileUrl(mediaId: string): string {
  return `${API_BASE_URL}/file/${mediaId}`
}

export async function rescanMedia(): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/rescan`, {
    method: 'POST'
  })
  
  if (!response.ok) {
    throw new Error(`Failed to start scan: ${response.status}`)
  }
}

export async function toggleFavorite(mediaId: string): Promise<{ is_favorite: boolean }> {
  const response = await fetch(`${API_BASE_URL}/media/${mediaId}/favorite`, {
    method: 'POST'
  })
  
  if (!response.ok) {
    throw new Error('Failed to toggle favorite')
  }

  return response.json()
}

export async function getStats(): Promise<Stats> {
  const response = await fetch(`${API_BASE_URL}/stats`)
  
  if (!response.ok) {
    throw new Error('Failed to load stats')
  }

  return response.json()
}
