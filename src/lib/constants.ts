// API Configuration
export const API_CONFIG = {
  BASE_URL: 'https://pokeapi.co/api/v2',
  POKEMON_ENDPOINT: '/pokemon',
  SPECIES_ENDPOINT: '/pokemon-species',
} as const

// Pagination
export const PAGINATION = {
  ITEMS_PER_PAGE: 8,
  DEBOUNCE_DELAY: 300,
} as const

// Pokemon Types
export const POKEMON_TYPES = [
  'normal', 'fire', 'water', 'electric', 'grass', 'ice', 'fighting', 'poison',
  'ground', 'flying', 'psychic', 'bug', 'rock', 'ghost', 'dragon', 'dark',
  'steel', 'fairy'
] as const

// Sort Options
export const SORT_OPTIONS = {
  NAME_ASC: 'name-asc',
  NAME_DESC: 'name-desc',
  ID_ASC: 'id-asc',
  ID_DESC: 'id-desc',
} as const

// Local Storage Keys
export const STORAGE_KEYS = {
  FAVORITES: 'pokemon-favorites',
} as const

// React Query Configuration
export const QUERY_CONFIG = {
  STALE_TIME: 5 * 60 * 1000, // 5 minutes
  RETRY_ATTEMPTS: 1,
  RETRY_DELAY: 1000,
} as const
