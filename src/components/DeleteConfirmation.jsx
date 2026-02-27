import React from "react";
import { AlertTriangle } from "lucide-react";

export function DeleteConfirmation({ open, onCancel, onConfirm }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-xs rounded-2xl bg-white p-4 shadow-xl">
        <div className="flex items-start gap-3">
          <div className="mt-0.5">
            <div className="w-8 h-8 rounded-full bg-rose-50 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4 text-rose-600" />
            </div>
          </div>
          <div className="flex-1">
            <h2 className="text-sm font-semibold text-slate-900">
              Delete entry?
            </h2>
            <p className="text-xs text-slate-600 mt-1">
              This action cannot be undone. If this was a mistake, you can log a
              new event afterwards.
            </p>
            <div className="mt-4 flex gap-2 justify-end">
              <button
                type="button"
                className="px-3 py-1.5 rounded-full text-xs font-medium text-slate-700 bg-slate-100"
                onClick={onCancel}
              >
                Cancel
              </button>
              <button
                type="button"
                className="px-3 py-1.5 rounded-full text-xs font-semibold text-white bg-rose-600"
                onClick={onConfirm}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
