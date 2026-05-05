"use client";

import { useEffect } from "react";
import { useCycleStore } from "@/store/cycleStore";

export default function SplashScreen() {
  const { setScreen, onboardingComplete, cycleData } = useCycleStore();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (cycleData) {
        setScreen("dashboard");
      } else if (onboardingComplete) {
        setScreen("input");
      } else {
        setScreen("onboarding");
      }
    }, 2200);
    return () => clearTimeout(timer);
  }, [cycleData, onboardingComplete, setScreen]);

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-[#FAFAF9] dark:bg-[#0C0C0E]">
      <div className="flex flex-col items-center gap-6 screen-enter">
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-rose-400 to-purple-500 flex items-center justify-center shadow-lg shadow-purple-200 dark:shadow-purple-900/40">
          <span className="text-4xl">🌙</span>
        </div>

        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 tracking-tight">
            HerPhase
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400 text-sm font-medium">
            Understand her rhythm.
            <br />
            Show up better.
          </p>
        </div>

        <div className="flex gap-1.5 mt-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-gray-300 dark:bg-gray-600"
              style={{ animation: `splashPulse 1.2s ease-in-out ${i * 0.2}s infinite` }}
            />
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes splashPulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50%       { opacity: 1;   transform: scale(1.3); }
        }
      `}</style>
    </div>
  );
}
