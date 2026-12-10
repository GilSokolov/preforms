import { FieldEventType, TriggerAction, type FetchTrigger } from '@preforms/ts';
import { from } from 'rxjs';

export const POKEAPI = 'https://pokeapi.co/api/v2';
/** PokeAPI has no random endpoint: the fetcher below turns this into one. */
export const RANDOM_POKEMON = `${POKEAPI}/pokemon/random`;

/** Runs every `fetch` trigger of the form (provided as `PREFORMS_FETCHER`). */
export function pokemonFetcher(url: string) {
  const target =
    url === RANDOM_POKEMON ? `${POKEAPI}/pokemon/${Math.floor(Math.random() * 151) + 1}` : url;
  return from(fetch(target).then((res) => res.json()));
}

/** One request fills the whole card: the projection maps the response onto its fields. */
export function fetchPokemon(
  on: FieldEventType,
  source: string,
  url: string,
  sprite: 'back_default' | 'front_default',
): FetchTrigger {
  return {
    on,
    source,
    do: TriggerAction.FETCH,
    fetchUrl: url,
    mode: 'patch',
    projection: {
      target: 'value',
      select: {
        name: 'name',
        hp: 'stats[0].base_stat',
        attack: 'stats[1].base_stat',
        defense: 'stats[2].base_stat',
        image: `sprites.other.showdown.${sprite}`,
      },
    },
  };
}
