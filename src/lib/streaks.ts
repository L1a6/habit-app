function previousIsoDate(date: string): string {
  const utcDate = new Date(`${date}T00:00:00.000Z`);
  utcDate.setUTCDate(utcDate.getUTCDate() - 1);
  return utcDate.toISOString().slice(0, 10);
}

export function calculateCurrentStreak(completions: string[], today?: string): number {
  const uniqueSorted = Array.from(new Set(completions)).sort();
  const currentDate = today ?? new Date().toISOString().slice(0, 10);

  if (!uniqueSorted.includes(currentDate)) {
    return 0;
  }

  const completedDates = new Set(uniqueSorted);
  let streak = 0;
  let cursor = currentDate;

  while (completedDates.has(cursor)) {
    streak += 1;
    cursor = previousIsoDate(cursor);
  }

  return streak;
}
