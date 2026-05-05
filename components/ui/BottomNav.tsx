"use client";

import { AppScreen, useCycleStore, useIsDark } from "@/store/cycleStore";

interface NavItem {
  label: string;
  screen: AppScreen;
  icon: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home",     screen: "dashboard", icon: "⌂" },
  { label: "Settings", screen: "settings",  icon: "⚙" },
];

export default function BottomNav() {
  const { currentScreen, setScreen } = useCycleStore();
  const isDark = useIsDark();
  const textActive = isDark ? "#F2F2F5" : "#1a1a1a";

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 flex items-center justify-around px-4 z-50 nav-safe-height nav-safe-pb"
      style={{
        backgroundColor: isDark ? "#161618" : "#fff",
        borderTop: `1px solid ${isDark ? "#252528" : "#F3F4F6"}`,
      }}
    >
      {NAV_ITEMS.map((item) => {
        const active = currentScreen === item.screen;
        return (
          <button
            key={item.screen}
            onClick={() => setScreen(item.screen)}
            className="flex flex-col items-center gap-0.5 px-8 min-h-[44px] justify-center transition-opacity active:opacity-60"
          >
            <span className="text-xl leading-none" style={{ opacity: active ? 1 : 0.35 }}>
              {item.icon}
            </span>
            <span
              className="text-[10px] font-semibold transition-colors"
              style={{ color: active ? textActive : "#9CA3AF" }}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
