/* assets/js/quiz.js
   Quiz logic with accessibility and localStorage
*/

(function () {
  const correctAnswers = {
    q1: 'b',
    q2: 'b',
    q3: 'a',
    q4: 'a',
    q5: 'a'
  };

  function calculateQuizScore(formData) {
    let totalCorrect = 0;
    const keys = Object.keys(correctAnswers);
    keys.forEach(key => {
      const answer = formData.get(key);
      if (answer && answer === correctAnswers[key]) totalCorrect += 1;
    });
    const score = Math.round((totalCorrect / keys.length) * 100);
    return { score, totalCorrect, questions: keys.length };
  }

  function renderResult(container, result) {
    container.classList.remove('hidden');
    container.innerHTML = `
      <div class="transform transition-all motion-safe:duration-300">
        <h3 class="text-lg font-semibold">You scored ${result.score}%</h3>
        <p class="mt-2 text-gray-600 dark:text-gray-300">Correct answers: ${result.totalCorrect} of ${result.questions}</p>
        <div class="mt-4">
          <h4 class="font-semibold">Correct answers</h4>
          <ol class="list-decimal list-inside text-gray-600 dark:text-gray-300 mt-2">
            <li>Q1: Money set aside for unexpected expenses (b)</li>
            <li>Q2: Track income and expenses (b)</li>
            <li>Q3: It reduces your available income due to interest payments (a)</li>
            <li>Q4: Check the interest rate and repayment terms (a)</li>
            <li>Q5: 10% (a)</li>
          </ol>
        </div>
      </div>
    `;
    container.setAttribute('tabindex', '-1');
    container.focus({preventScroll:false});
  }

  document.addEventListener('DOMContentLoaded', () => {
    const submitBtn = document.getElementById('submitQuiz');
    const resetBtn = document.getElementById('resetQuiz');
    const quizForm = document.getElementById('quizForm');
    const quizResult = document.getElementById('quizResult');

    if (!submitBtn || !quizForm) return;

    submitBtn.addEventListener('click', () => {
      const formData = new FormData(quizForm);
      const result = calculateQuizScore(formData);
      renderResult(quizResult, result);

      // Save to localStorage
      localStorage.setItem('quizScore', result.score);

      // Increment lessons completed
      const lessonsCount = parseInt(localStorage.getItem('lessonsCompleted') || '0', 10);
      localStorage.setItem('lessonsCompleted', lessonsCount + 1);

      // Announce for screen readers
      quizResult.setAttribute('aria-live', 'polite');
    });

    resetBtn.addEventListener('click', () => {
      quizForm.reset();
      quizResult.classList.add('hidden');
      quizResult.innerHTML = '';
    });
  });
})();
