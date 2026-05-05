import { Phase } from "./cycleEngine";

export interface PhaseContent {
  name: string;
  subtitle: string;
  emoji: string;
  color: string;
  bgColor: string;
  darkBgColor: string;
  ringColor: string;
  textColor: string;
  tone: string;
  whatsGoingOn: string;
  whatToDo: string[];
  whatToAvoid: string[];
  edgeTip: string;
  notificationText: string;
}

export const PHASE_CONTENT: Record<Phase, PhaseContent> = {
  menstrual: {
    name: "Menstrual Phase",
    subtitle: "Low energy — be her anchor",
    emoji: "🩸",
    color: "#C2525A",
    bgColor: "#FDF0F1",
    darkBgColor: "#1C0A0C",
    ringColor: "ring-rose-300",
    textColor: "text-rose-700",
    tone: "Calm, gentle, protective",
    whatsGoingOn:
      "Her energy is at its lowest right now, and her body is doing real work. Emotional sensitivity is heightened — she may feel more withdrawn or tender than usual.",
    whatToDo: [
      "Give her space without disappearing — quiet presence matters",
      "Offer comfort: her favorite food, warmth, or just sitting nearby",
      "Let her set the pace — follow her energy, don't push yours",
    ],
    whatToAvoid: [
      "Any pressure — plans, long talks, or expectations",
      "Making it about you or your needs right now",
      "Dismissing how she feels with \"you'll be fine\"",
    ],
    edgeTip: "Presence matters more than words right now.",
    notificationText:
      "She's in her Menstrual phase — quiet presence and zero pressure today.",
  },

  follicular: {
    name: "Follicular Phase",
    subtitle: "Energy rising — build momentum",
    emoji: "🌱",
    color: "#4A7C59",
    bgColor: "#F0F7F2",
    darkBgColor: "#081510",
    ringColor: "ring-emerald-300",
    textColor: "text-emerald-700",
    tone: "Light, optimistic, fresh energy",
    whatsGoingOn:
      "Her energy and mood are both climbing. She's more open to connection, conversation, and new ideas — this is a window where things can genuinely move forward.",
    whatToDo: [
      "Suggest dates or activities — she's receptive and open right now",
      "Have real conversations and make plans together",
      "Be playful and match her rising energy — she'll notice",
    ],
    whatToAvoid: [
      "Being passive or distant when she has energy to connect",
      "Letting momentum stall when she's ready to build it",
    ],
    edgeTip: "This is a good time to build momentum together.",
    notificationText:
      "She's in her Follicular phase — energy is rising. Suggest something fun today.",
  },

  ovulation: {
    name: "Ovulation Phase",
    subtitle: "Peak energy — show up fully",
    emoji: "🔥",
    color: "#C47B2B",
    bgColor: "#FEF7EE",
    darkBgColor: "#18100A",
    ringColor: "ring-amber-300",
    textColor: "text-amber-700",
    tone: "Confident, magnetic, high energy",
    whatsGoingOn:
      "She's at her peak — highest confidence, social energy, and openness to connection. She'll feel your attention more acutely right now, for better or worse.",
    whatToDo: [
      "Flirt, compliment, and be fully present — she's at her most expressive",
      "Plan something exciting or meaningful — she'll appreciate the effort",
      "Express appreciation openly — it lands deeper in this window",
    ],
    whatToAvoid: [
      "Being passive or distracted when she has energy to give",
      "Neglecting attention — this window is short and she'll notice",
    ],
    edgeTip: "She's at her most expressive — match that energy.",
    notificationText:
      "She's in Ovulation — peak energy and connection. Great time to plan something special.",
  },

  luteal: {
    name: "Luteal Phase",
    subtitle: "Energy dropping — stability wins",
    emoji: "🌒",
    color: "#5C4A8A",
    bgColor: "#F4F0FB",
    darkBgColor: "#0E0818",
    ringColor: "ring-purple-300",
    textColor: "text-purple-700",
    tone: "Grounded, steady, needs consistency",
    whatsGoingOn:
      "Energy is tapering and emotions are closer to the surface. Her tolerance for chaos, criticism, and uncertainty is lower — not a personal failing, just biology.",
    whatToDo: [
      "Be consistent and reliable — predictability is a gift right now",
      "Listen more than you talk, and acknowledge feelings without fixing them",
      "Keep things calm and low-pressure — small gestures go a long way",
    ],
    whatToAvoid: [
      "Criticism, nitpicking, or \"just trying to help\" feedback",
      "Unnecessary conflict or last-minute plan changes",
      "Bringing up heavy topics or relationship talks",
    ],
    edgeTip: "Stability beats excitement here.",
    notificationText:
      "She's in her Luteal phase — keep things calm and reliable today.",
  },
};
