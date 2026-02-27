import React, { useState } from "react";
import { Bone, Trash2 } from "lucide-react";
import { formatTime } from "../utils/dateHelpers.js";

const SWIPE_DELETE_THRESHOLD = 80;
const MAX_SWIPE = -96;

export function EventCard({ event, onDelete }) {
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [startX, setStartX] = useState(null);

  const isPotty = event.type === "poop" || event.type === "pee";
  const isFood = event.type === "food";

  let icon = null;
  let bg = "";
  let title = "";
  let subtitle = "";

  const handlePointerDown = (e) => {
    setDragging(true);
    setStartX(e.clientX ?? e.touches?.[0]?.clientX ?? 0);
  };

  const handlePointerMove = (e) => {
    if (!dragging || startX == null) return;
    const currentX = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
    const deltaX = currentX - startX;
    if (deltaX < 0) {
      const clamped = Math.max(deltaX, MAX_SWIPE);
      setDragX(clamped);
    }
  };

  const handlePointerEnd = () => {
    if (Math.abs(dragX) >= SWIPE_DELETE_THRESHOLD) {
      onDelete();
    }
    setDragX(0);
    setDragging(false);
    setStartX(null);
  };

  if (isPotty) {
    icon = <span className="text-base">{event.type === "pee" ? "💦" : "💩"}</span>;
    bg =
      event.type === "pee"
        ? "bg-[#3d6d79]/10 text-[#3d6d79]"
        : "bg-[#d69d66]/20 text-[#3d6d79]";
    title = event.type === "pee" ? "Pee" : "Poop";
    subtitle =
      event.location === "outside"
        ? "Outside"
        : event.location === "inside"
        ? "Inside"
        : "";
  } else if (isFood) {
    icon = <Bone className="w-4 h-4" />;
    bg = "bg-[#d69d66]/15 text-[#3d6d79]";
    title = event.foodDetails?.name || "Meal";
    subtitle = event.foodDetails?.amount || "Food";
  }

  return (
    <div
      className="relative overflow-hidden touch-pan-y select-none mb-1 rounded-2xl"
      onMouseDown={handlePointerDown}
      onMouseMove={handlePointerMove}
      onMouseUp={handlePointerEnd}
      onMouseLeave={dragging ? handlePointerEnd : undefined}
      onTouchStart={handlePointerDown}
      onTouchMove={handlePointerMove}
      onTouchEnd={handlePointerEnd}
    >
      <div
        className="absolute bg-[#ff3b30] flex items-center justify-end pr-6 rounded-2xl"
        style={{ top: 3, right: 3, bottom: 3, left: 3 }}
      >
        <span className="flex items-center justify-center h-9 w-9 text-white">
          <Trash2 className="w-5 h-5" aria-hidden="true" />
        </span>
      </div>
      <article
        className="flex items-center justify-between px-1.5 py-2.5 rounded-2xl bg-white shadow-sm transition-transform"
        style={{ transform: `translateX(${dragX}px)` }}
      >
        <div className="flex items-center gap-3">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center ${bg}`}
          >
            {icon}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="text-[15px] font-medium text-[#1f2933]">
                {title}
              </h3>
              {subtitle && (
                <span className="text-[12px] text-[#3d6d79]/60">
                  • {subtitle}
                </span>
              )}
            </div>
            <p className="text-[12px] text-[#3d6d79]/55">
              {formatTime(event.timestamp)}
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}
