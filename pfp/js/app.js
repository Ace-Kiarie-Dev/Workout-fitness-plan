// ============================================
// PETER'S FIT PLAN — app.js
// Features: multi-profile, gym time toggle,
//           detailed workout log, tracker
// ============================================

// ================================================================
// CONFIG
// ================================================================
var PROFILES = {
  peter: {
    name: 'Peter', emoji: '💪',
    weight: 102, height: 178, target: 88,
    sub: "5'10\" \u00b7 102KG \u00b7 3 DAYS/WEEK \u00b7 NAIROBI \ud83c\uddfa\ud83c\uddf3",
    storageKey: 'pfp_peter',
  },
  wangui: {
    name: 'Wangui', emoji: '\ud83c\udf38',
    weight: null, height: null, target: null,
    sub: 'Nairobi \ud83c\uddfa\ud83c\uddf3',
    storageKey: 'pfp_wangui',
  }
};

var WEEK_DAYS = [
  { name:'Monday',    type:'Day 1 \u2014 Upper Push + Boxing', isGym:true  },
  { name:'Tuesday',   type:'Rest \u2014 Walk + Shadow Box',    isGym:false },
  { name:'Wednesday', type:'Day 2 \u2014 Lower Body + Core',   isGym:true  },
  { name:'Thursday',  type:'Rest \u2014 Walk + Stretch',       isGym:false },
  { name:'Friday',    type:'Day 3 \u2014 Upper Pull + Boxing', isGym:true  },
  { name:'Saturday',  type:'Rest \u2014 Active Recovery',      isGym:false },
  { name:'Sunday',    type:'Rest \u2014 Church + Rest',        isGym:false },
];

// Exercises per gym day for the workout log
var DAY_EXERCISES = {
  0: [ // Monday - Upper Push
    { name:'Barbell Flat Bench Press',      cat:'barbell' },
    { name:'Barbell Overhead Press',        cat:'barbell' },
    { name:'Barbell Close-Grip Bench',      cat:'barbell' },
    { name:'Incline Dumbbell Press',        cat:'dumbbell' },
    { name:'Dumbbell Lateral Raises',       cat:'dumbbell' },
    { name:'Smith Machine Shoulder Press',  cat:'smith' },
    { name:'Tricep Overhead Extension',     cat:'dumbbell' },
  ],
  2: [ // Wednesday - Lower Body
    { name:'Barbell Back Squat',            cat:'barbell' },
    { name:'Barbell Romanian Deadlift',     cat:'barbell' },
    { name:'Barbell Hip Thrust',            cat:'barbell' },
    { name:'Walking Dumbbell Lunges',       cat:'dumbbell' },
    { name:'Goblet Squat',                  cat:'dumbbell' },
    { name:'Plank Hold',                    cat:'bodyweight', isTime:true },
    { name:'Ab Wheel / Crunches',           cat:'bodyweight' },
    { name:'Barbell Landmine Twist',        cat:'barbell' },
  ],
  4: [ // Friday - Upper Pull
    { name:'Barbell Bent-Over Row',         cat:'barbell' },
    { name:'Barbell Upright Row',           cat:'barbell' },
    { name:'Barbell Bicep Curl',            cat:'barbell' },
    { name:'Smith Machine Row',             cat:'smith' },
    { name:'Single-Arm DB Row',             cat:'dumbbell' },
    { name:'Hammer Curl',                   cat:'dumbbell' },
    { name:'DB Rear Delt Raise',            cat:'dumbbell' },
  ],
};

var CAT_ICON = { barbell:'🔩', dumbbell:'💪', smith:'🏗️', bodyweight:'🤸' };

// Gym time meal adjustments
var GYM_TIMES = {
  morning:   { preGym:'5:30 AM', postGym:'8:00 AM',  label:'Early AM (5–7 AM)' },
  afternoon: { preGym:'4:00 PM', postGym:'7:30 PM',  label:'Afternoon (3–4 PM)' },
};

// Meal data (same as before)
var SLOT_META = {
  breakfast:{ label:'Breakfast',         time:'7:00 AM',  emoji:'\ud83c\udf05' },
  snack:    { label:'Mid-Morning Snack', time:'10:30 AM', emoji:'\ud83c\udf4e' },
  lunch:    { label:'Lunch',             time:'1:00 PM',  emoji:'\u2600\ufe0f' },
  preGym:   { label:'Pre-Gym Fuel',      time:'4:00 PM',  emoji:'\u26a1' },
  dinner:   { label:'Dinner',            time:'7:30 PM',  emoji:'\ud83c\udf19' },
};
var REST_PRE_GYM = { label:'Afternoon Snack', time:'4:00 PM', emoji:'\ud83c\udf4c' };
var MEAL_SLOTS   = ['breakfast','snack','lunch','preGym','dinner'];

var MEALS = {
  breakfast:[
    {id:'b1',name:'Egg & Githeri Bowl',     items:['3 boiled eggs','Half cup githeri','Sauteed spinach','Black tea'],              kcal:450,protein:30},
    {id:'b2',name:'Sweet Potato & Eggs',    items:['3 boiled eggs','1 medium sweet potato','Steamed kale','Black tea'],            kcal:430,protein:28},
    {id:'b3',name:'Nduma & Egg Plate',      items:['2 boiled eggs','2 pieces nduma','Avocado half','Black coffee'],                kcal:420,protein:22},
    {id:'b4',name:'Green Grams Morning',    items:['1 cup green grams ndengu','2 boiled eggs','Cucumber','Black tea'],             kcal:410,protein:32},
  ],
  snack:[
    {id:'s1',name:'Egg & Veg Snack',        items:['2 boiled eggs','Cucumber','Lettuce','Water'],                                  kcal:200,protein:14},
    {id:'s2',name:'Avocado & Egg',          items:['1 boiled egg','Avocado half','Tomato slices','Water'],                        kcal:220,protein:10},
    {id:'s3',name:'Pea & Cucumber Bowl',    items:['Half cup boiled peas','Cucumber','Lemon','Water'],                            kcal:150,protein:8},
    {id:'s4',name:'2 Boiled Eggs',          items:['2 boiled eggs','Black tea no sugar','Tomato'],                                kcal:160,protein:14},
  ],
  lunch:[
    {id:'l1',name:'Grilled Chicken + Rice', items:['150g grilled chicken','3/4 cup brown rice','Kachumbari','Sukuma wiki'],        kcal:650,protein:45},
    {id:'l2',name:'Tilapia + Nduma',        items:['1 grilled tilapia','2 pieces nduma','Steamed spinach','Kachumbari'],          kcal:600,protein:42},
    {id:'l3',name:'Beef + Ugali',           items:['150g lean beef stew','Small ugali','Managu','Tomato salad'],                  kcal:670,protein:44},
    {id:'l4',name:'Githeri Power Bowl',     items:['1.5 cups githeri','1 boiled egg','Kale sukuma','Tomato'],                     kcal:580,protein:28},
    {id:'l5',name:'Chicken + Sweet Potato', items:['150g grilled chicken','1 large sweet potato','Cucumber salad'],               kcal:620,protein:43},
    {id:'l6',name:'Omena + Brown Rice',     items:['1 cup cooked omena','3/4 cup brown rice','Terere','Tomato onion'],            kcal:590,protein:38},
  ],
  preGym:[
    {id:'pg1',name:'Banana + Egg',          items:['1 banana','1 boiled egg','Black coffee optional'],                            kcal:200,protein:8},
    {id:'pg2',name:'Sweet Potato Snack',    items:['1 small sweet potato boiled','1 boiled egg','Water'],                         kcal:210,protein:8},
    {id:'pg3',name:'Nduma Pre-Fuel',        items:['1 piece nduma','1 boiled egg','Black tea'],                                   kcal:190,protein:8},
  ],
  afternoonSnack:[
    {id:'as1',name:'Fruit + Egg',           items:['1 banana or avocado','1 boiled egg','Water'],                                 kcal:200,protein:8},
    {id:'as2',name:'Light Veg Salad',       items:['Cucumber','Lettuce','Tomato','Lemon dressing'],                               kcal:80, protein:2},
  ],
  dinner:[
    {id:'d1',name:'Chicken + Lentils',      items:['150g grilled chicken','Half cup lentils','Large salad','Spinach'],            kcal:650,protein:48,gymOnly:true},
    {id:'d2',name:'Fish + Green Grams',     items:['Grilled tilapia 150g','Half cup green grams','Kachumbari','Managu'],          kcal:620,protein:44,gymOnly:true},
    {id:'d3',name:'Beef + Red Beans',       items:['120g lean beef','Half cup red beans','Salad','Terere'],                       kcal:640,protein:46,gymOnly:true},
    {id:'d4',name:'Chicken Salad Bowl',     items:['130g grilled chicken','Large salad','Avocado half','Lemon dressing'],         kcal:480,protein:38,gymOnly:false},
    {id:'d5',name:'Omena + Veg Plate',      items:['1 cup omena','Steamed kale','Tomato salad','Cucumber'],                      kcal:420,protein:34,gymOnly:false},
    {id:'d6',name:'Egg & Bean Bowl',        items:['3 boiled eggs','Half cup black beans','Cucumber','Spinach'],                  kcal:440,protein:36,gymOnly:false},
  ],
};

var DEFAULT_PLAN = {
  0:{breakfast:'b1',snack:'s1',lunch:'l1',preGym:'pg1',dinner:'d1'},
  1:{breakfast:'b2',snack:'s2',lunch:'l2',preGym:'as1',dinner:'d4'},
  2:{breakfast:'b3',snack:'s1',lunch:'l3',preGym:'pg2',dinner:'d2'},
  3:{breakfast:'b4',snack:'s3',lunch:'l4',preGym:'as2',dinner:'d5'},
  4:{breakfast:'b1',snack:'s4',lunch:'l5',preGym:'pg3',dinner:'d3'},
  5:{breakfast:'b2',snack:'s2',lunch:'l6',preGym:'as1',dinner:'d6'},
  6:{breakfast:'b3',snack:'s3',lunch:'l1',preGym:'as2',dinner:'d4'},
};

// ================================================================
// STATE
// ================================================================
var activeProfile = 'peter';
var gymTime = 'afternoon';
var currentWeek = 1;
var mealPlan = {};
var activePicker = null;
var pendingLogDay = null;

// ================================================================
// STORAGE
// ================================================================
function storageKey() { return PROFILES[activeProfile].storageKey; }
function sLoad() { try { return JSON.parse(localStorage.getItem(storageKey())) || {}; } catch(e) { return {}; } }
function sSave(d) { try { localStorage.setItem(storageKey(), JSON.stringify(d)); } catch(e) {} }

function getWeekData(w)  { return sLoad()['week_'+w] || {}; }
function toggleDay(w,i)  { var s=sLoad(); var wk=s['week_'+w]||{}; wk[i]=!wk[i]; s['week_'+w]=wk; sSave(s); }
function getMeasure()    { return sLoad().measurements || []; }
function addMeasure(e)   { var s=sLoad(); var m=s.measurements||[]; m.push(e); s.measurements=m; sSave(s); }
function saveWorkoutLog(week, dayIdx, log) { var s=sLoad(); if(!s.logs) s.logs={}; s.logs['w'+week+'_d'+dayIdx]=log; sSave(s); }
function getWorkoutLog(week, dayIdx) { var s=sLoad(); return (s.logs||{})['w'+week+'_d'+dayIdx] || null; }
function getAllLogs() { return sLoad().logs || {}; }
function savePlanData(p) { var s=sLoad(); s.mealPlan=p; sSave(s); }
function loadPlanData()  { return sLoad().mealPlan || null; }
function getGymTimePref() { return localStorage.getItem('pfp_gymtime') || 'afternoon'; }
function setGymTimePref(t) { localStorage.setItem('pfp_gymtime', t); }
function getWanguiProfile() { try { return JSON.parse(localStorage.getItem('pfp_wangui_profile')) || null; } catch(e) { return null; } }
function saveWanguiProfile(d) { localStorage.setItem('pfp_wangui_profile', JSON.stringify(d)); }

// ================================================================
// HELPERS
// ================================================================
function getMealById(id) { return Object.values(MEALS).reduce(function(a,b){return a.concat(b);},[]).find(function(m){return m.id===id;}); }
function getPoolForSlot(slot, isGym) {
  if(slot==='preGym') return isGym ? MEALS.preGym : MEALS.afternoonSnack;
  if(slot==='dinner') return isGym ? MEALS.dinner.filter(function(d){return d.gymOnly!==false;}) : MEALS.dinner.filter(function(d){return d.gymOnly!==true;});
  return MEALS[slot]||[];
}

// ================================================================
// PROFILE SWITCHER
// ================================================================
function initProfiles() {
  document.querySelectorAll('.profile-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      switchProfile(btn.dataset.profile);
    });
  });
  document.getElementById('btnSaveWangui').addEventListener('click', saveWanguiSetup);

  // Click outside the card to close overlay and revert to Peter
  document.getElementById('setupOverlay').addEventListener('click', function(e) {
    if (!e.target.closest('.setup-card')) {
      document.getElementById('setupOverlay').style.display = 'none';
      switchProfile('peter');
    }
  });

  switchProfile('peter');
}

function switchProfile(name) {
  activeProfile = name;
  document.querySelectorAll('.profile-btn').forEach(function(b){ b.classList.toggle('active', b.dataset.profile===name); });

  var p = PROFILES[name];
  document.getElementById('heroTitle').innerHTML = p.name.toUpperCase() + "'S <span>FIT</span> PLAN";
  document.getElementById('heroSub').textContent = p.sub;

  if(name === 'wangui') {
    var wp = getWanguiProfile();
    if(!wp) {
      document.getElementById('setupOverlay').style.display = 'flex';
      return;
    } else {
      document.getElementById('setupOverlay').style.display = 'none';
      document.getElementById('statStart').textContent = wp.weight+'kg';
      document.getElementById('statTarget').textContent = '~'+(wp.weight-10)+'kg';
      document.getElementById('measureSubtitle').textContent = 'Wangui \u00b7 Check every 2 weeks';
    }
  } else {
    document.getElementById('setupOverlay').style.display = 'none';
    document.getElementById('statStart').textContent = '102kg';
    document.getElementById('statTarget').textContent = '~88kg';
    document.getElementById('measureSubtitle').textContent = 'Peter \u00b7 Check every 2 weeks';
  }

  // Reload all data for new profile
  mealPlan = loadPlanData() || JSON.parse(JSON.stringify(DEFAULT_PLAN));
  renderTracker();
  renderMeasurements();
  renderStrengthSummary();
  renderPlanner();
  renderShoppingList();
}

function saveWanguiSetup() {
  var w = document.getElementById('wanguiWeight').value;
  var h = document.getElementById('wanguiHeight').value;
  var g = document.getElementById('wanguiGoal').value;
  var d = document.getElementById('wanguiDays').value;
  if(!w||!h) { alert('Please enter weight and height'); return; }
  var profile = { weight:parseFloat(w), height:parseFloat(h), goal:g, days:parseInt(d) };
  saveWanguiProfile(profile);
  PROFILES.wangui.weight = profile.weight;
  PROFILES.wangui.sub = h+'cm \u00b7 '+w+'KG \u00b7 '+d+' DAYS/WEEK \u00b7 NAIROBI \ud83c\uddfa\ud83c\uddf3';
  document.getElementById('setupOverlay').style.display = 'none';
  switchProfile('wangui');
}

// ================================================================
// GYM TIME TOGGLE
// ================================================================
function initGymTime() {
  gymTime = getGymTimePref();
  updateGymTimeUI();
  document.querySelectorAll('.toggle-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      gymTime = btn.dataset.time;
      setGymTimePref(gymTime);
      updateGymTimeUI();
      updateDietTimes();
    });
  });
}

function updateGymTimeUI() {
  document.querySelectorAll('.toggle-btn').forEach(function(b){ b.classList.toggle('active', b.dataset.time===gymTime); });
  updateDietTimes();
}

function updateDietTimes() {
  var times = GYM_TIMES[gymTime];
  document.querySelectorAll('.dynamic-time').forEach(function(el) {
    el.textContent = gymTime==='morning' ? el.dataset.morning : el.dataset.afternoon;
  });
  // Update meta note
  var metaEl = document.getElementById('dietPreMeta');
  if(metaEl) {
    metaEl.textContent = gymTime==='morning'
      ? '~200 kcal \u00b7 8g protein \u00b7 Eat at ~5:00 AM, gym by 5:30 AM'
      : '~200 kcal \u00b7 8g protein \u00b7 Eat 45\u201360 min before gym';
  }
}

// ================================================================
// NAV
// ================================================================
function initNav() {
  document.querySelectorAll('.tab').forEach(function(tab) {
    tab.addEventListener('click', function() {
      document.querySelectorAll('.tab').forEach(function(t){ t.classList.remove('active'); });
      document.querySelectorAll('.section').forEach(function(s){ s.classList.remove('active'); });
      tab.classList.add('active');
      var target = document.getElementById(tab.dataset.tab);
      if(target) target.classList.add('active');
    });
  });
}

// ================================================================
// TRACKER
// ================================================================
function initTracker() {
  renderTracker();
  renderMeasurements();
  renderStrengthSummary();
  document.getElementById('btnPrevWeek').addEventListener('click', function(){ currentWeek=Math.max(1,currentWeek-1); document.getElementById('weekLabel').textContent='WEEK '+currentWeek; renderTracker(); });
  document.getElementById('btnNextWeek').addEventListener('click', function(){ currentWeek=Math.min(12,currentWeek+1); document.getElementById('weekLabel').textContent='WEEK '+currentWeek; renderTracker(); });
  document.getElementById('btnSaveMeasurement').addEventListener('click', saveMeasurement);
  document.getElementById('logModalClose').addEventListener('click', closeLogModal);
  document.getElementById('logModalBackdrop').addEventListener('click', closeLogModal);
  document.getElementById('btnSaveLog').addEventListener('click', saveLog);
}

function renderTracker() {
  var grid = document.getElementById('trackerGrid');
  var weekData = getWeekData(currentWeek);
  grid.innerHTML = '';
  var gymDone=0, totalDone=0;

  WEEK_DAYS.forEach(function(day, i) {
    var done = !!weekData[i];
    if(done){ totalDone++; if(day.isGym) gymDone++; }
    var log = day.isGym ? getWorkoutLog(currentWeek, i) : null;
    var hasLog = log && log.exercises && log.exercises.length > 0;

    var el = document.createElement('div');
    el.className = ['tracker-day', done?'done':'', !day.isGym?'rest-tap':''].filter(Boolean).join(' ');
    el.innerHTML =
      '<div class="day-check">'+(done?'&#10003;':'')+'</div>'+
      '<div class="day-info">'+
        '<div class="day-info__name">'+day.name+'</div>'+
        '<div class="day-info__type">'+day.type+'</div>'+
        (hasLog ? '<div class="day-log-preview">'+buildLogPreview(log)+'</div>' : '')+
      '</div>'+
      '<div class="day-actions">'+
        (day.isGym ? '<button class="btn-log'+(hasLog?' btn-log--done':'')+'">'+( hasLog?'📋 Edit':'📝 Log')+'</button>' : '<div class="day-emoji">&#128564;</div>')+
      '</div>';

    // Toggle check
    el.addEventListener('click', function(e) {
      if(e.target.closest('.btn-log')) return;
      toggleDay(currentWeek, i);
      renderTracker();
    });

    // Open log modal
    var logBtn = el.querySelector('.btn-log');
    if(logBtn) {
      (function(dayIdx, dayName){ logBtn.addEventListener('click', function(e){ e.stopPropagation(); openLogModal(dayIdx, dayName); }); })(i, day.name+' \u2014 '+day.type.split(' \u2014 ')[1]);
    }

    grid.appendChild(el);
  });

  document.getElementById('gymCount').textContent   = gymDone+' / 3';
  document.getElementById('gymBar').style.width     = ((gymDone/3)*100)+'%';
  document.getElementById('totalCount').textContent = totalDone+' / 7';
  document.getElementById('totalBar').style.width   = ((totalDone/7)*100)+'%';
}

function buildLogPreview(log) {
  if(!log||!log.exercises) return '';
  var parts = log.exercises.slice(0,3).filter(function(ex){ return ex.sets&&ex.sets.length>0; }).map(function(ex) {
    var best = ex.sets.reduce(function(a,b){ return (parseFloat(b.kg)||0)>(parseFloat(a.kg)||0)?b:a; }, ex.sets[0]);
    return '<span class="log-preview__item">'+ex.name.split(' ').slice(-1)[0]+': '+(best.kg?best.kg+'kg':'BW')+(best.reps?'×'+best.reps:'')+'</span>';
  });
  return parts.length ? parts.join('') : '';
}

// ================================================================
// WORKOUT LOG MODAL
// ================================================================
function openLogModal(dayIdx, title) {
  pendingLogDay = dayIdx;
  var exercises = DAY_EXERCISES[dayIdx] || [];
  var existing  = getWorkoutLog(currentWeek, dayIdx) || {};

  document.getElementById('logModalTitle').textContent = WEEK_DAYS[dayIdx].type;
  document.getElementById('logModalSub').textContent   = 'Week '+currentWeek+' \u00b7 '+WEEK_DAYS[dayIdx].name;

  var body = document.getElementById('logModalBody');
  body.innerHTML = '';

  // Duration + notes row
  var meta = document.createElement('div');
  meta.className = 'log-meta-row';
  meta.innerHTML =
    '<div class="log-meta-field">'+
      '<label>Duration (min)</label>'+
      '<input type="number" id="logDuration" placeholder="60" min="10" max="180" value="'+(existing.duration||'')+'">'+
    '</div>'+
    '<div class="log-meta-field">'+
      '<label>Gym Time</label>'+
      '<select id="logGymTime">'+
        '<option value="morning" '+(existing.gymTime==='morning'?'selected':'')+'>Early AM</option>'+
        '<option value="afternoon" '+(existing.gymTime!=='morning'?'selected':'')+'>Afternoon</option>'+
      '</select>'+
    '</div>';
  body.appendChild(meta);

  // Boxing done toggle
  var boxRow = document.createElement('div');
  boxRow.className = 'log-boxing-row';
  boxRow.innerHTML =
    '<label class="log-check-label">'+
      '<input type="checkbox" id="logBoxingDone" '+(existing.boxingDone?'checked':'')+'>'+
      '<span>&#x1F94A; Boxing finisher completed</span>'+
    '</label>';
  body.appendChild(boxRow);

  // Exercises
  exercises.forEach(function(ex, idx) {
    var saved = existing.exercises ? (existing.exercises[idx]||{}) : {};
    var savedSets = saved.sets || [{kg:'',reps:''}];

    var exBlock = document.createElement('div');
    exBlock.className = 'log-exercise';
    exBlock.dataset.idx = idx;

    var setsHTML = savedSets.map(function(set, si) {
      return buildSetRow(si, set.kg, set.reps, ex.isTime);
    }).join('');

    exBlock.innerHTML =
      '<div class="log-ex__header">'+
        '<span class="log-ex__icon">'+CAT_ICON[ex.cat]+'</span>'+
        '<span class="log-ex__name">'+ex.name+'</span>'+
        (saved.sets && saved.sets.length ? '<span class="log-ex__pb" id="pb-'+idx+'">'+getPBTag(saved.sets, ex.isTime)+'</span>' : '')+
      '</div>'+
      '<div class="log-sets" id="sets-'+idx+'">'+setsHTML+'</div>'+
      '<button class="btn-add-set" data-exidx="'+idx+'" data-istime="'+(ex.isTime?'1':'0')+'">+ Add Set</button>';

    body.appendChild(exBlock);
  });

  // Wire up add-set buttons
  body.querySelectorAll('.btn-add-set').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var idx = parseInt(btn.dataset.exidx);
      var isTime = btn.dataset.istime === '1';
      var setsContainer = document.getElementById('sets-'+idx);
      var setNum = setsContainer.querySelectorAll('.log-set-row').length;
      var newRow = document.createElement('div');
      newRow.innerHTML = buildSetRow(setNum, '', '', isTime);
      setsContainer.appendChild(newRow.firstElementChild);
    });
  });

  document.getElementById('logModal').style.display = 'flex';
}

function buildSetRow(setNum, kg, reps, isTime) {
  return '<div class="log-set-row">'+
    '<span class="log-set-num">S'+(setNum+1)+'</span>'+
    (isTime
      ? '<input class="log-input log-input--time" type="number" placeholder="sec" value="'+(kg||'')+'" min="1" max="300"> <span class="log-unit">sec</span>'
      : '<input class="log-input log-input--kg" type="number" placeholder="kg" value="'+(kg||'')+'" step="2.5" min="0" max="500"> <span class="log-sep">&times;</span> <input class="log-input log-input--reps" type="number" placeholder="reps" value="'+(reps||'')+'" min="1" max="100">'
    )+
  '</div>';
}

function getPBTag(sets, isTime) {
  if(!sets||!sets.length) return '';
  var best = sets.reduce(function(a,b){ return (parseFloat(b.kg)||0)>(parseFloat(a.kg)||0)?b:a; }, sets[0]);
  if(!best.kg) return '';
  return isTime ? best.kg+'s best' : best.kg+'kg &times; '+best.reps;
}

function closeLogModal() {
  document.getElementById('logModal').style.display = 'none';
  pendingLogDay = null;
}

function saveLog() {
  if(pendingLogDay === null) return;
  var exercises = DAY_EXERCISES[pendingLogDay] || [];
  var logData = {
    duration:   document.getElementById('logDuration').value,
    gymTime:    document.getElementById('logGymTime').value,
    boxingDone: document.getElementById('logBoxingDone').checked,
    savedAt:    new Date().toLocaleDateString('en-KE',{day:'2-digit',month:'short',year:'numeric'}),
    exercises:  [],
  };

  exercises.forEach(function(ex, idx) {
    var setsEl = document.getElementById('sets-'+idx);
    var sets = [];
    setsEl.querySelectorAll('.log-set-row').forEach(function(row) {
      var kgEl   = row.querySelector('.log-input--kg, .log-input--time');
      var repsEl = row.querySelector('.log-input--reps');
      var kg   = kgEl ? kgEl.value.trim() : '';
      var reps = repsEl ? repsEl.value.trim() : '';
      if(kg||reps) sets.push({kg:kg, reps:reps});
    });
    logData.exercises.push({ name:ex.name, sets:sets });
  });

  saveWorkoutLog(currentWeek, pendingLogDay, logData);

  // Auto-mark day as done
  var weekData = getWeekData(currentWeek);
  if(!weekData[pendingLogDay]) toggleDay(currentWeek, pendingLogDay);

  closeLogModal();
  renderTracker();
  renderStrengthSummary();
}

// ================================================================
// STRENGTH SUMMARY
// ================================================================
function renderStrengthSummary() {
  var container = document.getElementById('strengthSummary');
  var allLogs = getAllLogs();
  var keys = Object.keys(allLogs);
  if(!keys.length) {
    container.innerHTML = '<p style="font-size:var(--text-sm);color:var(--color-muted);padding:var(--space-2) 0;">No sessions logged yet. Complete a workout to see your progress here.</p>';
    return;
  }

  // Aggregate best lift per exercise across all logs
  var bests = {};
  keys.forEach(function(k) {
    var log = allLogs[k];
    if(!log.exercises) return;
    log.exercises.forEach(function(ex) {
      if(!ex.sets||!ex.sets.length) return;
      ex.sets.forEach(function(set) {
        if(!set.kg) return;
        var kg = parseFloat(set.kg);
        if(!bests[ex.name] || kg > bests[ex.name].kg) {
          bests[ex.name] = { kg:kg, reps:set.reps, week: k.split('_')[0].replace('w','') };
        }
      });
    });
  });

  var entries = Object.entries(bests);
  if(!entries.length) {
    container.innerHTML = '<p style="font-size:var(--text-sm);color:var(--color-muted);">Log some weights to see your bests here.</p>';
    return;
  }

  container.innerHTML = '<div class="strength-grid">'+
    entries.map(function(e) {
      return '<div class="strength-item">'+
        '<div class="strength-item__name">'+e[0]+'</div>'+
        '<div class="strength-item__best"><span class="strength-item__kg">'+e[1].kg+'kg</span>'+(e[1].reps?' &times; '+e[1].reps+' reps':'')+'</div>'+
        '<div class="strength-item__week">Wk'+e[1].week+' best</div>'+
      '</div>';
    }).join('')+
  '</div>';
}

// ================================================================
// MEASUREMENTS
// ================================================================
function saveMeasurement() {
  var w = document.getElementById('inputWeight').value.trim();
  var waist = document.getElementById('inputWaist').value.trim();
  if(!w) return;
  addMeasure({week:currentWeek, weight:parseFloat(w), waist:waist?parseFloat(waist):null, date:new Date().toLocaleDateString('en-KE',{day:'2-digit',month:'short',year:'numeric'})});
  document.getElementById('inputWeight').value='';
  document.getElementById('inputWaist').value='';
  renderMeasurements();
}
function renderMeasurements() {
  var el = document.getElementById('measurementHistory');
  var data = getMeasure();
  if(!data.length){ el.innerHTML='<p class="measure-history__empty">No measurements saved yet.</p>'; return; }
  el.innerHTML = data.slice().reverse().slice(0,8).map(function(m){
    return '<div class="measure-history__entry">Wk'+m.week+' \u00b7 '+m.date+' \u00b7 <strong>'+m.weight+'kg</strong>'+(m.waist?' \u00b7 Waist: '+m.waist+'cm':'')+' <span class="entry-profile">['+PROFILES[activeProfile].name+']</span></div>';
  }).join('');
}

// ================================================================
// MEAL PLANNER
// ================================================================
function initPlanner() {
  mealPlan = loadPlanData() || JSON.parse(JSON.stringify(DEFAULT_PLAN));
  renderPlanner(); renderShoppingList();
  document.getElementById('btnResetPlan').addEventListener('click', function(){
    if(!confirm('Reset to default meal plan?')) return;
    mealPlan = JSON.parse(JSON.stringify(DEFAULT_PLAN));
    savePlanData(mealPlan); renderPlanner(); renderShoppingList();
  });
  document.getElementById('btnShopRefresh').addEventListener('click', renderShoppingList);
  document.addEventListener('click', function(e){ if(activePicker&&!e.target.closest('.meal-picker')&&!e.target.closest('.meal-slot__swap')) closePicker(); });
}

function renderPlanner() {
  var grid = document.getElementById('plannerGrid'); grid.innerHTML='';
  WEEK_DAYS.forEach(function(day,dayIdx) {
    var isGym=day.isGym; var card=document.createElement('div');
    card.className='planner-day'+(isGym?' planner-day--gym':'');
    card.innerHTML='<div class="planner-day__header"><div class="planner-day__name">'+day.name+'</div><div class="planner-day__badge '+(isGym?'badge--gym':'badge--rest')+'">'+(isGym?'\ud83e\udd4a Gym':'\ud83d\ude34 Rest')+'</div></div><div class="planner-day__slots" id="slots-'+dayIdx+'"></div><div class="planner-day__totals" id="totals-'+dayIdx+'"></div>';
    grid.appendChild(card);
    renderDaySlots(dayIdx, isGym);
  });
}

function renderDaySlots(dayIdx, isGym) {
  var container=document.getElementById('slots-'+dayIdx);
  var totalsEl=document.getElementById('totals-'+dayIdx);
  var dayPlan=mealPlan[dayIdx]||{}; container.innerHTML='';
  var totalKcal=0,totalProtein=0;
  MEAL_SLOTS.forEach(function(slot) {
    var meta=(slot==='preGym'&&!isGym)?REST_PRE_GYM:SLOT_META[slot];
    var meal=getMealById(dayPlan[slot]);
    if(meal){totalKcal+=meal.kcal;totalProtein+=meal.protein;}
    var slotEl=document.createElement('div'); slotEl.className='meal-slot';
    slotEl.innerHTML='<div class="meal-slot__meta"><span class="meal-slot__emoji">'+meta.emoji+'</span><div><div class="meal-slot__label">'+meta.label+'</div><div class="meal-slot__time">'+meta.time+'</div></div></div><div class="meal-slot__meal'+(meal?'':' meal-slot__meal--empty')+'"><div class="meal-slot__name">'+(meal?meal.name:'Tap to set meal')+'</div>'+(meal?'<div class="meal-slot__items">'+meal.items.join(' \u00b7 ')+'</div><div class="meal-slot__macros">'+meal.kcal+' kcal \u00b7 '+meal.protein+'g protein</div>':'')+'</div><button class="meal-slot__swap" title="Swap meal">&#8644;</button>';
    (function(s,g){ slotEl.querySelector('.meal-slot__swap').addEventListener('click',function(e){ e.stopPropagation(); openPicker(dayIdx,s,g,this); }); })(slot,isGym);
    container.appendChild(slotEl);
  });
  totalsEl.innerHTML='<div class="day-totals"><span class="day-totals__item"><span class="day-totals__val" style="color:var(--color-gold)">'+totalKcal+'</span> kcal</span><span class="day-totals__sep">\u00b7</span><span class="day-totals__item"><span class="day-totals__val" style="color:var(--color-green)">'+totalProtein+'g</span> protein</span></div>';
}

function openPicker(dayIdx,slot,isGym,anchor) {
  closePicker(); activePicker={dayIdx:dayIdx,slot:slot};
  var pool=getPoolForSlot(slot,isGym); var currentId=(mealPlan[dayIdx]||{})[slot];
  var picker=document.createElement('div'); picker.className='meal-picker';
  picker.innerHTML='<div class="meal-picker__title">Choose '+(SLOT_META[slot]?SLOT_META[slot].label:'Meal')+'</div>'+pool.map(function(m){ return '<div class="meal-picker__option'+(m.id===currentId?' meal-picker__option--active':'')+'" data-id="'+m.id+'"><div class="meal-picker__opt-name">'+m.name+'</div><div class="meal-picker__opt-items">'+m.items.slice(0,3).join(' \u00b7 ')+(m.items.length>3?' \u2026':'')+'</div><div class="meal-picker__opt-macros">'+m.kcal+' kcal \u00b7 '+m.protein+'g protein</div></div>'; }).join('');
  picker.querySelectorAll('.meal-picker__option').forEach(function(opt) {
    opt.addEventListener('click', function(e) {
      e.stopPropagation();
      if(!mealPlan[dayIdx]) mealPlan[dayIdx]={};
      mealPlan[dayIdx][slot]=opt.dataset.id; savePlanData(mealPlan); closePicker();
      renderDaySlots(dayIdx,isGym); renderShoppingList();
    });
  });
  anchor.style.position='relative'; anchor.appendChild(picker);
}
function closePicker(){ document.querySelectorAll('.meal-picker').forEach(function(p){p.remove();}); activePicker=null; }

function renderShoppingList() {
  var counts={};
  Object.values(mealPlan).forEach(function(dayPlan) {
    Object.values(dayPlan).forEach(function(mealId) {
      var meal=getMealById(mealId); if(!meal) return;
      meal.items.forEach(function(item) {
        var key=item.replace(/^[\d\s\.\-]+/,'').replace(/\(.*?\)/g,'').replace(/half|quarter|cup|small|large|medium/gi,'').trim().toLowerCase();
        counts[key]=(counts[key]||0)+1;
      });
    });
  });
  var CATS={'🥩 Proteins':['chicken','beef','tilapia','fish','omena','pork','egg'],'🫘 Legumes':['beans','lentils','githeri','green grams','peas','ndengu'],'🍠 Carbs':['rice','ugali','sweet potato','nduma','banana'],'🥬 Vegetables':['spinach','kale','sukuma','lettuce','cucumber','tomato','managu','terere','avocado','onion'],'🧂 Other':[]};
  var buckets={}; Object.keys(CATS).forEach(function(k){buckets[k]=[];});
  Object.entries(counts).forEach(function(entry) {
    var item=entry[0],count=entry[1]; var placed=false;
    for(var cat in CATS){ if(CATS[cat].some(function(kw){return item.includes(kw);})){buckets[cat].push({item:item,count:count});placed=true;break;} }
    if(!placed) buckets['🧂 Other'].push({item:item,count:count});
  });
  var container=document.getElementById('shoppingList'); container.innerHTML='';
  Object.entries(buckets).forEach(function(entry) {
    var cat=entry[0],items=entry[1]; if(!items.length) return;
    var seen=new Set(); var unique=items.filter(function(x){if(seen.has(x.item))return false;seen.add(x.item);return true;});
    var section=document.createElement('div'); section.className='shop-section';
    section.innerHTML='<div class="shop-section__title">'+cat+'</div>'+unique.map(function(x){return '<label class="shop-item"><input type="checkbox" class="shop-check"><span class="shop-item__name">'+x.item.charAt(0).toUpperCase()+x.item.slice(1)+'</span><span class="shop-item__freq">'+x.count+'x this week</span></label>';}).join('');
    section.querySelectorAll('.shop-check').forEach(function(cb){ cb.addEventListener('change',function(){cb.closest('.shop-item').classList.toggle('shop-item--done',cb.checked);}); });
    container.appendChild(section);
  });
}

// ================================================================
// BOOT
// ================================================================
document.addEventListener('DOMContentLoaded', function() {
  initNav();
  initProfiles();
  initGymTime();
  initTracker();
  initPlanner();
});
