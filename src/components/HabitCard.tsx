import { type Habit, healthLabel, healthBadge, timeAgo } from "@/lib/habits";
import { HealthRing } from "./HealthRing";

interface Props {
  habit: Habit;
  health: number;
  onCharge: (id: string) => void;
  onRemove: (id: string) => void;
}

export function HabitCard({ habit, health, onCharge, onRemove }: Props) {
  return (
    <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200">
      <div className="flex items-center gap-4">
        <HealthRing health={health} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-0.5">
            <p className="font-semibold text-base truncate">{habit.name}</p>
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ml-2 shrink-0 ${healthBadge(health)}`}>
              {healthLabel(health)}
            </span>
          </div>
          <p className="text-xs text-gray-400">Last done {timeAgo(habit.lastDone)}</p>
        </div>
      </div>

      <div className="flex gap-2 mt-4">
        <button
          onClick={() => onCharge(habit.id)}
          className="flex-1 bg-gray-100 hover:bg-gray-200 transition-colors rounded-xl py-2 text-sm font-medium cursor-pointer text-gray-700"
        >
          Done
        </button>
        <button
          onClick={() => onRemove(habit.id)}
          className="px-4 text-gray-400 hover:text-red-400 transition-colors text-sm cursor-pointer"
        >
          Remove
        </button>
      </div>
    </div>
  );
}
