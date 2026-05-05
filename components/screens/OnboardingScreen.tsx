"use client";

import { useState } from "react";
import { useCycleStore, useIsDark } from "@/store/cycleStore";

const SLIDES = [
  {
    emoji: "🔄",
    title: "Every cycle affects mood, energy, and connection.",
    body: "Her hormones shift every week — and those shifts shape how she feels, communicates, and connects with you.",
  },
  {
    emoji: "⏱",
    title: "Timing changes everything in relationships.",
    body: "The same conversation can go beautifully one week and sideways the next — not because anything is wrong, but because of where she is in her cycle.",
  },
  {
    emoji: "✅",
    title: "Know what to do, what to avoid, and when it matters most.",
    body: "HerPhase gives you a clear, daily read so you can show up for her at the right time, in the right way.",
  },
];

export default function OnboardingScreen() {
  const [slide, setSlide] = useState(0);
  const { setScreen, setOnboardingComplete } = useCycleStore();
  const isDark = useIsDark();

  const isLast = slide === SLIDES.length - 1;
  const current = SLIDES[slide];

  function handleNext() {
    if (isLast) {
      setOnboardingComplete(true);
      setScreen("input");
    } else {
      setSlide((s) => s + 1);
    }
  }

  const activeDot = isDark ? "#F2F2F5" : "#1a1a1a";
  const inactiveDot = isDark ? "#3A3A40" : "#D1D5DB";

  return (
    <div className="h-screen flex flex-col bg-[#FAFAF9] dark:bg-[#0C0C0E]">
      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
        <div key={slide} className="screen-enter flex flex-col items-center gap-6 w-full max-w-sm mx-auto">
          <div className="w-20 h-20 rounded-3xl bg-white dark:bg-[#1A1A1E] shadow-sm border border-gray-100 dark:border-[#2A2A2E] flex items-center justify-center text-5xl">
            {current.emoji}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 leading-snug text-balance">
              {current.title}
            </h2>
            <p className="mt-3 text-gray-500 dark:text-gray-400 text-base leading-relaxed">
              {current.body}
            </p>
          </div>
        </div>
      </div>

      <div className="px-6 pb-10 flex flex-col items-center gap-6">
        {/* Progress dots */}
        <div className="flex gap-2 items-center">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlide(i)}
              className="rounded-full transition-all duration-300 min-w-[2rem] min-h-[2rem] flex items-center justify-center"
              aria-label={`Go to slide ${i + 1}`}
            >
              <span
                className="rounded-full block transition-all duration-300"
                style={{
                  width: i === slide ? "20px" : "8px",
                  height: "8px",
                  backgroundColor: i === slide ? activeDot : inactiveDot,
                }}
              />
            </button>
          ))}
        </div>

        <button
          onClick={handleNext}
          className="w-full max-w-sm min-h-[52px] py-3.5 rounded-2xl font-semibold text-base transition-all active:scale-[0.98]"
          style={{
            backgroundColor: isLast ? (isDark ? "#F2F2F5" : "#1a1a1a") : "transparent",
            color: isLast ? (isDark ? "#0C0C0E" : "#fff") : (isDark ? "#555560" : "#9CA3AF"),
          }}
        >
          {isLast ? "Get Started" : "Next →"}
        </button>
      </div>
    </div>
  );
}
