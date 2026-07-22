export type ModuleMeta = {
  slug: string;
  name: string;
  short: string;
  tagline: string;
  description: string;
};

export const MODULES: ModuleMeta[] = [
  {
    slug: "gamification",
    name: "Casino Gamification",
    short: "Gamification",
    tagline: "Always on.",
    description:
      "An evergreen meta-game on top of your casino: missions, piggy bank, scratch cards, wheel, store, lootboxes.",
  },
  {
    slug: "smart-offers",
    name: "Smart Offers",
    short: "Smart Offers",
    tagline: "Every player gets their own offer.",
    description:
      "Dynamic LiveOps builds a personal bonus offer per player in real time — no manager hand-tuning campaigns.",
  },
  {
    slug: "tournaments",
    name: "Tournaments",
    short: "Tournaments",
    tagline: "Players compete. You keep them longer.",
    description:
      "Live leaderboard races on the game screen — 12 ways to score, no-code setup, real-time under two seconds.",
  },
  {
    slug: "sport",
    name: "Sport Module",
    short: "Sport",
    tagline: "Own the cross-vertical player.",
    description:
      "Sport missions, scratch and store on one coin economy with casino — margin-safe by design.",
  },
  {
    slug: "analytics",
    name: "Analytics",
    short: "Analytics",
    tagline: "Know every player. Decide with data.",
    description:
      "Segments, churn risk and LTV forecast on every player — refreshed daily inside your admin.",
  },
];

export const DEMO_URL = "https://calendly.com/plug-2-win/demo";
