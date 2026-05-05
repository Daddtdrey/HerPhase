"use client";

import { useState } from "react";
import { useCycleStore, useIsDark } from "@/store/cycleStore";
import { requestNotificationPermission, registerServiceWorker } from "@/lib/notifications";

interface ToggleProps {
  label: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  recommended?: boolean;
  isDark: boolean;
}

function Toggle({ label, description, checked, onChange, recommended, isDark }: ToggleProps) {
  return (
    <div className="flex items-start gap-4 py-4 border-b border-gray-100 dark:border-[#252528] last:border-0">
      <div className="flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{label}</p>
          {recommended && (
            <span className="text-xs bg-gray-100 dark:bg-[#2A2A2E] text-gray-500 dark:text-gray-400 px-2 py-0.5 rounded-full font-medium">
              Recommended
            </span>
          )}
        </div>
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{description}</p>
      </div>
      <button
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className="relative shrink-0 w-12 h-7 rounded-full transition-colors duration-200 mt-0.5"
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
    </div>
  );
}

export default function NotificationsSetup() {
  const { setScreen, notificationPrefs, setNotificationPrefs, setNotificationsSetupComplete } = useCycleStore();
  const isDark = useIsDark();
  const [loading, setLoading] = useState(false);

  async function handleEnable() {
    setLoading(true);
    try {
      const granted = await requestNotificationPermission();
      if (granted) await registerServiceWorker();
    } finally {
      setLoading(false);
      setNotificationsSetupComplete(true);
      setScreen("dashboard");
    }
  }

  function handleSkip() {
    setNotificationsSetupComplete(true);
    setScreen("dashboard");
  }

  const cardBg     = isDark ? "#1A1A1E" : "#fff";
  const cardBorder = isDark ? "#2A2A2E" : "#F3F4F6";
  const primaryBg  = isDark ? "#F2F2F5" : "#1a1a1a";
  const primaryText = isDark ? "#0C0C0E" : "#fff";

  return (
    <div className="h-screen flex flex-col bg-[#FAFAF9] dark:bg-[#0C0C0E]">
      <div className="flex-1 px-5 pt-14 pb-6 overflow-y-auto no-scrollbar max-w-lg mx-auto w-full">
        <div className="screen-enter">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-6"
            style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}
          >
            🔔
          </div>

          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Stay in sync
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-7">
            Optional. Get a gentle daily update so you never lose the plot.
          </p>

          <div
            className="rounded-2xl px-5 mb-6"
            style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}
          >
            <Toggle
              label="Daily gentle update"
              description="A quiet morning reminder of today's phase."
              checked={notificationPrefs.daily}
              onChange={(v) => setNotificationPrefs({ daily: v })}
              isDark={isDark}
            />
            <Toggle
              label="Phase change alerts"
              description="When she moves into a new phase."
              checked={notificationPrefs.phaseChange}
              onChange={(v) => setNotificationPrefs({ phaseChange: v })}
              isDark={isDark}
            />
            <Toggle
              label="Smart nudges"
              description="Tension risk warnings and opportunity windows."
              checked={notificationPrefs.nudges}
              onChange={(v) => setNotificationPrefs({ nudges: v })}
              recommended
              isDark={isDark}
            />
          </div>

          {/* Notification preview */}
          <div className="bg-gray-900 dark:bg-[#1A1A1E] dark:border dark:border-[#2A2A2E] rounded-2xl px-4 py-3.5 mb-8">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-400 to-purple-500 flex items-center justify-center shrink-0">
                <span className="text-sm">🌙</span>
              </div>
              <div>
                <p className="text-white text-xs font-semibold mb-0.5">HerPhase</p>
                <p className="text-gray-300 text-xs leading-relaxed">
                  She&apos;s in her Luteal phase today — keep things calm and reliable. Small gestures will go far.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 pb-safe flex flex-col gap-3 max-w-lg mx-auto w-full">
        <button
          onClick={handleEnable}
          disabled={loading}
          className="w-full min-h-[52px] py-3.5 rounded-2xl font-semibold text-base transition-all active:scale-[0.98]"
          style={{ backgroundColor: primaryBg, color: primaryText, opacity: loading ? 0.7 : 1 }}
        >
          {loading ? "Setting up..." : "Enable & Continue"}
        </button>
        <button
          onClick={handleSkip}
          className="w-full min-h-[44px] py-2 text-sm text-gray-400 dark:text-gray-500 font-medium"
        >
          Skip for now
        </button>
      </div>
    </div>
  );
}
