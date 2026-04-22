// ============================================
// PETER'S FIT PLAN — Gym Sheet PDF Generator
// js/pdfgen.js
// Uses jsPDF (CDN) — no backend required.
// Generates a printable session sheet per day.
// ============================================

// jsPDF loaded via CDN in index.html

var GYM_SHEET_DAYS = [
  {
    label:    'Day 1 — Upper Push',
    day:      'Monday',
    color:    [74, 222, 128],   // green
    warmup:   'Shadow box 3 × 1 min rounds · 30 sec rest between rounds',
    sections: [
      {
        title: 'Barbell Compound Lifts',
        exercises: [
          { name: 'Barbell Flat Bench Press',      sets: 4, reps: '8–10', equip: 'Bar + Plates + Bench' },
          { name: 'Barbell Overhead Press (OHP)',  sets: 3, reps: '10',   equip: 'Bar + Plates (standing)' },
          { name: 'Barbell Close-Grip Bench Press',sets: 3, reps: '10',   equip: 'Bar + Plates + Bench' },
        ]
      },
      {
        title: 'Isolation Finishers',
        exercises: [
          { name: 'Incline Dumbbell Press',        sets: 3, reps: '12',   equip: 'Incline Bench + DBs' },
          { name: 'Dumbbell Lateral Raises',       sets: 3, reps: '15',   equip: 'Dumbbells' },
          { name: 'Smith Machine Shoulder Press',  sets: 3, reps: '12',   equip: 'Smith Machine' },
          { name: 'Tricep Overhead Extension',     sets: 3, reps: '12',   equip: 'Single Heavy DB' },
        ]
      },
    ],
    boxing: '3 rounds × 2 min shadow boxing · 1 min rest between rounds\nCombos: Jab-cross → Jab-cross-hook → Freestyle',
  },
  {
    label:    'Day 2 — Lower Body + Core',
    day:      'Wednesday',
    color:    [251, 191, 36],   // gold
    warmup:   'BW squats × 15 · Leg swings × 10 each side · Hip circles × 10',
    sections: [
      {
        title: 'Barbell Compound Lifts',
        exercises: [
          { name: 'Barbell Back Squat',            sets: 4, reps: '10',   equip: 'Squat Rack + Bar + Plates' },
          { name: 'Barbell Romanian Deadlift',     sets: 4, reps: '10',   equip: 'Bar + Plates (floor)' },
          { name: 'Barbell Hip Thrust',            sets: 3, reps: '12',   equip: 'Bar + Plates + Bench' },
        ]
      },
      {
        title: 'Accessory + Core',
        exercises: [
          { name: 'Walking Dumbbell Lunges',       sets: 3, reps: '10ea', equip: 'Dumbbells' },
          { name: 'Goblet Squat',                  sets: 3, reps: '15',   equip: 'Single DB' },
          { name: 'Plank Hold',                    sets: 3, reps: '45s',  equip: 'Bodyweight' },
          { name: 'Ab Wheel / Crunches',           sets: 3, reps: '15–20',equip: 'Floor / Bar' },
          { name: 'Barbell Landmine Twist',        sets: 3, reps: '12ea', equip: 'Bar + 1 plate (corner)' },
        ]
      },
    ],
    boxing: '4 rounds × 1 min Squat + Jab-Jab-Cross combo · 30 sec rest\nStand from squat, throw punches immediately',
  },
  {
    label:    'Day 3 — Upper Pull',
    day:      'Friday',
    color:    [96, 165, 250],   // blue
    warmup:   'Shadow boxing 3 × 1 min rounds · Arm circles × 20',
    sections: [
      {
        title: 'Barbell Compound Lifts',
        exercises: [
          { name: 'Barbell Bent-Over Row',         sets: 4, reps: '10',   equip: 'Bar + Plates' },
          { name: 'Barbell Upright Row',           sets: 3, reps: '12',   equip: 'Bar + Plates' },
          { name: 'Barbell Bicep Curl',            sets: 3, reps: '12',   equip: 'Bar + Light Plates' },
        ]
      },
      {
        title: 'Isolation Accessory',
        exercises: [
          { name: 'Smith Machine Row (underhand)', sets: 3, reps: '12',   equip: 'Smith Machine' },
          { name: 'Single-Arm DB Row',             sets: 3, reps: '12ea', equip: 'DB + Flat Bench' },
          { name: 'Hammer Curl',                   sets: 3, reps: '12',   equip: 'Dumbbells' },
          { name: 'DB Rear Delt Raise',            sets: 3, reps: '15',   equip: 'Dumbbells' },
        ]
      },
    ],
    boxing: '3 rounds × 3 min shadow boxing · 1 min rest between rounds\nR1: Jab-cross · R2: Jab-cross-hook-body · R3: Defense drills\nFinish: 50 bodyweight squats',
  },
];

// ── MAIN GENERATOR ───────────────────────────────────────────────

function generateGymPDF(dayIndex) {
  var day = GYM_SHEET_DAYS[dayIndex];
  if (!day) return;

  // jsPDF from CDN
  var doc = new window.jspdf.jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  var pageW   = 210;
  var pageH   = 297;
  var margin  = 14;
  var col     = [day.color[0], day.color[1], day.color[2]];
  var dark    = [13, 15, 14];
  var light   = [232, 237, 233];
  var muted   = [107, 122, 109];
  var cardBg  = [19, 23, 20];
  var y       = 0;

  // ── HEADER BANNER ──
  doc.setFillColor(dark[0], dark[1], dark[2]);
  doc.rect(0, 0, pageW, 38, 'F');

  // Accent left bar
  doc.setFillColor(col[0], col[1], col[2]);
  doc.rect(0, 0, 4, 38, 'F');

  // Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(light[0], light[1], light[2]);
  doc.text("PETER'S FIT PLAN", margin + 2, 13);

  // Day label
  doc.setFontSize(11);
  doc.setTextColor(col[0], col[1], col[2]);
  doc.text(day.label.toUpperCase(), margin + 2, 21);

  // Day + date line
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(muted[0], muted[1], muted[2]);
  doc.text(day.day + '  ·  Week ____  ·  Date: _______________  ·  Time: ☐ Early AM  ☐ Afternoon', margin + 2, 29);

  // Week indicator boxes
  doc.setDrawColor(col[0], col[1], col[2]);
  doc.setFillColor(dark[0], dark[1], dark[2]);

  // Small logo tag top right
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(muted[0], muted[1], muted[2]);
  doc.text('NESTURE-X', pageW - margin - 2, 13, { align: 'right' });
  doc.setFont('helvetica', 'normal');
  doc.text('12-Week Fat Loss', pageW - margin - 2, 18, { align: 'right' });

  y = 44;

  // ── WARMUP STRIP ──
  doc.setFillColor(30, 40, 32);
  doc.roundedRect(margin, y, pageW - margin * 2, 10, 2, 2, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(col[0], col[1], col[2]);
  doc.text('WARM-UP', margin + 4, y + 4.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(light[0], light[1], light[2]);
  doc.text(day.warmup, margin + 24, y + 4.5);
  y += 15;

  // ── SECTIONS ──
  var tableWidth = pageW - margin * 2;
  var colWidths  = [74, 20, 18, 18, 18, 18, 18];  // name, sets, s1, s2, s3, s4, notes

  day.sections.forEach(function(section) {

    // Section label
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(muted[0], muted[1], muted[2]);
    doc.text(section.title.toUpperCase(), margin, y + 4);
    y += 7;

    // Table header
    doc.setFillColor(dark[0], dark[1], dark[2]);
    doc.rect(margin, y, tableWidth, 7, 'F');

    var headers = ['Exercise', 'Equip', 'S1', 'S2', 'S3', 'S4', 'Notes'];
    var hColW   = [72, 44, 14, 14, 14, 14, 18];
    var hx = margin;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.5);
    doc.setTextColor(col[0], col[1], col[2]);
    headers.forEach(function(h, i) {
      doc.text(h, hx + 2, y + 4.8);
      hx += hColW[i];
    });
    y += 7;

    // Exercise rows
    section.exercises.forEach(function(ex, rowIdx) {
      var rowH = 12;
      var bg   = rowIdx % 2 === 0 ? [19, 23, 20] : [22, 27, 23];

      doc.setFillColor(bg[0], bg[1], bg[2]);
      doc.rect(margin, y, tableWidth, rowH, 'F');

      // Vertical dividers
      doc.setDrawColor(42, 48, 40);
      doc.setLineWidth(0.2);
      var dx = margin + hColW[0];
      for (var ci = 1; ci < hColW.length; ci++) {
        doc.line(dx, y, dx, y + rowH);
        dx += hColW[ci];
      }

      // Exercise name
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(light[0], light[1], light[2]);
      doc.text(ex.name, margin + 2, y + 5);

      // Sets target below name
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6);
      doc.setTextColor(col[0], col[1], col[2]);
      doc.text(ex.sets + ' sets × ' + ex.reps + ' reps', margin + 2, y + 9.5);

      // Equipment
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6);
      doc.setTextColor(muted[0], muted[1], muted[2]);
      doc.text(ex.equip, margin + hColW[0] + 2, y + 5, { maxWidth: hColW[1] - 4 });

      // Set log boxes (S1–S4)
      var setStartX = margin + hColW[0] + hColW[1];
      for (var s = 0; s < 4; s++) {
        var bx = setStartX + s * 14 + 1;
        // Top line: kg
        doc.setFillColor(13, 20, 14);
        doc.roundedRect(bx, y + 1.5, 11, 4, 0.5, 0.5, 'F');
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(5);
        doc.setTextColor(muted[0], muted[1], muted[2]);
        doc.text('kg', bx + 1, y + 4.2);
        // Bottom line: reps
        doc.setFillColor(13, 20, 14);
        doc.roundedRect(bx, y + 6.5, 11, 4, 0.5, 0.5, 'F');
        doc.setFontSize(5);
        doc.setTextColor(muted[0], muted[1], muted[2]);
        doc.text('reps', bx + 1, y + 9.2);
      }

      // Notes box
      var noteX = margin + hColW[0] + hColW[1] + 14 * 4 + 1;
      doc.setFillColor(13, 20, 14);
      doc.roundedRect(noteX, y + 1.5, 15, 9, 0.5, 0.5, 'F');

      y += rowH;
    });

    // Row border bottom
    doc.setDrawColor(42, 48, 40);
    doc.setLineWidth(0.3);
    doc.line(margin, y, margin + tableWidth, y);
    y += 6;
  });

  // ── BOXING FINISHER ──
  if (y + 28 > pageH - 20) { doc.addPage(); y = 14; }

  doc.setFillColor(30, 18, 14);
  doc.roundedRect(margin, y, tableWidth, 28, 3, 3, 'F');
  doc.setDrawColor(248, 113, 113);
  doc.setLineWidth(0.4);
  doc.roundedRect(margin, y, tableWidth, 28, 3, 3, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(251, 191, 36);
  doc.text('🥊  BOXING FINISHER', margin + 4, y + 7);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(light[0], light[1], light[2]);
  var boxLines = doc.splitTextToSize(day.boxing, tableWidth - 10);
  doc.text(boxLines, margin + 4, y + 13);

  // Done checkbox
  doc.setDrawColor(248, 113, 113);
  doc.setLineWidth(0.4);
  doc.rect(margin + tableWidth - 30, y + 5, 5, 5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(muted[0], muted[1], muted[2]);
  doc.text('Completed', margin + tableWidth - 23, y + 9);

  y += 33;

  // ── SESSION NOTES ──
  if (y + 32 > pageH - 20) { doc.addPage(); y = 14; }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(muted[0], muted[1], muted[2]);
  doc.text('SESSION NOTES', margin, y + 4);
  y += 8;

  doc.setFillColor(16, 20, 17);
  doc.roundedRect(margin, y, tableWidth, 28, 2, 2, 'F');
  doc.setDrawColor(42, 48, 40);
  doc.setLineWidth(0.2);
  // Ruled lines
  for (var l = 0; l < 4; l++) {
    doc.line(margin + 4, y + 6 + l * 6, margin + tableWidth - 4, y + 6 + l * 6);
  }
  y += 34;

  // ── BODY CHECK ──
  if (y + 22 > pageH - 14) { doc.addPage(); y = 14; }

  doc.setFillColor(16, 20, 17);
  doc.roundedRect(margin, y, tableWidth, 18, 2, 2, 'F');

  var fields = [
    { label: 'Duration', w: 38 },
    { label: 'Weight (kg)', w: 38 },
    { label: 'Waist (cm)', w: 38 },
    { label: 'Mood (1–10)', w: 38 },
    { label: 'Energy (1–10)', w: 44 },
  ];

  var fx = margin + 4;
  fields.forEach(function(f) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6);
    doc.setTextColor(col[0], col[1], col[2]);
    doc.text(f.label.toUpperCase(), fx, y + 5.5);
    doc.setFillColor(13, 20, 14);
    doc.roundedRect(fx, y + 7, f.w - 4, 7, 0.5, 0.5, 'F');
    fx += f.w;
  });

  y += 24;

  // ── FOOTER ──
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(muted[0], muted[1], muted[2]);
  doc.text('PETER KAMANDE  ·  NESTURE-X  ·  NAIROBI, KE  ·  12-Week Fat Loss Program  ·  pfp.nesture.co.ke', pageW / 2, pageH - 8, { align: 'center' });
  doc.setDrawColor(col[0], col[1], col[2]);
  doc.setLineWidth(0.4);
  doc.line(margin, pageH - 11, pageW - margin, pageH - 11);

  // ── SAVE ──
  var filename = 'PFP-' + day.day + '-' + day.label.replace(/[^a-zA-Z0-9]/g, '-') + '.pdf';
  doc.save(filename);
}

// ── ALL 3 DAYS IN ONE PDF ────────────────────────────────────────

function generateAllDaysPDF() {
  var doc = new window.jspdf.jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  var pageW  = 210;
  var pageH  = 297;
  var margin = 14;
  var muted  = [107, 122, 109];
  var light  = [232, 237, 233];
  var dark   = [13, 15, 14];

  GYM_SHEET_DAYS.forEach(function(day, idx) {
    if (idx > 0) doc.addPage();

    var col = [day.color[0], day.color[1], day.color[2]];
    var y   = 0;

    // Header
    doc.setFillColor(dark[0], dark[1], dark[2]);
    doc.rect(0, 0, pageW, 38, 'F');
    doc.setFillColor(col[0], col[1], col[2]);
    doc.rect(0, 0, 4, 38, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(20);
    doc.setTextColor(light[0], light[1], light[2]);
    doc.text("PETER'S FIT PLAN", margin + 2, 13);
    doc.setFontSize(11);
    doc.setTextColor(col[0], col[1], col[2]);
    doc.text(day.label.toUpperCase(), margin + 2, 21);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(muted[0], muted[1], muted[2]);
    doc.text(day.day + '  ·  Week ____  ·  Date: _______________  ·  Time: ☐ Early AM  ☐ Afternoon', margin + 2, 29);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(muted[0], muted[1], muted[2]);
    doc.text('NESTURE-X', pageW - margin - 2, 13, { align: 'right' });
    doc.setFont('helvetica', 'normal');
    doc.text('12-Week Fat Loss', pageW - margin - 2, 18, { align: 'right' });

    y = 44;
    var tableWidth = pageW - margin * 2;

    // Warmup
    doc.setFillColor(30, 40, 32);
    doc.roundedRect(margin, y, tableWidth, 10, 2, 2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(col[0], col[1], col[2]);
    doc.text('WARM-UP', margin + 4, y + 4.5);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(light[0], light[1], light[2]);
    doc.text(day.warmup, margin + 24, y + 4.5);
    y += 15;

    var hColW = [72, 44, 14, 14, 14, 14, 18];

    day.sections.forEach(function(section) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(muted[0], muted[1], muted[2]);
      doc.text(section.title.toUpperCase(), margin, y + 4);
      y += 7;

      // Header row
      doc.setFillColor(dark[0], dark[1], dark[2]);
      doc.rect(margin, y, tableWidth, 7, 'F');
      var headers = ['Exercise', 'Equip', 'S1', 'S2', 'S3', 'S4', 'Notes'];
      var hx = margin;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6.5);
      doc.setTextColor(col[0], col[1], col[2]);
      headers.forEach(function(h, i) { doc.text(h, hx + 2, y + 4.8); hx += hColW[i]; });
      y += 7;

      section.exercises.forEach(function(ex, rowIdx) {
        var rowH = 12;
        var bg   = rowIdx % 2 === 0 ? [19, 23, 20] : [22, 27, 23];
        doc.setFillColor(bg[0], bg[1], bg[2]);
        doc.rect(margin, y, tableWidth, rowH, 'F');
        doc.setDrawColor(42, 48, 40);
        doc.setLineWidth(0.2);
        var dx = margin + hColW[0];
        for (var ci = 1; ci < hColW.length; ci++) { doc.line(dx, y, dx, y + rowH); dx += hColW[ci]; }

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.5);
        doc.setTextColor(light[0], light[1], light[2]);
        doc.text(ex.name, margin + 2, y + 5);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(6);
        doc.setTextColor(col[0], col[1], col[2]);
        doc.text(ex.sets + ' sets × ' + ex.reps, margin + 2, y + 9.5);
        doc.setTextColor(muted[0], muted[1], muted[2]);
        doc.text(ex.equip, margin + hColW[0] + 2, y + 5, { maxWidth: hColW[1] - 4 });

        var setStartX = margin + hColW[0] + hColW[1];
        for (var s = 0; s < 4; s++) {
          var bx = setStartX + s * 14 + 1;
          doc.setFillColor(13, 20, 14);
          doc.roundedRect(bx, y + 1.5, 11, 4, 0.5, 0.5, 'F');
          doc.setFontSize(5);
          doc.setTextColor(muted[0], muted[1], muted[2]);
          doc.text('kg', bx + 1, y + 4.2);
          doc.roundedRect(bx, y + 6.5, 11, 4, 0.5, 0.5, 'F');
          doc.text('reps', bx + 1, y + 9.2);
        }
        var noteX = margin + hColW[0] + hColW[1] + 56 + 1;
        doc.setFillColor(13, 20, 14);
        doc.roundedRect(noteX, y + 1.5, 15, 9, 0.5, 0.5, 'F');
        y += rowH;
      });

      doc.setDrawColor(42, 48, 40);
      doc.setLineWidth(0.3);
      doc.line(margin, y, margin + tableWidth, y);
      y += 6;
    });

    // Boxing block
    doc.setFillColor(30, 18, 14);
    doc.roundedRect(margin, y, tableWidth, 26, 3, 3, 'F');
    doc.setDrawColor(248, 113, 113);
    doc.setLineWidth(0.4);
    doc.roundedRect(margin, y, tableWidth, 26, 3, 3, 'S');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(251, 191, 36);
    doc.text('BOXING FINISHER', margin + 4, y + 7);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(light[0], light[1], light[2]);
    var bLines = doc.splitTextToSize(day.boxing, tableWidth - 10);
    doc.text(bLines, margin + 4, y + 13);
    doc.setDrawColor(248, 113, 113);
    doc.rect(margin + tableWidth - 30, y + 5, 5, 5);
    doc.setFontSize(7);
    doc.setTextColor(muted[0], muted[1], muted[2]);
    doc.text('Done', margin + tableWidth - 23, y + 9);
    y += 31;

    // Session check row
    doc.setFillColor(16, 20, 17);
    doc.roundedRect(margin, y, tableWidth, 18, 2, 2, 'F');
    var fields = [
      { label: 'Duration', w: 38 },
      { label: 'Weight (kg)', w: 38 },
      { label: 'Waist (cm)', w: 38 },
      { label: 'Mood (1–10)', w: 38 },
      { label: 'Energy (1–10)', w: 44 },
    ];
    var fx = margin + 4;
    fields.forEach(function(f) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6);
      doc.setTextColor(col[0], col[1], col[2]);
      doc.text(f.label.toUpperCase(), fx, y + 5.5);
      doc.setFillColor(13, 20, 14);
      doc.roundedRect(fx, y + 7, f.w - 4, 7, 0.5, 0.5, 'F');
      fx += f.w;
    });
    y += 24;

    // Notes
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(muted[0], muted[1], muted[2]);
    doc.text('SESSION NOTES', margin, y + 4);
    y += 8;
    doc.setFillColor(16, 20, 17);
    doc.roundedRect(margin, y, tableWidth, 22, 2, 2, 'F');
    doc.setDrawColor(42, 48, 40);
    doc.setLineWidth(0.2);
    for (var l = 0; l < 3; l++) { doc.line(margin + 4, y + 6 + l * 6, margin + tableWidth - 4, y + 6 + l * 6); }

    // Footer
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.setTextColor(muted[0], muted[1], muted[2]);
    doc.text('PETER KAMANDE  ·  NESTURE-X  ·  NAIROBI, KE  ·  12-Week Fat Loss', pageW / 2, pageH - 8, { align: 'center' });
    doc.setDrawColor(col[0], col[1], col[2]);
    doc.setLineWidth(0.4);
    doc.line(margin, pageH - 11, pageW - margin, pageH - 11);
  });

  doc.save('PFP-Full-Week-Gym-Sheet.pdf');
}

// ── INIT ─────────────────────────────────────────────────────────

function initPDFButtons() {
  document.getElementById('btnPdfDay1').addEventListener('click', function() { generateGymPDF(0); });
  document.getElementById('btnPdfDay2').addEventListener('click', function() { generateGymPDF(1); });
  document.getElementById('btnPdfDay3').addEventListener('click', function() { generateGymPDF(2); });
  document.getElementById('btnPdfAll').addEventListener('click',  generateAllDaysPDF);
}

document.addEventListener('DOMContentLoaded', function() {
  initPDFButtons();
});
