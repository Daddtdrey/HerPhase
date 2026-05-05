"use client";

import { useMemo } from "react";
import { useCycleStore, useIsDark } from "@/store/cycleStore";
import { calculatePhase } from "@/lib/cycleEngine";
import { PHASE_CONTENT } from "@/lib/phaseContent";
import PhaseCircle from "@/components/ui/PhaseCircle";
import EdgeTipCard from "@/components/ui/EdgeTipCard";
import BottomNav from "@/components/ui/BottomNav";
import { format } from "date-fns";

export default function Dashboard() {
  const { cycleData } = useCycleStore();
  const isDark = useIsDark();

  const result = useMemo(() => {
    if (!cycleData) return null;
    return calculatePhase(cycleData);
  }, [cycleData]);

  if (!result || !cycleData) return null;

  const content = PHASE_CONTENT[result.phase];
  const pageBg  = isDark ? content.darkBgColor : content.bgColor;
  const cardBg  = isDark ? "#161618"  : "#fff";
  const cardBorder = isDark ? "#252528" : "#F3F4F6";
  const textPrimary = isDark ? "#F2F2F5" : "#111827";
  const textSecondary = isDark ? "#8A8A95" : "#6B7280";

  return (
    <div className="h-screen flex flex-col transition-colors duration-300" style={{ backgroundColor: pageBg }}>
      <div className="flex-1 overflow-y-auto no-scrollbar mb-nav">
        <div className="px-4 pt-12 pb-4 max-w-lg mx-auto screen-enter">

          {/* Header */}
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: textSecondary }}>
              {format(new Date(), "EEEE, MMMM d")}
            </p>
            <h1 className="text-2xl font-bold" style={{ color: textPrimary }}>
              {content.name}
            </h1>
            <p className="text-sm mt-0.5 font-medium" style={{ color: content.color }}>
              {content.subtitle}
            </p>
          </div>

          {/* Phase circle */}
          <div className="flex justify-center mb-5">
            <PhaseCircle
              phase={result.phase}
              dayOfCycle={result.dayOfCycle}
              cycleLength={cycleData.cycleLength}
            />
          </div>

          {/* Stats row */}
          <div className="flex gap-2.5 mb-4">
            {[
              { label: "Day",        value: String(result.dayOfCycle), sub: "of cycle" },
              {
                label: "Phase ends",
                value: result.daysUntilNextPhase === 0 ? "Today" : `${result.daysUntilNextPhase}d`,
                sub:   `→ ${PHASE_CONTENT[result.nextPhase].name.split(" ")[0]}`,
              },
              { label: "Next period", value: format(result.nextPeriodDate, "MMM d"), sub: "est." },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex-1 rounded-2xl px-3 py-3 text-center"
                style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}
              >
                <p className="text-[10px] font-semibold uppercase tracking-wide mb-0.5" style={{ color: textSecondary }}>
                  {stat.label}
                </p>
                <p className="text-lg font-bold leading-none" style={{ color: textPrimary }}>
                  {stat.value}
                </p>
                <p className="text-[10px] mt-0.5" style={{ color: textSecondary }}>
                  {stat.sub}
                </p>
              </div>
            ))}
          </div>

          {/* What's going on */}
          <div
            className="rounded-2xl px-4 py-4 mb-3"
            style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}
          >
            <h2 className="text-[10px] font-semibold uppercase tracking-wider mb-2" style={{ color: textSecondary }}>
              What&apos;s going on
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: isDark ? "#C8C8D0" : "#374151" }}>
              {content.whatsGoingOn}
            </p>
          </div>

          {/* What to do */}
          <div
            className="rounded-2xl px-4 py-4 mb-3"
            style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}
          >
            <h2 className="text-[10px] font-semibold uppercase tracking-wider mb-3" style={{ color: textSecondary }}>
              What to do
            </h2>
            <ul className="space-y-3">
              {content.whatToDo.map((item, i) => (
                <li key={i} className="flex gap-2.5 items-start">
                  <span className="text-base mt-0.5 shrink-0">✅</span>
                  <span className="text-sm leading-snug" style={{ color: isDark ? "#C8C8D0" : "#374151" }}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* What to avoid */}
          <div
            className="rounded-2xl px-4 py-4 mb-3"
            style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}
          >
            <h2 className="text-[10px] font-semibold uppercase tracking-wider mb-3" style={{ color: textSecondary }}>
              What to avoid
            </h2>
            <ul className="space-y-3">
              {content.whatToAvoid.map((item, i) => (
                <li key={i} className="flex gap-2.5 items-start">
                  <span className="text-base mt-0.5 shrink-0">❌</span>
                  <span className="text-sm leading-snug" style={{ color: isDark ? "#C8C8D0" : "#374151" }}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Edge tip */}
          <EdgeTipCard phase={result.phase} />

          {/* Disclaimer */}
          <p className="text-center text-xs mt-6 px-4 leading-relaxed" style={{ color: textSecondary }}>
            This is a general guide. Every woman is different — always communicate.
          </p>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
