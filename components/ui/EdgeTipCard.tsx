"use client";

import { Phase } from "@/lib/cycleEngine";
import { PHASE_CONTENT } from "@/lib/phaseContent";
import { useIsDark } from "@/store/cycleStore";

interface EdgeTipCardProps {
  phase: Phase;
}

export default function EdgeTipCard({ phase }: EdgeTipCardProps) {
  const content = PHASE_CONTENT[phase];
  const isDark = useIsDark();
  const bg = isDark ? content.darkBgColor : content.bgColor;
  const tipText = isDark ? "#D1D1D8" : "#1F2937";

  return (
    <div
      className="rounded-2xl px-5 py-4 flex gap-3 items-start"
      style={{ backgroundColor: bg }}
    >
      <span className="text-2xl mt-0.5 shrink-0">💡</span>
      <div>
        <p
          className="text-xs font-semibold uppercase tracking-wide mb-1"
          style={{ color: content.color }}
        >
          Edge Tip
        </p>
        <p className="text-sm font-medium leading-snug" style={{ color: tipText }}>
          {content.edgeTip}
        </p>
      </div>
    </div>
  );
}
