type PlayerRating = { id: string; media: number | null };

export function sorteggia(players: PlayerRating[]): { teamA: string[]; teamB: string[] } {
  const ranked = players
    .map((p) => ({ id: p.id, r: (p.media ?? 6.5) + Math.random() * 0.6 }))
    .sort((a, b) => b.r - a.r);

  const A: string[] = [];
  const B: string[] = [];
  const pat = ['A', 'B', 'B', 'A'] as const;
  ranked.forEach((p, i) => {
    (pat[i % 4] === 'A' ? A : B).push(p.id);
  });

  return { teamA: A, teamB: B };
}

export function teamAvg(ratings: Map<string, number | null>, ids: string[]): number {
  if (!ids.length) return 0;
  const vals = ids.map((id) => ratings.get(id) ?? 6.5);
  return vals.reduce((a, b) => a + b, 0) / vals.length;
}

export function formatoSlots(formato: string): number {
  if (formato.includes('11')) return 22;
  if (formato.includes('7')) return 14;
  return 10;
}
