"use client";

import { useState } from "react";
import { useCycleStore, useIsDark } from "@/store/cycleStore";
import { CycleData } from "@/lib/cycleEngine";
import { format } from "date-fns";

const PERSONALITY_OPTIONS = [
  { value: "quiet",     label: "More quiet",      emoji: "🤫" },
  { value: "emotional", label: "More emotional",   emoji: "💭" },
  { value: "irritable", label: "More irritable",   emoji: "⚡" },
  { value: "stable",    label: "No major changes", emoji: "😌" },
] as const;

export default function InputScreen() {
  const { setCycleData, setScreen } = useCycleStore();
  const isDark = useIsDark();

  const [lastPeriodDate, setLastPeriodDate] = useState("");
  const [cycleLength, setCycleLength] = useState(28);
  const [personality, setPersonality] = useState<CycleData["personalityType"]>(undefined);

  const canSubmit = lastPeriodDate !== "";
  const today = format(new Date(), "yyyy-MM-dd");
  const sixMonthsAgo = format(new Date(Date.now() - 180 * 24 * 60 * 60 * 1000), "yyyy-MM-dd");

  function handleSubmit() {
    if (!canSubmit) return;
    setCycleData({ lastPeriodDate, cycleLength, personalityType: personality });
    setScreen("notifications-setup");
  }

  const cardBg   = isDark ? "#1A1A1E" : "#fff";
  const cardBorder = isDark ? "#2A2A2E" : "#E5E7EB";
  const btnBg    = isDark ? "#2A2A2E" : "#F3F4F6";
  const btnText  = isDark ? "#D1D1D8" : "#374151";
  const primaryBg  = isDark ? "#F2F2F5" : "#1a1a1a";
  const primaryText = isDark ? "#0C0C0E" : "#fff";
  const disabledBg  = isDark ? "#252528" : "#E5E7EB";
  const disabledText = isDark ? "#555560" : "#9CA3AF";

  return (
    <div className="h-screen flex flex-col bg-[#FAFAF9] dark:bg-[#0C0C0E] overflow-y-auto no-scrollbar">
      <div className="flex-1 px-5 pt-14 pb-10 max-w-lg mx-auto w-full">

        <div className="mb-8 screen-enter">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Let&apos;s map her cycle.
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400 text-sm">
            This stays on your device — nothing is shared or stored remotely.
          </p>
        </div>

        {/* Last period date */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            When did her last period start?
          </label>
          <input
            type="date"
            value={lastPeriodDate}
            onChange={(e) => setLastPeriodDate(e.target.value)}
            max={today}
            min={sixMonthsAgo}
            className="w-full rounded-xl px-4 py-3.5 text-base focus:outline-none focus:ring-2 focus:ring-gray-300 dark:focus:ring-gray-600"
            style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}`, color: isDark ? "#F2F2F5" : "#111" }}
          />
        </div>

        {/* Cycle length */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Average cycle length
            <span className="ml-2 text-gray-400 font-normal">(default: 28)</span>
          </label>
          <div
            className="flex items-center gap-4 rounded-xl px-4 py-3"
            style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}
          >
            <button
              onClick={() => setCycleLength((l) => Math.max(21, l - 1))}
              className="w-11 h-11 rounded-full flex items-center justify-center text-xl font-bold active:opacity-70"
              style={{ backgroundColor: btnBg, color: btnText }}
            >
              −
            </button>
            <div className="flex-1 text-center">
              <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">{cycleLength}</span>
              <span className="ml-1 text-gray-400 text-sm">days</span>
            </div>
            <button
              onClick={() => setCycleLength((l) => Math.min(35, l + 1))}
              className="w-11 h-11 rounded-full flex items-center justify-center text-xl font-bold active:opacity-70"
              style={{ backgroundColor: btnBg, color: btnText }}
            >
              +
            </button>
          </div>
          <p className="mt-1.5 text-xs text-gray-400 pl-1">Range: 21–35 days</p>
        </div>

        {/* Personality picker */}
        <div className="mb-8">
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            How does she tend to show it?
            <span className="ml-2 text-gray-400 font-normal">(optional)</span>
          </label>
          <div className="grid grid-cols-2 gap-2">
            {PERSONALITY_OPTIONS.map((opt) => {
              const selected = personality === opt.value;
              return (
                <button
                  key={opt.value}
                  onClick={() => setPersonality(selected ? undefined : opt.value)}
                  className="flex items-center gap-2.5 px-4 min-h-[52px] rounded-xl border text-left transition-all active:scale-[0.97]"
                  style={{
                    backgroundColor: selected ? primaryBg : cardBg,
                    borderColor:     selected ? primaryBg : cardBorder,
                    color:           selected ? primaryText : btnText,
                  }}
                >
                  <span className="text-lg">{opt.emoji}</span>
                  <span className="text-sm font-medium">{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <button
          onClick={handleSubmit}
          disabled={!canSubmit}
          className="w-full min-h-[52px] py-3.5 rounded-2xl font-semibold text-base transition-all active:scale-[0.98]"
          style={{
            backgroundColor: canSubmit ? primaryBg : disabledBg,
            color:           canSubmit ? primaryText : disabledText,
            cursor:          canSubmit ? "pointer" : "not-allowed",
          }}
        >
          See Insights →
        </button>
      </div>
    </div>
  );
}
