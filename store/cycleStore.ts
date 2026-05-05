"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CycleData } from "@/lib/cycleEngine";

export type AppScreen =
  | "splash"
  | "onboarding"
  | "input"
  | "dashboard"
  | "notifications-setup"
  | "settings"
  | "calendar"
  | "insights";

export type Theme = "light" | "dark";

export interface NotificationPrefs {
  daily: boolean;
  phaseChange: boolean;
  nudges: boolean;
}

interface CycleStore {
  currentScreen: AppScreen;
  setScreen: (screen: AppScreen) => void;

  onboardingComplete: boolean;
  setOnboardingComplete: (v: boolean) => void;

  cycleData: CycleData | null;
  setCycleData: (data: CycleData) => void;

  notificationPrefs: NotificationPrefs;
  setNotificationPrefs: (prefs: Partial<NotificationPrefs>) => void;
  notificationsSetupComplete: boolean;
  setNotificationsSetupComplete: (v: boolean) => void;

  theme: Theme;
  setTheme: (theme: Theme) => void;
}

export const useCycleStore = create<CycleStore>()(
  persist(
    (set) => ({
      currentScreen: "splash",
      setScreen: (screen) => set({ currentScreen: screen }),

      onboardingComplete: false,
      setOnboardingComplete: (v) => set({ onboardingComplete: v }),

      cycleData: null,
      setCycleData: (data) => set({ cycleData: data }),

      notificationPrefs: { daily: true, phaseChange: true, nudges: true },
      setNotificationPrefs: (prefs) =>
        set((state) => ({
          notificationPrefs: { ...state.notificationPrefs, ...prefs },
        })),
      notificationsSetupComplete: false,
      setNotificationsSetupComplete: (v) =>
        set({ notificationsSetupComplete: v }),

      theme: "light",
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: "herphase-storage",
      partialize: (state) => ({
        onboardingComplete: state.onboardingComplete,
        cycleData: state.cycleData,
        notificationPrefs: state.notificationPrefs,
        notificationsSetupComplete: state.notificationsSetupComplete,
        theme: state.theme,
      }),
    }
  )
);

export function useIsDark() {
  return useCycleStore((s) => s.theme === "dark");
}
