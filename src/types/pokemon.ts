export interface Pokemon {
  id: number
  name: string
  height: number
  weight: number
  base_experience: number
  sprites: {
    front_default: string
    front_shiny: string
    other: {
      'official-artwork': {
        front_default: string
      }
    }
  }
  types: Array<{
    slot: number
    type: {
      name: string
      url: string
    }
  }>
  stats: Array<{
    base_stat: number
    effort: number
    stat: {
      name: string
      url: string
    }
  }>
  abilities: Array<{
    ability: {
      name: string
      url: string
    }
    is_hidden: boolean
    slot: number
  }>
  species: {
    name: string
    url: string
  }
}

export interface PokemonListItem {
  name: string
  url: string
}

export interface PokemonListResponse {
  count: number
  next: string | null
  previous: string | null
  results: PokemonListItem[]
}

export interface PokemonSpecies {
  id: number
  name: string
  flavor_text_entries: Array<{
    flavor_text: string
    language: {
      name: string
    }
  }>
  genera: Array<{
    genus: string
    language: {
      name: string
    }
  }>
  habitat: {
    name: string
  } | null
  is_legendary: boolean
  is_mythical: boolean
}

export interface SearchFilters {
  query: string
  type: string
  sortBy: 'name' | 'id'
  sortOrder: 'asc' | 'desc'
  showFavorites: boolean
}

export interface FavoriteItem {
  id: number
  name: string
  addedAt: number
}
