// ============================================
// PETER'S FIT PLAN — Meal Planner Module
// js/planner.js
// ============================================

import { config } from '../config/config.js';
import {
  MEAL_SLOTS, SLOT_META, REST_SLOT_OVERRIDE,
  DEFAULT_PLAN, getMealById, getPoolForSlot,
} from '../config/meals.js';
import { load as storageLoad, savePlan, loadPlan } from '../services/storage.js';

// Current plan state: { [dayIndex]: { [slot]: mealId } }
let plan = {};

// Which slot picker is open: { dayIndex, slot } | null
let activePicker = null;

// ---- Init ----
export function initPlanner() {
  // Load saved plan or use default
  plan = loadPlan() || JSON.parse(JSON.stringify(DEFAULT_PLAN));
  renderPlanner();
  renderShoppingList();

  document.getElementById('btnResetPlan').addEventListener('click', resetPlan);
  document.getElementById('btnShopRefresh').addEventListener('click', renderShoppingList);

  // Close picker on outside click
  document.addEventListener('click', e => {
    if (activePicker && !e.target.closest('.meal-picker') && !e.target.closest('.meal-slot')) {
      closePicker();
    }
  });
}

// ---- Render full planner ----
function renderPlanner() {
  const grid = document.getElementById('plannerGrid');
  grid.innerHTML = '';

  config.weekDays.forEach((day, dayIdx) => {
    const isGym = day.isGym;
    const dayPlan = plan[dayIdx] || {};

    const dayCard = document.createElement('div');
    dayCard.className = `planner-day${isGym ? ' planner-day--gym' : ''}`;
    dayCard.innerHTML = `
      <div class="planner-day__header">
        <div class="planner-day__name">${day.name}</div>
        <div class="planner-day__badge ${isGym ? 'badge--gym' : 'badge--rest'}">${isGym ? '🥊 Gym' : '😴 Rest'}</div>
      </div>
      <div class="planner-day__slots" id="slots-${dayIdx}"></div>
      <div class="planner-day__totals" id="totals-${dayIdx}"></div>
    `;
    grid.appendChild(dayCard);

    renderDaySlots(dayIdx, isGym);
  });
}

// ---- Render slots for one day ----
function renderDaySlots(dayIdx, isGym) {
  const container = document.getElementById(`slots-${dayIdx}`);
  const totalsEl  = document.getElementById(`totals-${dayIdx}`);
  const dayPlan   = plan[dayIdx] || {};
  container.innerHTML = '';

  let totalKcal = 0, totalProtein = 0;

  MEAL_SLOTS.forEach(slot => {
    const meta   = (slot === 'preGym' && !isGym) ? REST_SLOT_OVERRIDE.preGym : SLOT_META[slot];
    const mealId = dayPlan[slot];
    const meal   = mealId ? getMealById(mealId) : null;

    if (meal) { totalKcal += meal.kcal; totalProtein += meal.protein; }

    const slotEl = document.createElement('div');
    slotEl.className = 'meal-slot';
    slotEl.dataset.day  = dayIdx;
    slotEl.dataset.slot = slot;
    slotEl.innerHTML = `
      <div class="meal-slot__meta">
        <span class="meal-slot__emoji">${meta.emoji}</span>
        <div>
          <div class="meal-slot__label">${meta.label}</div>
          <div class="meal-slot__time">${meta.time}</div>
        </div>
      </div>
      <div class="meal-slot__meal ${meal ? '' : 'meal-slot__meal--empty'}">
        <div class="meal-slot__name">${meal ? meal.name : 'Tap to set meal'}</div>
        ${meal ? `<div class="meal-slot__items">${meal.items.join(' · ')}</div>` : ''}
        ${meal ? `<div class="meal-slot__macros">${meal.kcal} kcal · ${meal.protein}g protein</div>` : ''}
      </div>
      <button class="meal-slot__swap" aria-label="Swap meal" title="Swap meal">⇄</button>
    `;

    slotEl.querySelector('.meal-slot__swap').addEventListener('click', e => {
      e.stopPropagation();
      openPicker(dayIdx, slot, isGym, slotEl.querySelector('.meal-slot__swap'));
    });

    container.appendChild(slotEl);
  });

  totalsEl.innerHTML = `
    <div class="day-totals">
      <span class="day-totals__item"><span class="day-totals__val" style="color:var(--color-gold)">${totalKcal}</span> kcal</span>
      <span class="day-totals__sep">·</span>
      <span class="day-totals__item"><span class="day-totals__val" style="color:var(--color-green)">${totalProtein}g</span> protein</span>
    </div>
  `;
}

// ---- Picker ----
function openPicker(dayIdx, slot, isGym, anchorEl) {
  closePicker(); // close any open one first

  activePicker = { dayIdx, slot };
  const pool = getPoolForSlot(slot, isGym);
  const currentId = (plan[dayIdx] || {})[slot];

  const picker = document.createElement('div');
  picker.className = 'meal-picker';
  picker.innerHTML = `
    <div class="meal-picker__title">Choose ${SLOT_META[slot]?.label || 'Meal'}</div>
    ${pool.map(meal => `
      <div class="meal-picker__option ${meal.id === currentId ? 'meal-picker__option--active' : ''}"
           data-id="${meal.id}">
        <div class="meal-picker__opt-name">${meal.name}</div>
        <div class="meal-picker__opt-items">${meal.items.slice(0, 3).join(' · ')}${meal.items.length > 3 ? ' …' : ''}</div>
        <div class="meal-picker__opt-macros">${meal.kcal} kcal · ${meal.protein}g protein</div>
      </div>
    `).join('')}
  `;

  picker.querySelectorAll('.meal-picker__option').forEach(opt => {
    opt.addEventListener('click', e => {
      e.stopPropagation();
      selectMeal(dayIdx, slot, isGym, opt.dataset.id);
    });
  });

  // Position below anchor
  anchorEl.style.position = 'relative';
  anchorEl.appendChild(picker);
}

function closePicker() {
  document.querySelectorAll('.meal-picker').forEach(p => p.remove());
  activePicker = null;
}

function selectMeal(dayIdx, slot, isGym, mealId) {
  if (!plan[dayIdx]) plan[dayIdx] = {};
  plan[dayIdx][slot] = mealId;
  savePlan(plan);
  closePicker();
  renderDaySlots(dayIdx, isGym);
  renderShoppingList();
}

// ---- Reset ----
function resetPlan() {
  if (!confirm('Reset to default meal plan?')) return;
  plan = JSON.parse(JSON.stringify(DEFAULT_PLAN));
  savePlan(plan);
  renderPlanner();
  renderShoppingList();
}

// ---- Shopping List ----
export function renderShoppingList() {
  // Aggregate all items across the whole week
  const counts = {};

  Object.values(plan).forEach(dayPlan => {
    Object.values(dayPlan).forEach(mealId => {
      const meal = getMealById(mealId);
      if (!meal) return;
      meal.items.forEach(item => {
        // Normalize: strip quantities for grouping
        const key = item.replace(/^[\d¼½¾⅓⅔×\s\.]+/, '').replace(/\(.*?\)/g, '').trim().toLowerCase();
        counts[key] = (counts[key] || 0) + 1;
      });
    });
  });

  // Group by category
  const categories = {
    '🥩 Proteins': ['chicken', 'beef', 'tilapia', 'fish', 'omena', 'pork', 'egg'],
    '🫘 Legumes':  ['beans', 'lentils', 'githeri', 'green grams', 'peas', 'ndengu', 'ndengu', 'black beans', 'red beans'],
    '🍠 Carbs':    ['rice', 'ugali', 'sweet potato', 'nduma', 'banana', 'chapati'],
    '🥬 Vegetables': ['spinach', 'kale', 'sukuma', 'lettuce', 'cucumber', 'tomato', 'managu', 'terere', 'avocado', 'onion', 'capsicum'],
    '🧂 Other':    [],
  };

  const buckets = { '🥩 Proteins': [], '🫘 Legumes': [], '🍠 Carbs': [], '🥬 Vegetables': [], '🧂 Other': [] };

  Object.entries(counts).forEach(([item, count]) => {
    let placed = false;
    for (const [cat, keywords] of Object.entries(categories)) {
      if (keywords.some(kw => item.includes(kw))) {
        buckets[cat].push({ item, count });
        placed = true;
        break;
      }
    }
    if (!placed) buckets['🧂 Other'].push({ item, count });
  });

  const container = document.getElementById('shoppingList');
  container.innerHTML = '';

  Object.entries(buckets).forEach(([cat, items]) => {
    if (!items.length) return;
    // Deduplicate
    const seen = new Set();
    const unique = items.filter(({ item }) => {
      if (seen.has(item)) return false;
      seen.add(item); return true;
    });

    const section = document.createElement('div');
    section.className = 'shop-section';
    section.innerHTML = `
      <div class="shop-section__title">${cat}</div>
      ${unique.map(({ item, count }) => `
        <label class="shop-item">
          <input type="checkbox" class="shop-check">
          <span class="shop-item__name">${item.charAt(0).toUpperCase() + item.slice(1)}</span>
          <span class="shop-item__freq">${count}× this week</span>
        </label>
      `).join('')}
    `;

    // Strikethrough on check
    section.querySelectorAll('.shop-check').forEach(cb => {
      cb.addEventListener('change', () => {
        cb.closest('.shop-item').classList.toggle('shop-item--done', cb.checked);
      });
    });

    container.appendChild(section);
  });
}
