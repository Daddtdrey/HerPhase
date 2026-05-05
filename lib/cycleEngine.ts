import { differenceInDays, addDays, startOfDay } from "date-fns";

export type Phase = "menstrual" | "follicular" | "ovulation" | "luteal";

export interface CycleData {
  lastPeriodDate: string; // ISO date string
  cycleLength: number;
  personalityType?: "quiet" | "emotional" | "irritable" | "stable";
}

export interface PhaseResult {
  phase: Phase;
  dayOfCycle: number;
  daysIntoPhase: number;
  daysUntilNextPhase: number;
  nextPeriodDate: Date;
  nextPhase: Phase;
}

// Phase boundaries scale proportionally with cycle length.
// Base is 28 days: menstrual 1-5, follicular 6-13, ovulation 14-16, luteal 17-28.
function getPhaseBoundaries(cycleLength: number): {
  menstrualEnd: number;
  follicularEnd: number;
  ovulationEnd: number;
  lutealEnd: number;
} {
  const scale = cycleLength / 28;
  return {
    menstrualEnd: Math.round(5 * scale),
    follicularEnd: Math.round(13 * scale),
    ovulationEnd: Math.round(16 * scale),
    lutealEnd: cycleLength,
  };
}

function getPhaseFromDay(day: number, cycleLength: number): Phase {
  const b = getPhaseBoundaries(cycleLength);
  if (day <= b.menstrualEnd) return "menstrual";
  if (day <= b.follicularEnd) return "follicular";
  if (day <= b.ovulationEnd) return "ovulation";
  return "luteal";
}

function getNextPhase(phase: Phase): Phase {
  const order: Phase[] = ["menstrual", "follicular", "ovulation", "luteal"];
  const idx = order.indexOf(phase);
  return order[(idx + 1) % order.length];
}

export function calculatePhase(data: CycleData): PhaseResult {
  const today = startOfDay(new Date());
  const lastPeriod = startOfDay(new Date(data.lastPeriodDate));
  const cycleLength = Math.max(21, Math.min(35, data.cycleLength));

  const rawDaysSince = differenceInDays(today, lastPeriod);
  // Map to 1-based day within current cycle
  const dayOfCycle = (((rawDaysSince % cycleLength) + cycleLength) % cycleLength) + 1;

  const phase = getPhaseFromDay(dayOfCycle, cycleLength);
  const boundaries = getPhaseBoundaries(cycleLength);

  const phaseEndDay =
    phase === "menstrual" ? boundaries.menstrualEnd :
    phase === "follicular" ? boundaries.follicularEnd :
    phase === "ovulation" ? boundaries.ovulationEnd :
    boundaries.lutealEnd;

  const phaseStartDay =
    phase === "menstrual" ? 1 :
    phase === "follicular" ? boundaries.menstrualEnd + 1 :
    phase === "ovulation" ? boundaries.follicularEnd + 1 :
    boundaries.ovulationEnd + 1;

  const daysIntoPhase = dayOfCycle - phaseStartDay;
  const daysUntilNextPhase = phaseEndDay - dayOfCycle;

  // Next period starts when the cycle resets
  const cyclesCompleted = Math.floor(rawDaysSince / cycleLength);
  const nextPeriodDate = addDays(lastPeriod, (cyclesCompleted + 1) * cycleLength);

  return {
    phase,
    dayOfCycle,
    daysIntoPhase,
    daysUntilNextPhase,
    nextPeriodDate,
    nextPhase: getNextPhase(phase),
  };
}
