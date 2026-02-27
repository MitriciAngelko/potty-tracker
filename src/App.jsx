import React, { useState, useEffect, useRef } from "react";
import { QuickLog } from "./components/QuickLog.jsx";
import { Timeline } from "./components/Timeline.jsx";
import { Navigation } from "./components/Navigation.jsx";
import { useLocalStorage } from "./hooks/useLocalStorage.js";
import { useStreak } from "./hooks/useStreak.js";
import poopyLogo from "./assets/poopy_logo.png";
import poopyScare from "./assets/poopy_scare.png";

const VIEWS = {
  log: "log",
  history: "history"
};

export default function App() {
  const [events, setEvents] = useLocalStorage("dog-events", []);
  const { currentStreak, longestStreak, recalculateFromEvents } = useStreak(
    events
  );
  const [view, setView] = useState(VIEWS.log);
  const [showScare, setShowScare] = useState(false);
  const prevStreakRef = useRef(currentStreak);

  const addEvent = (event) => {
    const next = [event, ...events];
    setEvents(next);
    recalculateFromEvents(next);
  };

  const deleteEvent = (id) => {
    const next = events.filter((e) => e.id !== id);
    setEvents(next);
    recalculateFromEvents(next);
  };

  useEffect(() => {
    if (
      currentStreak > 0 &&
      currentStreak % 5 === 0 &&
      prevStreakRef.current !== currentStreak
    ) {
      setShowScare(true);
    }
    prevStreakRef.current = currentStreak;
  }, [currentStreak]);

  return (
    <div className="w-full max-w-md min-h-screen flex flex-col pt-4 pb-24 relative">
      <header className="px-2 pb-1 flex justify-center">
        <img
          src={poopyLogo}
          alt="Poopy logo"
          className="w-64 h-auto drop-shadow-sm"
        />
      </header>

      <main className="flex-1 px-2 pt-0 overflow-hidden flex flex-col">
        {view === VIEWS.log ? (
          <QuickLog
            onAddEvent={addEvent}
            currentStreak={currentStreak}
            longestStreak={longestStreak}
          />
        ) : (
          <Timeline events={events} onDeleteEvent={deleteEvent} />
        )}
      </main>

      <Navigation currentView={view} onChangeView={setView} />

      {showScare && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-[#3d6d79]/85"
          onClick={() => setShowScare(false)}
        >
          <img
            src={poopyScare}
            alt="Poopy scare"
            className="max-h-[70vh] w-auto drop-shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
