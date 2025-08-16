import { useState, useEffect, useCallback, useRef } from 'react'
import { useSearchParams } from 'next/navigation'
import { useRouter } from 'next/navigation'
import { SearchFilters } from '@/types/pokemon'

export function usePokemonSearch() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const timeoutRef = useRef<NodeJS.Timeout | undefined>(undefined)
  
  const [filters, setFilters] = useState<SearchFilters>({
    query: searchParams.get('q') || '',
    type: searchParams.get('type') || '',
    sortBy: (searchParams.get('sortBy') as 'name' | 'id') || 'name',
    sortOrder: (searchParams.get('sortOrder') as 'asc' | 'desc') || 'asc',
    showFavorites: searchParams.get('favorites') === 'true',
  })
  
  // Update URL when filters change
  const updateURL = useCallback((newFilters: SearchFilters) => {
    const params = new URLSearchParams()
    
    if (newFilters.query) params.set('q', newFilters.query)
    if (newFilters.type) params.set('type', newFilters.type)
    if (newFilters.sortBy !== 'name') params.set('sortBy', newFilters.sortBy)
    if (newFilters.sortOrder !== 'asc') params.set('sortOrder', newFilters.sortOrder)
    if (newFilters.showFavorites) params.set('favorites', 'true')
    
    const queryString = params.toString()
    const newURL = queryString ? `?${queryString}` : '/'
    
    router.replace(newURL, { scroll: false })
  }, [router])
  
  // Update filters and URL
  const updateFilters = useCallback((updates: Partial<SearchFilters>) => {
    const newFilters = { ...filters, ...updates }
    setFilters(newFilters)
    
    // Debounce URL updates for search query to avoid too many navigation events
    if ('query' in updates) {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
      timeoutRef.current = setTimeout(() => {
        updateURL(newFilters)
      }, 300)
    } else {
      updateURL(newFilters)
    }
  }, [filters, updateURL])
  
  // Sync with URL on mount and URL changes
  useEffect(() => {
    const urlFilters: SearchFilters = {
      query: searchParams.get('q') || '',
      type: searchParams.get('type') || '',
      sortBy: (searchParams.get('sortBy') as 'name' | 'id') || 'name',
      sortOrder: (searchParams.get('sortOrder') as 'asc' | 'desc') || 'asc',
      showFavorites: searchParams.get('favorites') === 'true',
    }
    
    setFilters(urlFilters)
  }, [searchParams])
  
  return {
    filters,
    updateFilters,
  }
}
