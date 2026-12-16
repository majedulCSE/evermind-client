"use client";

import { shortDay } from "@/lib/utils";

// one square per day (oldest first), 7 rows per column like a calendar heatmap
export default function ActivityHeatmap({ activity = [] }) {
  const shade = (n) => (n === 0 ? "var(--surface-2)" : `color-mix(in srgb, var(--accent) ${Math.min(100, 30 + n * 25)}%, transparent)`);
  return (
    <div className="overflow-x-auto pb-1">
      <div className="grid w-max grid-flow-col grid-rows-7 gap-1" role="img" aria-label="Your activity over the last 16 weeks">
        {activity.map((d) => (
          <span key={d.date} title={`${shortDay(d.date)}: ${d.count} ${d.count === 1 ? "action" : "actions"}`} className="h-3.5 w-3.5 rounded-[3px]" style={{ background: shade(d.count) }} />
        ))}
      </div>
    </div>
  );
}
