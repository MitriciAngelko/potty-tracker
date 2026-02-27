import React, { useState } from "react";
import { Bone, Plus, X } from "lucide-react";

const suggestions = ["Dry kibble", "Wet food", "Treats", "Chicken & rice"];

export function FoodLog({ open, onClose, onAddFood }) {
  if (!open) return null;

  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAddFood({ name: name.trim(), amount: amount.trim() || null });
    setName("");
    setAmount("");
  };

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-[#3d6d79]/20 backdrop-blur-sm">
      <div className="w-full max-w-sm rounded-3xl border border-white/70 bg-white/80 px-4 py-4 shadow-xl">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#3d6d79]/10 flex items-center justify-center">
              <Bone className="w-4 h-4 text-[#3d6d79]" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#3d6d79] uppercase tracking-wide">
                Meals
              </p>
              <p className="text-[11px] text-[#3d6d79]/70">
                Log what and how much your dog eats.
              </p>
            </div>
          </div>
          <button
            type="button"
            className="p-1 rounded-full text-[#3d6d79] hover:bg-[#3d6d79]/10 active:scale-95 transition"
            onClick={onClose}
            aria-label="Close meal log"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-2">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Food type"
              className="flex-1 rounded-full border border-[#3d6d79]/20 bg-white/80 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#3d6d79]/60"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="text"
              placeholder="Amount"
              className="w-24 rounded-full border border-[#3d6d79]/20 bg-white/80 px-2 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#3d6d79]/60"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#d69d66] text-white py-2 text-sm font-semibold active:scale-95 transition"
          >
            <Plus className="w-4 h-4" />
            Add meal
          </button>
        </form>

        <div className="mt-3 flex flex-wrap gap-2">
          {suggestions.map((item) => (
            <button
              key={item}
              type="button"
              className="px-3 py-1 rounded-full bg-white/80 text-xs text-[#3d6d79] border border-[#3d6d79]/15 active:scale-95 transition"
              onClick={() => setName(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
