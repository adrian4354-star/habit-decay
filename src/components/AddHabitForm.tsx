"use client";

import { useState, type FormEvent } from "react";
import { HALF_LIVES } from "@/lib/habits";

interface Props {
  onAdd: (name: string, halfLifeHours: number) => void;
}

export function AddHabitForm({ onAdd }: Props) {
  const [name, setName] = useState("");
  const [halfLife, setHalfLife] = useState(24);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    onAdd(trimmed, halfLife);
    setName("");
  }

  return (
    <form onSubmit={handleSubmit} className="bg-gray-50 rounded-2xl p-5 mb-8 border border-gray-200">
      <input
        className="w-full bg-white rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500 placeholder:text-gray-400 border border-gray-200 mb-3"
        placeholder="New habit name..."
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <div className="flex gap-2 mb-3">
        {HALF_LIVES.map((hl) => (
          <button
            key={hl.hours}
            type="button"
            onClick={() => setHalfLife(hl.hours)}
            className={`flex-1 text-xs py-1.5 rounded-lg border transition-colors cursor-pointer ${
              halfLife === hl.hours
                ? "bg-indigo-600 border-indigo-500 text-white"
                : "bg-white border-gray-200 text-gray-500 hover:border-gray-400"
            }`}
          >
            {hl.label}
          </button>
        ))}
      </div>
      <button
        type="submit"
        className="w-full bg-indigo-600 hover:bg-indigo-500 transition-colors rounded-lg py-2.5 text-sm font-medium cursor-pointer text-white"
      >
        Add Habit
      </button>
    </form>
  );
}
