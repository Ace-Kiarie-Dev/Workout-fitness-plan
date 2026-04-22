// ============================================
// PETER'S FIT PLAN — Exercise Form Guide
// js/exercises.js
// Tap any exercise row to expand form tips.
// Ready for image/video slots when you add media.
// ============================================

var EXERCISES = {

  // ── DAY 1 · UPPER PUSH ───────────────────────────────────────

  'd1-barbell': [
    {
      name: 'Barbell Flat Bench Press',
      sets: '4 × 8–10', equip: 'Bar + Plates + Flat Bench',
      muscles: ['Chest', 'Triceps', 'Front Delts'],
      setup: 'Lie flat, eyes under the bar. Grip slightly wider than shoulder-width. Feet flat on floor.',
      cues: [
        'Squeeze the bar like you\'re trying to bend it apart — activates chest harder',
        'Pull your shoulder blades together and DOWN before you unrack',
        'Bar should touch just below your nipple line, not your neck',
        'Drive your feet into the floor on every press — full body tension',
        'Control the descent for 2 seconds, explode up',
      ],
      avoid: 'Don\'t let your lower back arch excessively off the bench. Don\'t bounce the bar off your chest.',
      boxing: 'The push mechanics directly transfer to your cross punch — chest activation = power.',
    },
    {
      name: 'Barbell Overhead Press (OHP)',
      sets: '3 × 10', equip: 'Bar + Plates (standing)',
      muscles: ['Front Delts', 'Side Delts', 'Triceps', 'Core'],
      setup: 'Stand with feet shoulder-width. Bar rests on upper chest/front delts. Grip just outside shoulders.',
      cues: [
        'Brace your core like you\'re about to take a punch — the whole time',
        'Push the bar straight up, slightly back at the top so it\'s over your spine',
        'Squeeze your glutes hard — stops your lower back from overextending',
        'At the top, shrug your traps up slightly to lock the shoulder in',
        'Lower slowly — 2 seconds down',
      ],
      avoid: 'Don\'t lean back into a standing incline press. Don\'t let elbows flare forward — keep them slightly in front.',
      boxing: 'OHP builds the shoulder stability you need for hooks and uppercuts — don\'t skip it.',
    },
    {
      name: 'Barbell Close-Grip Bench Press',
      sets: '3 × 10', equip: 'Bar + Plates + Flat Bench',
      muscles: ['Triceps', 'Inner Chest', 'Front Delts'],
      setup: 'Same as flat bench but grip shoulder-width or slightly inside. Not too close — wrists will hurt.',
      cues: [
        'Keep elbows tucked close to your sides — they shouldn\'t flare out',
        'Think "push the bar away from your face" not just "up"',
        'Squeeze the triceps hard at the top lockout',
        'Same foot drive as flat bench — don\'t go lazy on this',
      ],
      avoid: 'Don\'t grip too narrow (inside 6 inches) — puts bad stress on wrists. Don\'t let the bar drift toward your face.',
      boxing: 'Directly builds punching extension power — every jab and cross ends with a tricep lock.',
    },
  ],

  'd1-iso': [
    {
      name: 'Incline Dumbbell Press',
      sets: '3 × 12', equip: 'Incline Bench + DBs',
      muscles: ['Upper Chest', 'Front Delts', 'Triceps'],
      setup: 'Bench at 30–45°. DBs at chest level, elbows at 45° angle to body (not flared out flat).',
      cues: [
        'Start with DBs touching at the top, lower them with control',
        'Think of your elbows making an arrow shape pointing at your feet — not a T',
        'At the bottom, get a full chest stretch before pressing',
        'Press and angle DBs slightly inward at the top — better chest squeeze',
      ],
      avoid: 'Don\'t set the bench too high (above 45°) — it becomes a shoulder press and loses chest.',
      boxing: 'Builds the upper chest thickness that powers your uppercut.',
    },
    {
      name: 'Dumbbell Lateral Raises',
      sets: '3 × 15', equip: 'Dumbbells',
      muscles: ['Side Delts'],
      setup: 'Stand or sit. DBs at sides, slight bend in elbow. Go light — most people overload this.',
      cues: [
        'Lead with your elbows, not your hands — imagine pouring water from a jug',
        'Stop at shoulder height — going higher is traps, not delts',
        'Pause at the top for 1 second. Feel the burn.',
        'Lower slowly — 3 seconds down. The descent is where gains happen',
        'Keep a tiny forward lean — 10–15° — takes strain off joints',
      ],
      avoid: 'Don\'t use momentum or swing. Don\'t shrug your traps up as you raise. Go lighter than you think.',
      boxing: 'Builds shoulder width and endurance — keeps your guard up in late rounds.',
    },
    {
      name: 'Smith Machine Shoulder Press',
      sets: '3 × 12', equip: 'Smith Machine',
      muscles: ['Front Delts', 'Side Delts', 'Triceps'],
      setup: 'Seat positioned so the bar comes to upper chest level. Grip slightly outside shoulder-width.',
      cues: [
        'Press in front of your face, not behind neck — behind neck compresses the spine',
        'Keep core tight, don\'t let your lower back arch off the seat',
        'Full lockout at the top, controlled descent',
        'Smith machine keeps the path fixed — use it to focus purely on muscle, not balance',
      ],
      avoid: 'Never press behind the neck. Don\'t go too heavy — your rotator cuff is at risk.',
      boxing: 'Shoulder pressing strength = punch output endurance.',
    },
    {
      name: 'Tricep Overhead Extension',
      sets: '3 × 12', equip: 'Single Heavy DB',
      muscles: ['Long Head Tricep', 'All Tricep Heads'],
      setup: 'Hold one DB with both hands overhead, gripping under the inner plate. Elbows close to ears.',
      cues: [
        'Only your forearms should move — upper arms stay locked vertical',
        'Lower the DB behind your head slowly until you feel the stretch',
        'Keep elbows pointing forward, not flaring sideways',
        'Squeeze the triceps hard at the top lockout — pause 1 second',
      ],
      avoid: 'Don\'t let your elbows drift out wide — you lose tension and strain the shoulder. Don\'t use your back to assist.',
      boxing: 'The long head of the tricep powers your punch extension — this exercise hits it directly.',
    },
  ],

  // ── DAY 2 · LOWER BODY + CORE ────────────────────────────────

  'd2-barbell': [
    {
      name: 'Barbell Back Squat',
      sets: '4 × 10', equip: 'Squat Rack + Bar + Plates',
      muscles: ['Quads', 'Glutes', 'Hamstrings', 'Core', 'Spinal Erectors'],
      setup: 'Bar rests on your upper traps (high bar) or rear delts (low bar). Feet shoulder-width, toes pointed out 15–30°.',
      cues: [
        'Take a BIG breath into your belly before you descend — brace your whole trunk',
        'Push your knees out in the direction of your toes — don\'t let them cave in',
        'Sit DOWN and BACK like you\'re sitting onto a chair behind you',
        'Hit at least parallel — thighs level with the floor',
        'Drive through your heels to stand, push your hips forward at the top',
        'Keep your chest tall — don\'t let your upper back round forward',
      ],
      avoid: 'Don\'t let knees cave inward (biggest injury risk). Don\'t let your heels rise. Don\'t rush the descent.',
      boxing: 'The squat is the engine of your punching power — all knockout power starts from the legs.',
    },
    {
      name: 'Barbell Romanian Deadlift (RDL)',
      sets: '4 × 10', equip: 'Bar + Plates (floor)',
      muscles: ['Hamstrings', 'Glutes', 'Lower Back', 'Core'],
      setup: 'Stand hip-width. Bar in hands, just outside hips. Soft bend in knees throughout.',
      cues: [
        'This is a HINGE, not a squat — your hips push back, not your knees bending down',
        'Keep the bar dragging close to your legs the entire way down',
        'Feel the hamstring stretch at the bottom — that\'s your cue to come back up',
        'Push your hips FORWARD to return to standing, not just pulling your back up',
        'Keep your back flat and chest up — your spine should be in a straight line',
        'Stop at mid-shin or when your back starts to round — whichever comes first',
      ],
      avoid: 'This is NOT a deadlift from the floor. Don\'t round your lower back. Don\'t lock your knees straight.',
      boxing: 'Hamstring and glute strength = hip rotation power = the force behind every single punch.',
    },
    {
      name: 'Barbell Hip Thrust',
      sets: '3 × 12', equip: 'Bar + Plates + Flat Bench',
      muscles: ['Glutes', 'Hamstrings', 'Core'],
      setup: 'Upper back rests on the bench edge. Bar across your hips with a pad or folded towel. Feet flat, hip-width.',
      cues: [
        'Drive through your heels — not your toes',
        'At the top, your shins should be vertical and hips fully extended',
        'Squeeze your glutes HARD at the top and hold for 1 second',
        'Don\'t hyperextend your lower back — keep your ribs down',
        'Chin slightly tucked — don\'t crane your neck back',
      ],
      avoid: 'Don\'t let the bar roll onto your hip bones without padding — it will bruise. Don\'t rush the movement.',
      boxing: 'Direct glute power = explosive hip extension = knockout punch power. This is your secret weapon.',
    },
  ],

  'd2-acc': [
    {
      name: 'Walking Dumbbell Lunges',
      sets: '3 × 10 each', equip: 'Dumbbells',
      muscles: ['Quads', 'Glutes', 'Hamstrings', 'Balance'],
      setup: 'Hold DBs at your sides. Step forward into a lunge, then step the rear foot forward to meet front foot.',
      cues: [
        'Big step — your front shin should be near-vertical at the bottom',
        'Lower your back knee toward the floor but don\'t let it slam down',
        'Keep your torso tall and upright throughout',
        'Push through your front heel to step forward, not your toes',
        'Keep your core braced — don\'t twist your hips as you step',
      ],
      avoid: 'Don\'t let your front knee shoot way past your toes. Don\'t lean forward with your chest.',
      boxing: 'Single-leg strength and hip stability = better footwork and stance transitions in the ring.',
    },
    {
      name: 'Goblet Squat',
      sets: '3 × 15', equip: 'Single DB',
      muscles: ['Quads', 'Glutes', 'Core', 'Upper Back'],
      setup: 'Hold one DB vertically at your chest with both hands cupping the top plate. Feet shoulder-width.',
      cues: [
        'Use it to practice perfect squat form — the front load keeps your chest up naturally',
        'Push your elbows between your knees at the bottom to open your hips',
        'Go deep — this teaches hip mobility alongside strength',
        'Keep your heels on the floor throughout',
      ],
      avoid: 'Don\'t let the DB pull you forward — hold it close to your chest.',
      boxing: 'The depth and mobility work here directly improves your fighting stance stability.',
    },
    {
      name: 'Plank Hold',
      sets: '3 × 45 sec', equip: 'Bodyweight',
      muscles: ['Core', 'Transverse Abdominis', 'Shoulders', 'Glutes'],
      setup: 'Forearms on floor, elbows under shoulders. Body in a straight line from head to heels.',
      cues: [
        'Squeeze your abs like you\'re about to get punched — maintain that the whole time',
        'Squeeze your glutes hard — stops your hips from sagging',
        'Push the floor away with your forearms — creates more tension',
        'Breathe — short inhale through nose, exhale through pursed lips',
        'Look at a spot on the floor — don\'t crane your neck up or drop your head',
      ],
      avoid: 'Don\'t let your hips sag down or pike up. Don\'t hold your breath.',
      boxing: 'Core stability is what connects your lower body power to your upper body punches.',
    },
    {
      name: 'Ab Wheel / Crunches',
      sets: '3 × 15–20', equip: 'Floor / Bar (roll)',
      muscles: ['Rectus Abdominis', 'Hip Flexors', 'Obliques'],
      setup: 'For crunches: lie flat, hands behind head lightly. For ab wheel: kneeling start, roll out and back.',
      cues: [
        'Crunches: curl your RIB CAGE toward your pelvis — don\'t just move your head and neck',
        'Exhale hard as you crunch up — forces deeper ab engagement',
        'Ab wheel: brace your core before you roll out, keep your back flat',
        'Ab wheel: only roll as far as you can keep your hips from dropping',
        'Slow and controlled beats fast and sloppy every time',
      ],
      avoid: 'Don\'t yank your neck with your hands. Don\'t use momentum to swing up.',
      boxing: 'Strong abs = absorb body shots + rotate your punches harder.',
    },
    {
      name: 'Barbell Landmine Twist',
      sets: '3 × 12 each', equip: 'Bar + one plate (corner)',
      muscles: ['Obliques', 'Core', 'Shoulders', 'Rotational Stability'],
      setup: 'Wedge one end of the bar in a corner. Hold the other end with both hands extended in front of you at chest height.',
      cues: [
        'Rotate from your hips and torso — not just your arms',
        'Keep your arms slightly bent and FIXED — the movement comes from your core rotation',
        'Control the rotation both ways — this is a core exercise, not a swing',
        'Keep your feet planted and knees slightly bent',
        'Breathe out on each rotation',
      ],
      avoid: 'Don\'t use your arms to move the bar — your torso is the engine. Don\'t twist your spine under load.',
      boxing: 'This is the most boxing-specific core exercise — it directly trains the rotational mechanics of every punch.',
    },
  ],

  // ── DAY 3 · UPPER PULL ───────────────────────────────────────

  'd3-barbell': [
    {
      name: 'Barbell Bent-Over Row',
      sets: '4 × 10', equip: 'Bar + Plates',
      muscles: ['Lats', 'Mid Traps', 'Rhomboids', 'Biceps', 'Lower Back'],
      setup: 'Hinge at hips until torso is roughly 45°. Bar hanging, overhand grip just outside shoulder-width.',
      cues: [
        'Pull the bar to your lower chest — not your belly button, not your neck',
        'Lead with your elbows, driving them back and up',
        'Squeeze your shoulder blades together at the top — hold 1 second',
        'Keep your lower back flat and your core braced the entire time',
        'The bar should stay close to your legs on the way up',
        'Lower with control — 2 seconds down',
      ],
      avoid: 'Don\'t round your lower back. Don\'t use your whole body to jerk the weight up. Don\'t let your torso rise past 45°.',
      boxing: 'Back strength is your punching recovery — every time you retract a punch, your back muscles are firing.',
    },
    {
      name: 'Barbell Upright Row',
      sets: '3 × 12', equip: 'Bar + Plates',
      muscles: ['Side Delts', 'Traps', 'Biceps'],
      setup: 'Stand holding bar with overhand grip, hands about 6 inches apart. Bar starts at hip level.',
      cues: [
        'Lead with your elbows — they should always be ABOVE your hands throughout',
        'Pull the bar up close to your body — almost dragging up your torso',
        'Stop when the bar reaches your lower chest/collarbone level',
        'Pause, squeeze the traps and delts, then lower slowly',
        'Use a light to moderate weight — this is a precision movement',
      ],
      avoid: 'Don\'t pull to your chin — this compresses the shoulder joint. Stop at collarbone level.',
      boxing: 'Builds the trap and delt combination that protects your chin in guard position.',
    },
    {
      name: 'Barbell Bicep Curl',
      sets: '3 × 12', equip: 'Bar + Light Plates',
      muscles: ['Biceps', 'Brachialis', 'Forearms'],
      setup: 'Stand holding bar with underhand grip, shoulder-width. Arms fully extended, elbows at your sides.',
      cues: [
        'Keep your elbows PINNED to your sides — they are the fixed pivot point',
        'Curl the bar up by contracting your biceps — not swinging your back',
        'Squeeze hard at the top, wrists straight or slightly flexed',
        'Lower slowly — 3 seconds down — this is where the bicep grows',
        'Full extension at the bottom — don\'t shortcut the range of motion',
      ],
      avoid: 'Don\'t swing your back. Don\'t let your elbows drift forward as you curl. Don\'t use wrist momentum.',
      boxing: 'Bicep strength controls your guard position and the snap-back of your punches.',
    },
  ],

  'd3-iso': [
    {
      name: 'Smith Machine Row (underhand)',
      sets: '3 × 12', equip: 'Smith Machine',
      muscles: ['Lower Lats', 'Biceps', 'Mid Back'],
      setup: 'Hinge at hips, grab bar underhand (palms facing up). Torso at 45°. Same as bent-over row but underhand.',
      cues: [
        'Underhand grip shifts emphasis to the lower lats — feel the difference',
        'Pull to your lower abdomen, not your chest',
        'Drive your elbows back and close to your body',
        'The Smith machine path helps you focus on the muscle without worrying about balance',
        'Squeeze and hold at the top — 1 second',
      ],
      avoid: 'Don\'t let your lower back round. Don\'t use the Smith machine safety as an excuse to go sloppy.',
      boxing: 'Lower lat strength = pulling your punches back fast = setting up combinations.',
    },
    {
      name: 'Single-Arm DB Row',
      sets: '3 × 12 each', equip: 'DB + Flat Bench',
      muscles: ['Lats', 'Rhomboids', 'Rear Delts', 'Biceps'],
      setup: 'One knee and same-side hand on bench. Other foot on floor. DB hanging from working arm.',
      cues: [
        'Pull the DB to your hip — not your armpit',
        'Think "put the DB in your back pocket"',
        'Let your shoulder blade retract fully at the top — full squeeze',
        'Keep your torso parallel to the floor — don\'t rotate your hips to cheat',
        'Lower the DB until your arm is fully extended — full stretch at the bottom',
      ],
      avoid: 'Don\'t rotate your whole torso to lift more weight. Don\'t rush — control both phases.',
      boxing: 'Single-arm rows fix strength imbalances between your dominant and non-dominant side — critical for balanced punching.',
    },
    {
      name: 'Hammer Curl',
      sets: '3 × 12', equip: 'Dumbbells',
      muscles: ['Brachialis', 'Brachioradialis', 'Biceps'],
      setup: 'Stand holding DBs with neutral grip (palms facing each other). Elbows at sides.',
      cues: [
        'Same mechanics as barbell curl — elbows stay fixed, only forearms move',
        'The neutral grip hits the brachialis — a muscle UNDER the bicep that makes the bicep look taller',
        'Keep the DBs neutral throughout the movement — don\'t rotate your wrists',
        'Slow on the way down — 3 seconds',
      ],
      avoid: 'Don\'t swing. Don\'t let elbows drift forward.',
      boxing: 'Brachialis strength = forearm and elbow stability when your punches land on a hard target.',
    },
    {
      name: 'DB Rear Delt Raise',
      sets: '3 × 15', equip: 'Dumbbells',
      muscles: ['Rear Delts', 'Rhomboids', 'Mid Traps'],
      setup: 'Hinge forward until torso is near parallel. DBs hanging below chest, slight elbow bend.',
      cues: [
        'Raise the DBs out to the sides in an arc — like a bird spreading wings',
        'Lead with your elbows, not your hands',
        'Squeeze your shoulder blades together at the top',
        'Go LIGHT — rear delts are small and weak, most people overload this heavily',
        'Lower slowly — this muscle responds best to high reps and slow negatives',
      ],
      avoid: 'Don\'t raise your torso to cheat. Don\'t shrug your traps instead of moving your rear delts.',
      boxing: 'Rear delts keep your shoulder joint healthy and balanced — critical for long-term punching without injury.',
    },
  ],
};

// ── RENDER FUNCTION ──────────────────────────────────────────────

function renderExerciseLists() {
  var lists = {
    'exlist-d1-barbell': EXERCISES['d1-barbell'],
    'exlist-d1-iso':     EXERCISES['d1-iso'],
    'exlist-d2-barbell': EXERCISES['d2-barbell'],
    'exlist-d2-acc':     EXERCISES['d2-acc'],
    'exlist-d3-barbell': EXERCISES['d3-barbell'],
    'exlist-d3-iso':     EXERCISES['d3-iso'],
  };

  Object.keys(lists).forEach(function(containerId) {
    var container = document.getElementById(containerId);
    if (!container) return;
    var exs = lists[containerId];

    exs.forEach(function(ex, i) {
      var uid = containerId + '-' + i;

      var row = document.createElement('div');
      row.className = 'ex-row';
      row.id = 'exrow-' + uid;

      row.innerHTML =
        '<div class="ex-row__main">' +
          '<div class="ex-row__info">' +
            '<span class="ex-row__name">' + ex.name + '</span>' +
            '<div class="ex-row__chips">' +
              '<span class="sets-badge">' + ex.sets + '</span>' +
              '<span class="ex-row__equip">' + ex.equip + '</span>' +
            '</div>' +
          '</div>' +
          '<button class="ex-row__tip-btn" data-uid="' + uid + '" aria-expanded="false" aria-label="Show form tips">📋 Form</button>' +
        '</div>' +
        '<div class="ex-tips" id="tips-' + uid + '" hidden>' +
          buildTipsHTML(ex) +
        '</div>';

      container.appendChild(row);

      // Toggle handler
      var btn = row.querySelector('.ex-row__tip-btn');
      var tips = row.querySelector('.ex-tips');
      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        var isOpen = !tips.hidden;
        tips.hidden = isOpen;
        btn.setAttribute('aria-expanded', String(!isOpen));
        btn.classList.toggle('ex-row__tip-btn--active', !isOpen);
        btn.textContent = isOpen ? '📋 Form' : '✕ Close';
      });
    });
  });
}

function buildTipsHTML(ex) {
  var muscleChips = ex.muscles.map(function(m) {
    return '<span class="muscle-chip">' + m + '</span>';
  }).join('');

  var cueItems = ex.cues.map(function(c, i) {
    return '<li class="tip-cue"><span class="tip-cue__num">' + (i+1) + '</span><span>' + c + '</span></li>';
  }).join('');

  return (
    '<div class="ex-tips__inner">' +
      '<div class="ex-tips__muscles">' + muscleChips + '</div>' +
      '<div class="ex-tips__block">' +
        '<div class="ex-tips__block-title">📐 Setup</div>' +
        '<p class="ex-tips__text">' + ex.setup + '</p>' +
      '</div>' +
      '<div class="ex-tips__block">' +
        '<div class="ex-tips__block-title">✅ Form Cues</div>' +
        '<ol class="tip-cue-list">' + cueItems + '</ol>' +
      '</div>' +
      '<div class="ex-tips__block ex-tips__avoid">' +
        '<div class="ex-tips__block-title">🚫 Avoid</div>' +
        '<p class="ex-tips__text">' + ex.avoid + '</p>' +
      '</div>' +
      (ex.boxing ? '<div class="ex-tips__block ex-tips__boxing">' +
        '<div class="ex-tips__block-title">🥊 Boxing Link</div>' +
        '<p class="ex-tips__text">' + ex.boxing + '</p>' +
      '</div>' : '') +
      // Video slot — ready for future media
      '<div class="ex-tips__media-slot" id="media-' + ex.name.replace(/\s+/g,'-').toLowerCase() + '">' +
        '<div class="ex-tips__media-placeholder">🎬 Form video coming soon</div>' +
      '</div>' +
    '</div>'
  );
}

// Boot
document.addEventListener('DOMContentLoaded', function() {
  renderExerciseLists();
});
