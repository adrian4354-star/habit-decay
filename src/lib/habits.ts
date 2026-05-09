export interface Habit {
  id: string;
  name: string;
  lastDone: number;
  halfLifeHours: number;
}

export const HALF_LIVES = [
  { label: "Daily", hours: 24 },
  { label: "Every 2 days", hours: 48 },
  { label: "Weekly", hours: 84 },
];

export function getHealth(habit: Habit): number {
  const hoursSince = (Date.now() - habit.lastDone) / 1000 / 60 / 60;
  return Math.max(0, Math.pow(0.5, hoursSince / habit.halfLifeHours)) * 100;
}

export function healthLabel(h: number): string {
  if (h > 60) return "Healthy";
  if (h > 30) return "Fading";
  if (h > 10) return "Critical";
  return "Dead";
}

export function healthBadge(h: number): string {
  if (h > 60) return "bg-green-100 text-green-600";
  if (h > 30) return "bg-yellow-100 text-yellow-600";
  return "bg-red-100 text-red-500";
}

export function healthStroke(h: number): string {
  if (h > 60) return "#4ade80";
  if (h > 30) return "#facc15";
  return "#ef4444";
}

export function timeAgo(ts: number): string {
  const hours = (Date.now() - ts) / 1000 / 60 / 60;
  if (hours < 1) return `${Math.round(hours * 60)}m ago`;
  if (hours < 24) return `${Math.round(hours)}h ago`;
  return `${Math.round(hours / 24)}d ago`;
}
