// Battle rules, as expressions: data a server could send.

/** How the attacker's move type does against each of the defender's types. */
const matchup = (a: string, d: string) =>
  `(${d}.types ?? []).reduce((total, type) => total *
    ((${a}.double ?? []).includes(type) ? 2
    : (${a}.half ?? []).includes(type) ? 0.5
    : (${a}.none ?? []).includes(type) ? 0 : 1), 1)`;

/** HP a hit takes: attack against defense, scaled by the move's power and the matchup. */
export const damage = (a: 'p1' | 'p2', d: 'p1' | 'p2') =>
  `strike ? Math.round(Math.max(5, ${a}.attack - ${d}.defense / 2)
    * (${a}.power ?? 40) / 60 * ${matchup(a, d)}) : 0`;

// The faster side strikes first, and a side that faints from that hit does not hit back.
export const PLAYER_HP = `strike
  ? (p1.speed >= p2.speed && (p2.left ?? p2.hp) <= toEnemy
    ? (p1.left ?? p1.hp)
    : Math.max(0, (p1.left ?? p1.hp) - toPlayer))
  : null`;
// Calculated after yours, so `p1.left` is already this turn's.
export const ENEMY_HP = `strike
  ? (p1.speed < p2.speed && p1.left === 0
    ? (p2.left ?? p2.hp)
    : Math.max(0, (p2.left ?? p2.hp) - toEnemy))
  : null`;

const note = (a: string, d: string) =>
  `(${matchup(a, d)} > 1 ? ' (super effective!)'
    : ${matchup(a, d)} === 0 ? ' (no effect)'
    : ${matchup(a, d)} < 1 ? ' (not very effective)' : '')`;

export const RESULT = `
  p2.left === 0 ? p2.name + ' fainted. You win!'
  : p1.left === 0 ? p1.name + ' fainted. You lose!'
  : settled ? p1.moveName + ' took ' + toEnemy + ' HP' + ${note('p1', 'p2')} + '. '
    + p2.name + ' used ' + p2.moveName + ' for ' + toPlayer + ${note('p2', 'p1')} + '.'
  : ''`;

type Side = { name: string; hp: number; left: number | null };

/** What the page's Result panel shows, taken from the form's values. */
export function battleSummary(values: Record<string, unknown>) {
  const { p1, p2, result } = values as { p1: Side; p2: Side; result: string };
  const side = ({ name, left, hp }: Side) => ({ pokemon: name, hp: `${left ?? hp} / ${hp}` });
  return { result, you: side(p1), enemy: side(p2) };
}
