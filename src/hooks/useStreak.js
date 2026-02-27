import { useMemo, useState } from "react";
import { calculateStreaks } from "../utils/streakCalculator.js";

export function useStreak(events) {
  const initial = useMemo(() => calculateStreaks(events), [events]);
  const [currentStreak, setCurrentStreak] = useState(initial.currentStreak);
  const [longestStreak, setLongestStreak] = useState(initial.longestStreak);

  const recalculateFromEvents = (nextEvents) => {
    const { currentStreak: c, longestStreak: l } = calculateStreaks(nextEvents);
    setCurrentStreak(c);
    setLongestStreak(l);
  };

  return { currentStreak, longestStreak, recalculateFromEvents };
}
