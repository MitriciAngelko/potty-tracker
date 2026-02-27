import React from "react";
import { Flame } from "lucide-react";

const milestones = [5, 10, 25, 50, 100];

export function StreakDisplay({ currentStreak, longestStreak }) {
  const milestoneHit = milestones.find((m) => m === currentStreak);

  return (
    <div className="flex items-center gap-2 text-[#3d6d79]">
      <Flame className="w-5 h-5 text-[#d69d66]" />
      <div>
        <p className="text-[11px] uppercase tracking-wide">
          Outside streak
        </p>
        <p className="text-xs font-semibold">
          {currentStreak} / {longestStreak}
        </p>
      </div>
      {milestoneHit && (
        <span className="text-[10px] ml-1">🎉 {milestoneHit}</span>
      )}
    </div>
  );
}
