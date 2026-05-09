"use client";

import { useState, useEffect } from "react";
import { type Habit } from "@/lib/habits";

function loadFromStorage(): Habit[] {
  try {
    const saved = localStorage.getItem("habit-decay");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function useHabits() {
  const [habits, setHabits] = useState<Habit[]>(() =>
    typeof window === "undefined" ? [] : loadFromStorage()
  );
  const [, setTick] = useState(0);

  useEffect(() => {
    localStorage.setItem("habit-decay", JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 10_000);
    return () => clearInterval(id);
  }, []);

  function add(name: string, halfLifeHours: number) {
    setHabits((prev) => [
      ...prev,
      { id: crypto.randomUUID(), name, lastDone: Date.now(), halfLifeHours },
    ]);
  }

  function charge(id: string) {
    setHabits((prev) =>
      prev.map((h) => (h.id === id ? { ...h, lastDone: Date.now() } : h))
    );
  }

  function remove(id: string) {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  }

  return { habits, add, charge, remove };
}
