import React, { useState } from "react";
import { groupEventsByDay, formatDateHeader } from "../utils/dateHelpers.js";
import { EventCard } from "./EventCard.jsx";

export function Timeline({ events, onDeleteEvent }) {
  const [tab, setTab] = useState("potty");
  const pottyEvents = events.filter(
    (e) => e.type === "poop" || e.type === "pee"
  );
  const foodEvents = events.filter((e) => e.type === "food");
  const pottyGroups = groupEventsByDay(pottyEvents);
  const foodGroups = groupEventsByDay(foodEvents);

  return (
    <div className="pt-2 h-full flex flex-col">
      <div className="mb-5 inline-flex bg-white/70 rounded-full p-1 text-[11px] border border-white/80 backdrop-blur shadow-sm">
        <button
          type="button"
          className={`px-3 py-1 rounded-full font-medium transition ${
            tab === "potty"
              ? "bg-[#3d6d79] text-white shadow-sm"
              : "text-[#3d6d79]/70"
          }`}
          onClick={() => setTab("potty")}
        >
          Potty
        </button>
        <button
          type="button"
          className={`px-3 py-1 rounded-full font-medium transition ${
            tab === "food"
              ? "bg-[#3d6d79] text-white shadow-sm"
              : "text-[#3d6d79]/70"
          }`}
          onClick={() => setTab("food")}
        >
          Meals
        </button>
      </div>

      <div className="flex-1 overflow-y-auto pr-1 -mr-1">
        {tab === "potty" ? (
          pottyGroups.length === 0 ? (
            <p className="text-sm text-[#3d6d79]/60 mt-4 text-center">
              No potty events yet.
            </p>
          ) : (
            <div className="space-y-5">
              {pottyGroups.map(({ dateKey, events: dayEvents }) => (
                <div key={`potty-${dateKey}`}>
                  <h3 className="text-[11px] font-semibold uppercase tracking-wide text-[#3d6d79]/55 mb-1.5">
                    {formatDateHeader(dayEvents[0].timestamp)}
                  </h3>
                  <div className="space-y-2">
                    {dayEvents.map((event) => (
                      <EventCard
                        key={event.id}
                        event={event}
                        onDelete={() => onDeleteEvent(event.id)}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )
        ) : foodGroups.length === 0 ? (
          <p className="text-sm text-[#3d6d79]/60 mt-4 text-center">
            No meals logged yet.
          </p>
        ) : (
          <div className="space-y-5">
            {foodGroups.map(({ dateKey, events: dayEvents }) => (
              <div key={`food-${dateKey}`}>
                <h3 className="text-[11px] font-semibold uppercase tracking-wide text-[#3d6d79]/55 mb-1.5">
                  {formatDateHeader(dayEvents[0].timestamp)}
                </h3>
                <div className="space-y-2">
                  {dayEvents.map((event) => (
                    <EventCard
                      key={event.id}
                      event={event}
                      onDelete={() => onDeleteEvent(event.id)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
