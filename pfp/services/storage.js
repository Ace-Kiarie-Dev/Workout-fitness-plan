// ============================================
// PETER'S FIT PLAN — Storage Service
// services/storage.js
// Abstraction over localStorage — swap for
// a real backend by changing this file only.
// ============================================

import { config } from '../config/config.js';

const KEY = config.storageKey;

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
}

function save(data) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch (e) {
    console.warn('[storage] Could not save:', e);
  }
}

// ---- Tracker ----

export function getWeekData(week) {
  const store = load();
  return store[`week_${week}`] || {};
}

export function toggleDay(week, dayIndex) {
  const store = load();
  const wk = store[`week_${week}`] || {};
  wk[dayIndex] = !wk[dayIndex];
  store[`week_${week}`] = wk;
  save(store);
  return wk[dayIndex];
}

// ---- Measurements ----

export function getMeasurements() {
  const store = load();
  return store.measurements || [];
}

export function addMeasurement(entry) {
  const store = load();
  const measurements = store.measurements || [];
  measurements.push(entry);
  store.measurements = measurements;
  save(store);
  return measurements;
}

// ---- Meal Plan ----

export function savePlan(planData) {
  const store = load();
  store.mealPlan = planData;
  save(store);
}

export function loadPlan() {
  const store = load();
  return store.mealPlan || null;
}

// ---- Exposed load (for planner) ----
export { load };

export function clearAll() {
  localStorage.removeItem(KEY);
}
