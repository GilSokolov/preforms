// Battle rules, as expressions. `strike` is 1 after an attack and 0 for a fresh match.
// A hit takes `attack - defense / 2` HP, and always at least 5.
const HIT_ON_ENEMY = 'Math.max(5, Math.round(p1.attack - p2.defense / 2))';
const HIT_ON_PLAYER = 'Math.max(5, Math.round(p2.attack - p1.defense / 2))';

// You strike first: an enemy that faints from this hit does not hit back.
export const PLAYER_HP = `strike
  ? ((p2.left ?? p2.hp) <= ${HIT_ON_ENEMY}
    ? (p1.left ?? p1.hp)
    : Math.max(0, (p1.left ?? p1.hp) - ${HIT_ON_PLAYER}))
  : null`;
export const ENEMY_HP = `strike ? Math.max(0, (p2.left ?? p2.hp) - ${HIT_ON_ENEMY}) : null`;

export const RESULT = `
  p2.left === 0 ? p2.name + ' fainted. You win!'
  : p1.left === 0 ? p1.name + ' fainted. You lose!'
  : settled ? 'You hit for ' + ${HIT_ON_ENEMY} + ', ' + p2.name + ' hit back for ' + ${HIT_ON_PLAYER} + '.'
  : ''`;

type Side = { name: string; hp: number; left: number | null };

/** What the page's Result panel shows, taken from the form's values. */
export function battleSummary(values: Record<string, unknown>) {
  const { p1, p2, result } = values as { p1: Side; p2: Side; result: string };
  const side = ({ name, left, hp }: Side) => ({ pokemon: name, hp: `${left ?? hp} / ${hp}` });
  return { result, you: side(p1), enemy: side(p2) };
}
