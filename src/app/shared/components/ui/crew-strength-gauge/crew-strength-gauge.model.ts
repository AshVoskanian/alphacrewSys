export type CrewStrengthStop = readonly [score: number, color: string, label: string];

/** 15 hard-stop colour steps: 55, 60 … 125 */
export const CREW_STRENGTH_STOPS: readonly CrewStrengthStop[] = [
  [55, '#B71C1C', 'Very inexperienced'],
  [60, '#D32F2F', 'Severely under-experienced'],
  [65, '#E8541E', 'Under-experienced'],
  [70, '#F57C00', 'Weak'],
  [75, '#FFA000', 'Below target'],
  [80, '#FFC107', 'Slightly low'],
  [85, '#8BC34A', 'Near target (a little low)'],
  [90, '#2E9E4F', 'Ideal balance'],
  [95, '#26A69A', 'Near target (a little high)'],
  [100, '#26C6DA', 'Slightly strong'],
  [105, '#29B6F6', 'Strong'],
  [110, '#3F8CE8', 'Over-experienced'],
  [115, '#5C6BC0', 'Costly'],
  [120, '#7E57C2', 'Very costly'],
  [125, '#6A1B9A', 'Too over-experienced'],
] as const;

export function crewStrengthBucket(score: number): CrewStrengthStop {
  const clamped = Math.min(125, Math.max(55, Math.round(score / 5) * 5));
  const index = (clamped - 55) / 5;
  return CREW_STRENGTH_STOPS[index] ?? CREW_STRENGTH_STOPS[7];
}

export function crewStrengthTextOn(hex: string): string {
  const n = parseInt(hex.slice(1), 16);
  const lum = (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
  return lum > 0.62 ? '#1f2933' : '#ffffff';
}
