// ============================================
// PETER'S FIT PLAN — Tracker Module
// js/tracker.js
// ============================================

import { config } from '../config/config.js';
import { getWeekData, toggleDay, getMeasurements, addMeasurement } from '../services/storage.js';

let currentWeek = 1;

// ---- Init ----

export function initTracker() {
  renderTracker();
  renderMeasurements();

  document.getElementById('btnPrevWeek').addEventListener('click', () => changeWeek(-1));
  document.getElementById('btnNextWeek').addEventListener('click', () => changeWeek(1));
  document.getElementById('btnSaveMeasurement').addEventListener('click', saveMeasurement);
}

// ---- Week navigation ----

function changeWeek(dir) {
  currentWeek = Math.max(1, Math.min(config.targetWeeks, currentWeek + dir));
  document.getElementById('weekLabel').textContent = `WEEK ${currentWeek}`;
  renderTracker();
}

// ---- Render tracker grid ----

function renderTracker() {
  const grid = document.getElementById('trackerGrid');
  const weekData = getWeekData(currentWeek);
  grid.innerHTML = '';

  let gymDone = 0;
  let totalDone = 0;

  config.weekDays.forEach((day, i) => {
    const done = !!weekData[i];
    if (done) { totalDone++; if (day.isGym) gymDone++; }

    const el = document.createElement('div');
    el.className = [
      'tracker-day',
      done ? 'done' : '',
      !day.isGym ? 'rest-tap' : '',
    ].filter(Boolean).join(' ');

    el.innerHTML = `
      <div class="day-check">${done ? '✓' : ''}</div>
      <div class="day-info">
        <div class="day-info__name">${day.name}</div>
        <div class="day-info__type">${day.type}</div>
      </div>
      <div class="day-emoji">${day.isGym ? '🥊' : '😴'}</div>
    `;

    el.addEventListener('click', () => {
      toggleDay(currentWeek, i);
      renderTracker();
    });

    grid.appendChild(el);
  });

  // Update progress bars
  document.getElementById('gymCount').textContent   = `${gymDone} / 3`;
  document.getElementById('gymBar').style.width     = `${(gymDone / 3) * 100}%`;
  document.getElementById('totalCount').textContent = `${totalDone} / 7`;
  document.getElementById('totalBar').style.width   = `${(totalDone / 7) * 100}%`;
}

// ---- Measurements ----

function saveMeasurement() {
  const weight = document.getElementById('inputWeight').value.trim();
  const waist  = document.getElementById('inputWaist').value.trim();
  if (!weight) return;

  const entry = {
    week:   currentWeek,
    weight: parseFloat(weight),
    waist:  waist ? parseFloat(waist) : null,
    date:   new Date().toLocaleDateString('en-KE', { day:'2-digit', month:'short', year:'numeric' }),
  };

  addMeasurement(entry);
  document.getElementById('inputWeight').value = '';
  document.getElementById('inputWaist').value  = '';
  renderMeasurements();
}

function renderMeasurements() {
  const container = document.getElementById('measurementHistory');
  const data = getMeasurements();

  if (!data.length) {
    container.innerHTML = '<p class="measure-history__empty">No measurements saved yet.</p>';
    return;
  }

  container.innerHTML = data
    .slice()
    .reverse()
    .slice(0, 8)
    .map(m => `
      <div class="measure-history__entry">
        Wk${m.week} · ${m.date} · <strong>${m.weight}kg</strong>${m.waist ? ` · Waist: ${m.waist}cm` : ''}
      </div>
    `).join('');
}
