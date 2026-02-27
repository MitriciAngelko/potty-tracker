import React, { useState } from "react";
import { PottyButtons } from "./PottyButtons.jsx";
import { StreakDisplay } from "./StreakDisplay.jsx";
import { FoodLog } from "./FoodLog.jsx";
import { Bone } from "lucide-react";

function createBaseEvent(type, timestamp, overrides = {}) {
  const id =
    typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`;

  return {
    id,
    type,
    timestamp: timestamp.toISOString(),
    location: null,
    foodDetails: null,
    ...overrides
  };
}

export function QuickLog({ onAddEvent, currentStreak, longestStreak }) {
  const [customDateTime, setCustomDateTime] = useState("");
  const [foodOpen, setFoodOpen] = useState(false);

  const getTimestamp = () => {
    if (!customDateTime) return new Date();
    const parsed = new Date(customDateTime);
    return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
  };

  const handlePottyLog = ({ type, location }) => {
    const event = createBaseEvent(type, getTimestamp(), { location });
    onAddEvent(event);
  };

  const handleFoodLog = ({ name, amount }) => {
    const event = createBaseEvent("food", getTimestamp(), {
      foodDetails: { name, amount }
    });
    onAddEvent(event);
    setFoodOpen(false);
  };

  return (
    <div className="h-full flex flex-col justify-between">
      <div className="space-y-8">
        <section aria-label="Potty log">
          <PottyButtons onLog={handlePottyLog} />
        </section>

        <section
          aria-label="Time selection"
          className="flex justify-start px-1"
        >
          <label className="flex flex-col gap-1 text-xs text-[#3d6d79]">
            <span className="flex items-center gap-1 text-[11px] text-[#3d6d79]/70">
              <span className="text-lg">🕒</span>
              <span>time (optional)</span>
            </span>
            <input
              type="datetime-local"
              className="bg-transparent border-b border-[#3d6d79]/40 text-xs py-1 px-0 placeholder:text-[#3d6d79]/30 focus:outline-none focus:border-[#3d6d79]"
              value={customDateTime}
              onChange={(e) => setCustomDateTime(e.target.value)}
            />
          </label>
        </section>
      </div>

      <div className="mt-8 flex items-center justify-between px-1">
        <StreakDisplay
          currentStreak={currentStreak}
          longestStreak={longestStreak}
        />
        <button
          type="button"
          onClick={() => setFoodOpen(true)}
          className="flex flex-col items-center gap-1 text-[#3d6d79]"
          aria-label="Log meal"
        >
          <Bone className="w-5 h-5" />
          <span className="text-[11px]">meal</span>
        </button>
      </div>

      <FoodLog
        open={foodOpen}
        onClose={() => setFoodOpen(false)}
        onAddFood={handleFoodLog}
      />
    </div>
  );
}
