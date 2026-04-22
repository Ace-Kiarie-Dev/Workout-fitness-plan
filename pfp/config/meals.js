// ============================================
// PETER'S FIT PLAN — Meal Data
// config/meals.js
// ============================================

export const MEAL_SLOTS = ['breakfast', 'snack', 'lunch', 'preGym', 'dinner'];

export const SLOT_META = {
  breakfast: { label: 'Breakfast',        time: '7:00 AM',   emoji: '🌅' },
  snack:     { label: 'Mid-Morning Snack', time: '10:30 AM',  emoji: '🍎' },
  lunch:     { label: 'Lunch',            time: '1:00 PM',   emoji: '☀️' },
  preGym:    { label: 'Pre-Gym Fuel',     time: '4:00 PM',   emoji: '⚡' },
  dinner:    { label: 'Dinner',           time: '7:30 PM',   emoji: '🌙' },
};

// preGym slot is replaced with "Afternoon Snack" on rest days
export const REST_SLOT_OVERRIDE = {
  preGym: { label: 'Afternoon Snack', time: '4:00 PM', emoji: '🍌' },
};

// ---- Breakfast options ----
export const BREAKFASTS = [
  {
    id: 'b1',
    name: 'Egg & Githeri Bowl',
    items: ['3 boiled eggs', '½ cup githeri', 'Sautéed spinach', 'Black tea'],
    kcal: 450, protein: 30, tags: ['egg', 'githeri'],
  },
  {
    id: 'b2',
    name: 'Sweet Potato & Eggs',
    items: ['3 boiled eggs', '1 medium sweet potato', 'Steamed kale', 'Black tea'],
    kcal: 430, protein: 28, tags: ['egg', 'sweet potato'],
  },
  {
    id: 'b3',
    name: 'Nduma & Egg Plate',
    items: ['2 boiled eggs', '2 pieces nduma', 'Avocado (½)', 'Black coffee'],
    kcal: 420, protein: 22, tags: ['egg', 'nduma'],
  },
  {
    id: 'b4',
    name: 'Green Grams Porridge',
    items: ['1 cup cooked green grams (ndengu)', '2 boiled eggs', 'Cucumber slices', 'Black tea'],
    kcal: 410, protein: 32, tags: ['legume', 'egg'],
  },
];

// ---- Snack options ----
export const SNACKS = [
  {
    id: 's1',
    name: 'Egg & Veg Snack',
    items: ['2 boiled eggs', 'Cucumber', 'Lettuce', 'Water'],
    kcal: 200, protein: 14, tags: ['egg'],
  },
  {
    id: 's2',
    name: 'Avocado & Egg',
    items: ['1 boiled egg', 'Avocado (½)', 'Tomato slices', 'Water'],
    kcal: 220, protein: 10, tags: ['egg', 'avocado'],
  },
  {
    id: 's3',
    name: 'Pea & Cucumber Bowl',
    items: ['½ cup boiled peas', 'Cucumber', 'Pinch of salt + lemon', 'Water'],
    kcal: 150, protein: 8, tags: ['legume'],
  },
  {
    id: 's4',
    name: 'Boiled Eggs × 2',
    items: ['2 boiled eggs', 'Black tea (no sugar)', 'Tomato'],
    kcal: 160, protein: 14, tags: ['egg'],
  },
];

// ---- Lunch options ----
export const LUNCHES = [
  {
    id: 'l1',
    name: 'Grilled Chicken + Rice',
    items: ['150g grilled chicken breast', '¾ cup brown rice', 'Kachumbari', 'Steamed sukuma wiki'],
    kcal: 650, protein: 45, tags: ['chicken', 'rice'],
  },
  {
    id: 'l2',
    name: 'Tilapia + Nduma',
    items: ['1 whole tilapia (grilled)', '2 pieces nduma', 'Steamed spinach', 'Kachumbari'],
    kcal: 600, protein: 42, tags: ['fish', 'nduma'],
  },
  {
    id: 'l3',
    name: 'Beef + Ugali',
    items: ['150g lean beef stew (no frying)', 'Small ugali', 'Managu (cooked)', 'Tomato salad'],
    kcal: 670, protein: 44, tags: ['beef', 'ugali'],
  },
  {
    id: 'l4',
    name: 'Githeri (Full Protein)',
    items: ['1.5 cups githeri (maize + beans)', '1 boiled egg', 'Kale (sukuma wiki)', 'Tomato'],
    kcal: 580, protein: 28, tags: ['legume', 'egg'],
  },
  {
    id: 'l5',
    name: 'Chicken + Sweet Potato',
    items: ['150g grilled chicken', '1 large sweet potato', 'Cucumber salad', 'Lemon dressing'],
    kcal: 620, protein: 43, tags: ['chicken', 'sweet potato'],
  },
  {
    id: 'l6',
    name: 'Omena + Brown Rice',
    items: ['1 cup cooked omena (dagaa)', '¾ cup brown rice', 'Steamed terere', 'Tomato + onion'],
    kcal: 590, protein: 38, tags: ['fish', 'rice'],
  },
];

// ---- Pre-gym (gym days) / Afternoon snack (rest days) ----
export const PRE_GYM = [
  {
    id: 'pg1',
    name: 'Banana + Egg',
    items: ['1 banana', '1 boiled egg', 'Black coffee (optional)'],
    kcal: 200, protein: 8, tags: ['fruit', 'egg'],
  },
  {
    id: 'pg2',
    name: 'Sweet Potato Snack',
    items: ['1 small sweet potato (boiled)', '1 boiled egg', 'Water'],
    kcal: 210, protein: 8, tags: ['sweet potato', 'egg'],
  },
  {
    id: 'pg3',
    name: 'Nduma Pre-Fuel',
    items: ['1 piece nduma', '1 boiled egg', 'Black tea'],
    kcal: 190, protein: 8, tags: ['nduma', 'egg'],
  },
];

export const AFTERNOON_SNACKS = [
  {
    id: 'as1',
    name: 'Fruit + Egg',
    items: ['1 banana or avocado', '1 boiled egg', 'Water'],
    kcal: 200, protein: 8, tags: ['fruit', 'egg'],
  },
  {
    id: 'as2',
    name: 'Veg Salad',
    items: ['Cucumber', 'Lettuce', 'Tomato', 'Lemon dressing'],
    kcal: 80, protein: 2, tags: ['veg'],
  },
];

// ---- Dinner options ----
export const DINNERS = [
  {
    id: 'd1',
    name: 'Chicken + Lentils',
    items: ['150g grilled chicken', '½ cup lentils (cooked)', 'Large salad', 'Steamed spinach'],
    kcal: 650, protein: 48, tags: ['chicken', 'legume'],
    gymDay: true,
  },
  {
    id: 'd2',
    name: 'Fish + Green Grams',
    items: ['Grilled tilapia (150g)', '½ cup green grams', 'Kachumbari', 'Steamed managu'],
    kcal: 620, protein: 44, tags: ['fish', 'legume'],
    gymDay: true,
  },
  {
    id: 'd3',
    name: 'Beef + Red Beans',
    items: ['120g lean beef (stewed)', '½ cup red beans', 'Salad (lettuce, cucumber)', 'Steamed terere'],
    kcal: 640, protein: 46, tags: ['beef', 'legume'],
    gymDay: true,
  },
  {
    id: 'd4',
    name: 'Chicken Salad Bowl',
    items: ['130g grilled chicken', 'Large salad (no carb base)', 'Avocado (½)', 'Lemon + olive oil'],
    kcal: 480, protein: 38, tags: ['chicken'],
    gymDay: false,
  },
  {
    id: 'd5',
    name: 'Omena + Veg Plate',
    items: ['1 cup omena', 'Steamed kale', 'Tomato salad', 'Small portion ugali (rest day — skip)'],
    kcal: 420, protein: 34, tags: ['fish'],
    gymDay: false,
  },
  {
    id: 'd6',
    name: 'Egg & Bean Bowl',
    items: ['3 boiled eggs', '½ cup black beans', 'Cucumber', 'Spinach (steamed)'],
    kcal: 440, protein: 36, tags: ['egg', 'legume'],
    gymDay: false,
  },
];

// ---- Default week plan (Mon=gym, Tue=rest, Wed=gym, Thu=rest, Fri=gym, Sat=rest, Sun=rest) ----
// Each value is a meal ID from the pools above
export const DEFAULT_PLAN = {
  0: { breakfast:'b1', snack:'s1', lunch:'l1', preGym:'pg1', dinner:'d1' }, // Mon - gym
  1: { breakfast:'b2', snack:'s2', lunch:'l2', preGym:'as1', dinner:'d4' }, // Tue - rest
  2: { breakfast:'b3', snack:'s1', lunch:'l3', preGym:'pg2', dinner:'d2' }, // Wed - gym
  3: { breakfast:'b4', snack:'s3', lunch:'l4', preGym:'as2', dinner:'d5' }, // Thu - rest
  4: { breakfast:'b1', snack:'s4', lunch:'l5', preGym:'pg3', dinner:'d3' }, // Fri - gym
  5: { breakfast:'b2', snack:'s2', lunch:'l6', preGym:'as1', dinner:'d6' }, // Sat - rest
  6: { breakfast:'b3', snack:'s3', lunch:'l1', preGym:'as2', dinner:'d4' }, // Sun - rest
};

// Helper: get all meals as a flat map by ID
export function getMealById(id) {
  return [
    ...BREAKFASTS, ...SNACKS, ...LUNCHES,
    ...PRE_GYM, ...AFTERNOON_SNACKS, ...DINNERS,
  ].find(m => m.id === id);
}

export function getPoolForSlot(slot, isGymDay) {
  switch (slot) {
    case 'breakfast': return BREAKFASTS;
    case 'snack':     return SNACKS;
    case 'lunch':     return LUNCHES;
    case 'preGym':    return isGymDay ? PRE_GYM : AFTERNOON_SNACKS;
    case 'dinner':    return isGymDay
      ? DINNERS.filter(d => d.gymDay !== false)
      : DINNERS.filter(d => d.gymDay !== true);
    default:          return [];
  }
}
