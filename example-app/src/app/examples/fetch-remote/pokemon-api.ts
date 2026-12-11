import { FieldEventType, TriggerAction, type FetchTrigger } from '@preforms/ts';
import { from } from 'rxjs';

export const POKEAPI = 'https://pokeapi.co/api/v2';
/** PokeAPI has no random endpoint: the fetcher below turns this into one. */
export const RANDOM_POKEMON = `${POKEAPI}/pokemon/random`;

const cache = new Map<string, Promise<any>>();

function get(url: string): Promise<any> {
  let request = cache.get(url);
  if (!request) {
    request = fetch(url).then((res) => res.json());
    request.catch(() => cache.delete(url));
    cache.set(url, request);
  }
  return request;
}

/** A move and what its type does to others, joined from two requests. */
async function moveDetails(move: any) {
  const { damage_relations: relations } = await get(move.type.url);
  const names = (list: { name: string }[]) => list.map((type) => type.name);
  return {
    name: move.name,
    // A few damaging moves have no fixed power.
    power: move.power ?? 40,
    double: names(relations.double_damage_to),
    half: names(relations.half_damage_to),
    none: names(relations.no_damage_to),
  };
}

/** Up to `count` items spread over the list: the same ones every time for the same list. */
function spread<T>(list: T[], count: number): T[] {
  const step = Math.max(1, Math.floor(list.length / count));
  return list.filter((_, i) => i % step === 0).slice(0, count);
}

/** The picture of a type's name, e.g. a "WATER" label. */
const badge = (type: any) => type?.sprites?.['generation-viii']?.['sword-shield']?.name_icon ?? '';

/** Adds four damaging moves to a Pokemon, and picks one of them for the enemy to use. */
async function battleReady(pokemon: any) {
  const classes = await Promise.all(
    ['physical', 'special'].map((name) => get(`${POKEAPI}/move-damage-class/${name}`)),
  );
  const types = await Promise.all(pokemon.types.map((t: any) => get(t.type.url)));
  const names = (lists: any[]) => new Set(lists.flatMap((l) => l.moves.map((m: any) => m.name)));
  const damaging = names(classes);
  const ownType = names(types);

  // Two moves of its own type, so matchups matter, and the rest from the others.
  const known: any[] = pokemon.moves
    .map((m: any) => m.move)
    .filter((m: any) => damaging.has(m.name));
  const own = spread(
    known.filter((m: any) => ownType.has(m.name)),
    2,
  );
  const others = spread(
    known.filter((m: any) => !ownType.has(m.name)),
    4 - own.length,
  );
  const attacks = [...own, ...others];
  const picked = attacks[Math.floor(Math.random() * attacks.length)];

  return {
    ...pokemon,
    attacks,
    // Doubled, so a battle lasts more than one hit.
    hp: pokemon.stats[0].base_stat * 2,
    typeNames: pokemon.types.map((t: any) => t.type.name),
    // The second one is empty for a Pokemon with one type.
    badges: [badge(types[0]), badge(types[1])],
    move: picked && (await moveDetails(await get(picked.url))),
  };
}

/** How often the enemy is a shiny one. Far more often than in the games, so you see it. */
const SHINY_CHANCE = 1 / 8;

/** The same Pokemon in its other colours, and named so. */
function shiny(pokemon: any) {
  const { showdown } = pokemon.sprites.other;
  if (!showdown.front_shiny) return pokemon;
  return {
    ...pokemon,
    name: `shiny ${pokemon.name}`,
    sprites: {
      ...pokemon.sprites,
      other: {
        ...pokemon.sprites.other,
        showdown: { ...showdown, front_default: showdown.front_shiny },
      },
    },
  };
}

/**
 * Runs every `fetch` trigger of the form (given to `providePreformsFetcher`). A trigger makes
 * one request, so the responses that need more than one are joined here.
 */
export function pokemonFetcher(url: string) {
  const target =
    url === RANDOM_POKEMON ? `${POKEAPI}/pokemon/${Math.floor(Math.random() * 151) + 1}` : url;
  return from(
    get(target).then((res) => {
      if (url === RANDOM_POKEMON && Math.random() < SHINY_CHANCE) return battleReady(shiny(res));
      if (target.includes('/pokemon/')) return battleReady(res);
      if (target.includes('/move/')) return moveDetails(res);
      return res;
    }),
  );
}

/** Where a move's fields are in a response: at the root, or under `move`. */
const moveFields = (at: string) => ({
  moveName: `${at}name`,
  power: `${at}power`,
  double: `${at}double`,
  half: `${at}half`,
  none: `${at}none`,
});

/** Fills a card from a request: the projection maps the response onto its fields. */
function fillCard(
  on: FieldEventType,
  source: string,
  url: string,
  select: Record<string, string>,
): FetchTrigger {
  return {
    on,
    source,
    do: TriggerAction.FETCH,
    fetchUrl: url,
    mode: 'patch',
    projection: { target: 'value', select },
  };
}

export function fetchPokemon(
  on: FieldEventType,
  source: string,
  url: string,
  sprite: 'back_default' | 'front_default',
) {
  return fillCard(on, source, url, {
    name: 'name',
    types: 'typeNames',
    badge1: 'badges[0]',
    badge2: 'badges[1]',
    hp: 'hp',
    attack: 'stats[1].base_stat',
    defense: 'stats[2].base_stat',
    speed: 'stats[5].base_stat',
    image: `sprites.other.showdown.${sprite}`,
    // Only the enemy's card uses these: yours come from the move you pick.
    ...(sprite === 'front_default' ? moveFields('move.') : {}),
  });
}

/** Your move, picked from the dropdown. */
export function fetchMove() {
  // A radio group sends `change`, not `select`.
  return fillCard(FieldEventType.CHANGE, 'move', '$value', moveFields(''));
}
