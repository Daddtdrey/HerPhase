"use client";

import { Phase } from "@/lib/cycleEngine";
import { PHASE_CONTENT } from "@/lib/phaseContent";
import { useIsDark } from "@/store/cycleStore";

interface PhaseCircleProps {
  phase: Phase;
  dayOfCycle: number;
  cycleLength: number;
}

const PHASE_ORDER: Phase[] = ["menstrual", "follicular", "ovulation", "luteal"];

export default function PhaseCircle({ phase, dayOfCycle, cycleLength }: PhaseCircleProps) {
  const content = PHASE_CONTENT[phase];
  const isDark = useIsDark();
  const progress = (dayOfCycle / cycleLength) * 100;
  const trackColor = isDark ? "#2A2A2E" : "#E5E5E5";
  const inactiveDot = isDark ? "#3A3A40" : "#D1D5DB";

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative w-40 h-40 flex items-center justify-center">
        {/* Pulse ring */}
        <div
          className="pulse-ring absolute w-40 h-40 rounded-full"
          style={{ backgroundColor: content.color, opacity: isDark ? 0.12 : 0.15 }}
        />

        {/* SVG track + progress */}
        <svg
          className="absolute inset-0 -rotate-90"
          width="160"
          height="160"
          viewBox="0 0 160 160"
        >
          <circle cx="80" cy="80" r="62" fill="none" stroke={trackColor} strokeWidth="9" />
          <circle
            cx="80"
            cy="80"
            r="62"
            fill="none"
            stroke={content.color}
            strokeWidth="9"
            strokeDasharray={`${(progress / 100) * (2 * Math.PI * 62)} ${2 * Math.PI * 62}`}
            strokeLinecap="round"
          />
        </svg>

        {/* Center */}
        <div className="relative flex flex-col items-center z-10">
          <span className="text-4xl leading-none">{content.emoji}</span>
          <span
            className="text-xs mt-1.5 font-semibold"
            style={{ color: isDark ? "#8A8A95" : "#9CA3AF" }}
          >
            Day {dayOfCycle}
          </span>
        </div>
      </div>

      {/* Phase indicator dots */}
      <div className="flex gap-2 items-center">
        {PHASE_ORDER.map((p) => (
          <div
            key={p}
            className="rounded-full transition-all duration-300"
            style={{
              width:           p === phase ? "22px" : "8px",
              height:          "8px",
              backgroundColor: p === phase ? PHASE_CONTENT[p].color : inactiveDot,
            }}
          />
        ))}
      </div>
    </div>
  );
}
