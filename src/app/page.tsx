"use client";

import { useMemo } from "react";
import { getHealth } from "@/lib/habits";
import { useHabits } from "@/hooks/useHabits";
import { AddHabitForm } from "@/components/AddHabitForm";
import { HabitCard } from "@/components/HabitCard";

export default function Home() {
  const { habits, add, charge, remove } = useHabits();

  const sorted = useMemo(
    () =>
      [...habits]
        .map((habit) => ({ habit, health: getHealth(habit) }))
        .sort((a, b) => a.health - b.health),
    [habits]
  );

  return (
    <main className="min-h-screen bg-white text-gray-900 flex flex-col items-center py-16 px-4">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold mb-1 tracking-tight">Habit Decay</h1>
        <p className="text-gray-500 text-sm mb-10">Habits decay over time. Keep them alive.</p>

        <AddHabitForm onAdd={add} />

        {sorted.length === 0 ? (
          <p className="text-center text-gray-400 text-sm mt-20">No habits yet. Add one above.</p>
        ) : (
          <div className="flex flex-col gap-4">
            {sorted.map(({ habit, health }) => (
              <HabitCard
                key={habit.id}
                habit={habit}
                health={health}
                onCharge={charge}
                onRemove={remove}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
