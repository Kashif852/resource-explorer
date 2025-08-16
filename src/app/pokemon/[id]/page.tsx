import { PokemonDetail } from '@/components/pokemon-detail'

// Generate static params for the first 151 Pokemon (original Kanto region)
export async function generateStaticParams() {
  const pokemonIds = Array.from({ length: 151 }, (_, i) => i + 1);
  
  return pokemonIds.map((id) => ({
    id: id.toString(),
  }));
}

export default async function PokemonPage() {
  return <PokemonDetail />
}
