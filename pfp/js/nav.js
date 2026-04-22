// ============================================
// PETER'S FIT PLAN — Navigation Module
// js/nav.js
// ============================================

export function initNav() {
  const tabs = document.querySelectorAll('.tab');
  const sections = document.querySelectorAll('.section');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      // Deactivate all
      tabs.forEach(t => t.classList.remove('active'));
      sections.forEach(s => s.classList.remove('active'));

      // Activate selected
      tab.classList.add('active');
      document.getElementById(target)?.classList.add('active');
    });
  });
}
