/* assets/js/main.js
   Shared behaviors: tips, dashboard stats, theme toggle, reduced motion support
*/
(function () {
  // Respect reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Tips
  const tips = [
    "Start by saving a small portion of every income.",
    "Track your spending for one month to see where money goes.",
    "Build an emergency fund with 3-6 months of expenses.",
    "Avoid quick loans with very high interest rates.",
    "Automate transfers to savings to make it consistent."
  ];

  function randTip() {
    return tips[Math.floor(Math.random() * tips.length)];
  }

  function initTips() {
    const tipBtn = document.getElementById('tipBtn');
    const tipText = document.getElementById('tipText');
    if (tipBtn && tipText) {
      tipBtn.addEventListener('click', () => {
        tipText.textContent = randTip();
        tipText.classList.remove('opacity-0');
        // small animation if allowed
        if (!prefersReducedMotion) {
          tipText.animate([{opacity:0, transform:'translateY(8px)'},{opacity:1, transform:'translateY(0)'}], {duration:300, easing:'ease-out'});
        }
      });
    }
  }

  // Dashboard stats
  function loadStats() {
    const quizScoreEl = document.getElementById('quizScore');
    const lastSavingsEl = document.getElementById('lastSavings');
    const lessonsEl = document.getElementById('lessonsCompleted');

    if (quizScoreEl) {
      const storedQuiz = localStorage.getItem('quizScore');
      quizScoreEl.textContent = storedQuiz !== null ? `${storedQuiz}%` : '—';
    }
    if (lastSavingsEl) {
      const storedSavings = localStorage.getItem('lastSavings');
      lastSavingsEl.textContent = storedSavings !== null ? `KES ${storedSavings}` : '—';
    }
    if (lessonsEl) {
      const lessons = localStorage.getItem('lessonsCompleted') || 0;
      lessonsEl.textContent = lessons;
    }
  }

  // Theme (dark mode) toggle
  const themeToggleBtn = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const themeLabel = document.getElementById('themeLabel');

  function applyTheme(theme) {
    const root = document.documentElement;
    const body = document.body;
    if (theme === 'dark') {
      body.classList.add('dark');
      body.setAttribute('data-theme', 'dark');
      if (themeIcon) themeIcon.textContent = '☀️';
      if (themeLabel) themeLabel.textContent = 'Light';
      if (themeToggleBtn) themeToggleBtn.setAttribute('aria-pressed', 'true');
    } else {
      body.classList.remove('dark');
      body.setAttribute('data-theme', 'light');
      if (themeIcon) themeIcon.textContent = '🌙';
      if (themeLabel) themeLabel.textContent = 'Dark';
      if (themeToggleBtn) themeToggleBtn.setAttribute('aria-pressed', 'false');
    }
  }

  function initThemeToggle() {
    // load saved
    const saved = localStorage.getItem('theme');
    if (saved) {
      applyTheme(saved);
    } else {
      // default: check prefers-color-scheme
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      applyTheme(prefersDark ? 'dark' : 'light');
    }

    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', () => {
        const current = document.body.classList.contains('dark') ? 'dark' : 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        localStorage.setItem('theme', next);
      });
    }
  }

  // Initialize everything on DOMContentLoaded
  document.addEventListener('DOMContentLoaded', () => {
    initTips();
    loadStats();
    initThemeToggle();
  });

})();
