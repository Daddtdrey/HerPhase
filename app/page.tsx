"use client";

import { useEffect, useState } from "react";
import { useCycleStore } from "@/store/cycleStore";
import SplashScreen from "@/components/screens/SplashScreen";
import OnboardingScreen from "@/components/screens/OnboardingScreen";
import InputScreen from "@/components/screens/InputScreen";
import Dashboard from "@/components/screens/Dashboard";
import NotificationsSetup from "@/components/screens/NotificationsSetup";
import SettingsScreen from "@/components/screens/SettingsScreen";

export default function App() {
  const { currentScreen } = useCycleStore();
  // Prevent hydration mismatch — only render after client hydration
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="h-screen flex items-center justify-center bg-[#FAFAF9]" />
    );
  }

  switch (currentScreen) {
    case "splash":
      return <SplashScreen />;
    case "onboarding":
      return <OnboardingScreen />;
    case "input":
      return <InputScreen />;
    case "dashboard":
      return <Dashboard />;
    case "notifications-setup":
      return <NotificationsSetup />;
    case "settings":
      return <SettingsScreen />;
    default:
      return <SplashScreen />;
  }
}
