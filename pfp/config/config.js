// ============================================
// PETER'S FIT PLAN — App Configuration
// config/config.js
// ============================================

export const config = {
  appName:    "Peter's Fit Plan",
  version:    "1.0.0",
  startDate:  "2026-04-23",     // Day 1 — kesho
  targetWeeks: 12,
  storageKey: "pfp_data",       // localStorage namespace

  user: {
    name:        "Peter",
    weightStart: 102,            // kg
    heightCm:    178,            // 5'10"
    targetWeight: 88,
    dailyKcal:   2300,
    dailyProtein: 155,
  },

  weekDays: [
    { name: "Monday",    type: "Day 1 — Upper Push + Boxing",   isGym: true  },
    { name: "Tuesday",   type: "Rest — Walk + Shadow Box",       isGym: false },
    { name: "Wednesday", type: "Day 2 — Lower Body + Core",      isGym: true  },
    { name: "Thursday",  type: "Rest — Walk + Stretch",          isGym: false },
    { name: "Friday",    type: "Day 3 — Upper Pull + Boxing",    isGym: true  },
    { name: "Saturday",  type: "Rest — Active Recovery",         isGym: false },
    { name: "Sunday",    type: "Rest — Church + Rest",           isGym: false },
  ],
};
