import { useQuery, useQueryClient } from '@tanstack/react-query'
import { getFavorites, toggleFavorite as toggleFavoriteStorage } from '@/lib/favorites'
import { FavoriteItem } from '@/types/pokemon'

export function useFavorites() {
  const queryClient = useQueryClient()
  
  const { data: favorites = [] } = useQuery<FavoriteItem[]>({
    queryKey: ['favorites'],
    queryFn: getFavorites,
    staleTime: Infinity,
  })
  
  const toggleFavorite = (id: number, name: string) => {
    toggleFavoriteStorage(id, name)
    
    // Optimistically update the cache
    queryClient.setQueryData<FavoriteItem[]>(['favorites'], (old = []) => {
      const isCurrentlyFavorite = old.some(fav => fav.id === id)
      
      if (isCurrentlyFavorite) {
        return old.filter(fav => fav.id !== id)
      } else {
        return [...old, { id, name, addedAt: Date.now() }]
      }
    })
  }
  
  const isFavorite = (id: number) => {
    return favorites.some(fav => fav.id === id)
  }
  
  return {
    favorites,
    toggleFavorite,
    isFavorite,
  }
}
