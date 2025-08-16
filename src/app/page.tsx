import { Suspense } from 'react'
import { SearchFilters } from '@/components/search-filters'
import { PokemonList } from '@/components/pokemon-list'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Suspense fallback={<div className="p-6 bg-white border-b">Loading filters...</div>}>
        <SearchFilters />
      </Suspense>
      <Suspense fallback={<div className="p-6">Loading Pokemon...</div>}>
        <PokemonList />
      </Suspense>
    </div>
  )
}
