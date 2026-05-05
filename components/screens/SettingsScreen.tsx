"use client";

import { useState } from "react";
import { useCycleStore, useIsDark } from "@/store/cycleStore";
import { format } from "date-fns";

function Toggle({
  checked,
  onChange,
  isDark,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  isDark: boolean;
}) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="relative shrink-0 w-12 h-7 rounded-full transition-colors duration-200"
      style={{
        backgroundColor: checked
          ? isDark ? "#A78BFA" : "#1a1a1a"
          : isDark ? "#3A3A40" : "#E5E7EB",
      }}
    >
      <span
        className="absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200"
        style={{ transform: checked ? "translateX(20px)" : "translateX(0)" }}
      />
    </button>
  );
}

export default function SettingsScreen() {
  const { cycleData, setCycleData, notificationPrefs, setNotificationPrefs, setScreen, theme, setTheme } = useCycleStore();
  const isDark = useIsDark();

  const [editing, setEditing] = useState(false);
  const [dateVal, setDateVal] = useState(cycleData?.lastPeriodDate ?? "");
  const [lengthVal, setLengthVal] = useState(cycleData?.cycleLength ?? 28);

  function saveEdit() {
    if (!dateVal || !cycleData) return;
    setCycleData({ ...cycleData, lastPeriodDate: dateVal, cycleLength: lengthVal });
    setEditing(false);
  }

  const today = format(new Date(), "yyyy-MM-dd");
  const cardBg     = isDark ? "#1A1A1E" : "#fff";
  const cardBorder = isDark ? "#2A2A2E" : "#F3F4F6";
  const divider    = isDark ? "#252528" : "#F9FAFB";
  const textPrimary = isDark ? "#F2F2F5" : "#111827";
  const textSecondary = isDark ? "#8A8A95" : "#6B7280";
  const btnBg   = isDark ? "#2A2A2E" : "#F3F4F6";
  const btnText = isDark ? "#D1D1D8" : "#374151";
  const primaryBg   = isDark ? "#F2F2F5" : "#1a1a1a";
  const primaryText = isDark ? "#0C0C0E" : "#fff";

  return (
    <div className="h-screen flex flex-col bg-[#FAFAF9] dark:bg-[#0C0C0E]">
      <div className="flex-1 overflow-y-auto no-scrollbar mb-nav">
        <div className="px-4 pt-12 pb-4 max-w-lg mx-auto screen-enter">
          <h1 className="text-2xl font-bold mb-6" style={{ color: textPrimary }}>Settings</h1>

          {/* ─── Appearance ─── */}
          <div className="rounded-2xl overflow-hidden mb-4" style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}>
            <div className="px-5 py-4" style={{ borderBottom: `1px solid ${divider}` }}>
              <p className="text-sm font-semibold" style={{ color: textPrimary }}>Appearance</p>
            </div>
            <div className="px-5 py-4">
              <div
                className="flex rounded-xl p-1 gap-1"
                style={{ backgroundColor: isDark ? "#252528" : "#F3F4F6" }}
              >
                {(["light", "dark"] as const).map((t) => {
                  const active = theme === t;
                  return (
                    <button
                      key={t}
                      onClick={() => setTheme(t)}
                      className="flex-1 min-h-[40px] rounded-lg flex items-center justify-center gap-2 text-sm font-semibold transition-all"
                      style={{
                        backgroundColor: active ? (isDark ? "#1A1A1E" : "#fff") : "transparent",
                        color:           active ? textPrimary : textSecondary,
                        boxShadow:       active ? "0 1px 3px rgba(0,0,0,0.12)" : "none",
                      }}
                    >
                      <span>{t === "light" ? "☀️" : "🌙"}</span>
                      <span className="capitalize">{t}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ─── Cycle Info ─── */}
          <div className="rounded-2xl overflow-hidden mb-4" style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}>
            <div className="px-5 py-4 flex items-center justify-between" style={{ borderBottom: `1px solid ${divider}` }}>
              <p className="text-sm font-semibold" style={{ color: textPrimary }}>Cycle Info</p>
              <button
                onClick={() => setEditing((e) => !e)}
                className="text-xs font-medium underline min-h-[44px] px-2 flex items-center"
                style={{ color: textSecondary }}
              >
                {editing ? "Cancel" : "Edit"}
              </button>
            </div>

            {editing ? (
              <div className="px-5 py-4 space-y-4">
                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: textSecondary }}>
                    Last period start date
                  </label>
                  <input
                    type="date"
                    value={dateVal}
                    max={today}
                    onChange={(e) => setDateVal(e.target.value)}
                    className="w-full rounded-xl px-4 py-3 text-base focus:outline-none"
                    style={{
                      backgroundColor: isDark ? "#252528" : "#F9FAFB",
                      border: `1px solid ${cardBorder}`,
                      color: textPrimary,
                    }}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: textSecondary }}>
                    Cycle length (days)
                  </label>
                  <div
                    className="flex items-center gap-4 rounded-xl px-4 py-2"
                    style={{ border: `1px solid ${cardBorder}`, backgroundColor: isDark ? "#252528" : "#F9FAFB" }}
                  >
                    <button
                      onClick={() => setLengthVal((l) => Math.max(21, l - 1))}
                      className="w-10 h-10 rounded-full flex items-center justify-center font-bold"
                      style={{ backgroundColor: btnBg, color: btnText }}
                    >
                      −
                    </button>
                    <span className="flex-1 text-center text-xl font-bold" style={{ color: textPrimary }}>
                      {lengthVal}
                    </span>
                    <button
                      onClick={() => setLengthVal((l) => Math.min(35, l + 1))}
                      className="w-10 h-10 rounded-full flex items-center justify-center font-bold"
                      style={{ backgroundColor: btnBg, color: btnText }}
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  onClick={saveEdit}
                  className="w-full min-h-[48px] rounded-xl text-sm font-semibold"
                  style={{ backgroundColor: primaryBg, color: primaryText }}
                >
                  Save Changes
                </button>
              </div>
            ) : (
              <div className="px-5 py-4 space-y-3">
                {[
                  {
                    label: "Last period",
                    value: cycleData?.lastPeriodDate
                      ? format(new Date(cycleData.lastPeriodDate), "MMM d, yyyy")
                      : "—",
                  },
                  { label: "Cycle length", value: `${cycleData?.cycleLength ?? 28} days` },
                ].map((row) => (
                  <div key={row.label} className="flex justify-between items-center">
                    <span className="text-sm" style={{ color: textSecondary }}>{row.label}</span>
                    <span className="text-sm font-medium" style={{ color: textPrimary }}>{row.value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ─── Notifications ─── */}
          <div className="rounded-2xl overflow-hidden mb-4" style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}>
            <div className="px-5 py-4" style={{ borderBottom: `1px solid ${divider}` }}>
              <p className="text-sm font-semibold" style={{ color: textPrimary }}>Notifications</p>
            </div>
            <div className="px-5">
              {[
                { key: "daily"       as const, label: "Daily update",       desc: "Morning phase reminder" },
                { key: "phaseChange" as const, label: "Phase change alerts", desc: "When phase shifts" },
                { key: "nudges"      as const, label: "Smart nudges",        desc: "Tension & opportunity windows" },
              ].map((item) => (
                <div
                  key={item.key}
                  className="flex items-center justify-between min-h-[60px] py-2"
                  style={{ borderBottom: `1px solid ${divider}` }}
                >
                  <div>
                    <p className="text-sm font-medium" style={{ color: textPrimary }}>{item.label}</p>
                    <p className="text-xs" style={{ color: textSecondary }}>{item.desc}</p>
                  </div>
                  <Toggle
                    checked={notificationPrefs[item.key]}
                    onChange={(v) => setNotificationPrefs({ [item.key]: v })}
                    isDark={isDark}
                  />
                </div>
              ))}
              {/* last row no border */}
              <div style={{ height: "1px" }} />
            </div>
          </div>

          {/* ─── About ─── */}
          <div className="rounded-2xl overflow-hidden mb-4" style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}>
            <div className="px-5 py-4 space-y-3">
              <div className="flex justify-between items-center min-h-[44px]">
                <span className="text-sm" style={{ color: textPrimary }}>Version</span>
                <span className="text-sm" style={{ color: textSecondary }}>MVP 1.0</span>
              </div>
              <button
                onClick={() => setScreen("input")}
                className="text-sm w-full text-left min-h-[44px] flex items-center"
                style={{ color: textPrimary }}
              >
                Reconfigure cycle →
              </button>
            </div>
          </div>

          {/* ─── Disclaimer ─── */}
          <div
            className="rounded-2xl px-5 py-4"
            style={{
              backgroundColor: isDark ? "#18120A" : "#FFFBEB",
              border: `1px solid ${isDark ? "#3A2A10" : "#FDE68A"}`,
            }}
          >
            <p className="text-xs font-semibold mb-1" style={{ color: isDark ? "#FCD34D" : "#92400E" }}>
              Important Disclaimer
            </p>
            <p className="text-xs leading-relaxed" style={{ color: isDark ? "#D97706" : "#78350F" }}>
              HerPhase is a general relationship awareness guide — not a medical tool. Every woman is
              different. Cycle lengths vary and individual experiences differ widely. Always communicate
              directly with your partner.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom nav (inline duplicate for settings active state) */}
      <nav
        className="fixed bottom-0 left-0 right-0 flex items-center justify-around px-4 z-50 nav-safe-height nav-safe-pb"
        style={{
          backgroundColor: isDark ? "#161618" : "#fff",
          borderTop: `1px solid ${isDark ? "#252528" : "#F3F4F6"}`,
        }}
      >
        {[
          { label: "Home", screen: "dashboard" as const, icon: "⌂" },
          { label: "Settings", screen: "settings" as const, icon: "⚙" },
        ].map((item) => {
          const active = item.screen === "settings";
          return (
            <button
              key={item.screen}
              onClick={() => setScreen(item.screen)}
              className="flex flex-col items-center gap-0.5 px-6 min-h-[44px] justify-center"
            >
              <span className="text-xl" style={{ opacity: active ? 1 : 0.4 }}>
                {item.icon}
              </span>
              <span
                className="text-[10px] font-medium"
                style={{ color: active ? textPrimary : "#9CA3AF" }}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
