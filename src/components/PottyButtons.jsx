import React, { useState } from "react";

const types = [
  { id: "poop", label: "poop", emoji: "💩" },
  { id: "pee", label: "pee", emoji: "💦" }
];

export function PottyButtons({ onLog }) {
  const [location, setLocation] = useState("outside");

  const handleLog = (type) => {
    if (navigator.vibrate) {
      navigator.vibrate(30);
    }
    onLog({ type, location });
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between px-1">
        {types.map(({ id, label, emoji }) => (
          <button
            key={id}
            type="button"
            onClick={() => handleLog(id)}
            className="flex flex-col items-center gap-1 text-[#3d6d79] active:scale-95 transition"
          >
            <span className="text-3xl">{emoji}</span>
            <span className="text-xs">{label}</span>
            <span className="text-[11px] opacity-60">
              {location === "outside" ? "outside" : "inside"}
            </span>
          </button>
        ))}
      </div>

      <div className="flex justify-end gap-6 text-xs text-[#3d6d79]">
        <button
          type="button"
          onClick={() => setLocation("outside")}
          className={`flex flex-col items-center gap-0.5 ${
            location === "outside" ? "opacity-100" : "opacity-40"
          }`}
        >
          <span className="text-xl">🌳</span>
          <span className="text-[11px]">outside</span>
        </button>
        <button
          type="button"
          onClick={() => setLocation("inside")}
          className={`flex flex-col items-center gap-0.5 ${
            location === "inside" ? "opacity-100" : "opacity-40"
          }`}
        >
          <span className="text-xl">🏠</span>
          <span className="text-[11px]">inside</span>
        </button>
      </div>
    </div>
  );
}
