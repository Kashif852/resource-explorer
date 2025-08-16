import { FavoriteItem } from '@/types/pokemon'
import { STORAGE_KEYS } from './constants'

export function getFavorites(): FavoriteItem[] {
  if (typeof window === 'undefined') return []
  
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.FAVORITES)
    return stored ? JSON.parse(stored) : []
  } catch (error) {
    console.error('Error reading favorites from localStorage:', error)
    return []
  }
}

export function addFavorite(id: number, name: string): void {
  if (typeof window === 'undefined') return
  
  try {
    const favorites = getFavorites()
    const exists = favorites.find(fav => fav.id === id)
    
    if (!exists) {
      favorites.push({
        id,
        name,
        addedAt: Date.now()
      })
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites))
    }
  } catch (error) {
    console.error('Error adding favorite to localStorage:', error)
  }
}

export function removeFavorite(id: number): void {
  if (typeof window === 'undefined') return
  
  try {
    const favorites = getFavorites()
    const filtered = favorites.filter(fav => fav.id !== id)
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(filtered))
  } catch (error) {
    console.error('Error removing favorite from localStorage:', error)
  }
}

export function isFavorite(id: number): boolean {
  try {
    const favorites = getFavorites()
    return favorites.some(fav => fav.id === id)
  } catch (error) {
    console.error('Error checking favorite status:', error)
    return false
  }
}

export function toggleFavorite(id: number, name: string): void {
  if (isFavorite(id)) {
    removeFavorite(id)
  } else {
    addFavorite(id, name)
  }
}

export function clearAllFavorites(): void {
  if (typeof window === 'undefined') return
  
  try {
    localStorage.removeItem(STORAGE_KEYS.FAVORITES)
  } catch (error) {
    console.error('Error clearing favorites from localStorage:', error)
  }
}
