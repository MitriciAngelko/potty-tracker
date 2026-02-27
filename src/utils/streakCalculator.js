const isPottyEvent = (event) =>
  event.type === "poop" || event.type === "pee";

export function calculateStreaks(events) {
  const sorted = [...events].sort((a, b) => {
    const ta = new Date(a.timestamp).getTime();
    const tb = new Date(b.timestamp).getTime();
    return ta - tb;
  });

  let currentStreak = 0;
  let longestStreak = 0;

  for (const event of sorted) {
    if (!isPottyEvent(event)) continue;
    if (event.location === "outside") {
      currentStreak += 1;
      if (currentStreak > longestStreak) {
        longestStreak = currentStreak;
      }
    } else if (event.location === "inside") {
      currentStreak = 0;
    }
  }

  return { currentStreak, longestStreak };
}
