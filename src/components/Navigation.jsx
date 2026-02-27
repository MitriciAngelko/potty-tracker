import React from "react";
import { Clock, List } from "lucide-react";

export function Navigation({ currentView, onChangeView }) {
  return (
    <nav className="fixed bottom-4 right-4 text-[#3d6d79]">
      {currentView === "log" ? (
        <button
          type="button"
          className="flex items-center gap-1 text-sm"
          onClick={() => onChangeView("history")}
        >
          <List className="w-4 h-4" />
          <span className="text-[13px]">history</span>
        </button>
      ) : (
        <button
          type="button"
          className="flex items-center gap-1 text-sm"
          onClick={() => onChangeView("log")}
        >
          <Clock className="w-4 h-4" />
          <span className="text-[13px]">back to log</span>
        </button>
      )}
    </nav>
  );
}
