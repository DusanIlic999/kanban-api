export const POSITION_GAP = 1000;

export function calculatePosition(
  before: { position: number } | null,
  after: { position: number } | null,
): number {
  if (before && after) return (before.position + after.position) / 2;
  if (after) return after.position + POSITION_GAP;
  if (before) return before.position - POSITION_GAP;
  return POSITION_GAP;
}
