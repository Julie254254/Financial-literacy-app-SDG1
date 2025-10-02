/* assets/js/budget.js
   Budget calculations and Chart.js visualization with localStorage
*/
(function () {
  let budgetChart = null;

  function createOrUpdateChart(ctx, expensesTotal, savings) {
    const data = {
      labels: ['Expenses', 'Savings'],
      datasets: [{
        data: [Math.max(expensesTotal, 0), Math.max(savings, 0)],
        backgroundColor: ['#ef4444', '#3b82f6'],
        hoverOffset: 6
      }]
    };

    if (budgetChart) {
      budgetChart.data = data;
      budgetChart.update();
      return;
    }

    budgetChart = new Chart(ctx, {
      type: 'doughnut',
      data,
      options: {
        responsive: true,
        animation: {
          duration: 600,
          easing: 'easeOutQuart'
        },
        plugins: {
          legend: { position: 'bottom' }
        }
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const incomeInput = document.getElementById('income');
    const expensesInput = document.getElementById('expenses');
    const calculateBtn = document.getElementById('calculateBtn');
    const clearBtn = document.getElementById('clearBtn');
    const warning = document.getElementById('warning');
    const savingsDisplay = document.getElementById('savingsDisplay');
    const totalExpenses = document.getElementById('totalExpenses');
    const canvas = document.getElementById('budgetChart');
    const ctx = canvas ? canvas.getContext('2d') : null;

    function showWarning(msg) {
      if (warning) {
        warning.textContent = msg;
        warning.classList.remove('hidden');
      }
    }
    function hideWarning() {
      if (warning) {
        warning.classList.add('hidden');
        warning.textContent = '';
      }
    }

    calculateBtn.addEventListener('click', () => {
      const income = parseFloat(incomeInput.value) || 0;
      const expensesText = expensesInput.value.trim();
      const expensesArr = expensesText ? expensesText.split(',').map(s => parseFloat(s.trim()) || 0) : [];
      const expensesTotalVal = expensesArr.reduce((a, b) => a + b, 0);
      const savings = Math.round((income - expensesTotalVal) * 100) / 100;

      savingsDisplay.textContent = savings;
      totalExpenses.textContent = expensesTotalVal;

      if (savings < 0) {
        showWarning('Warning: You are overspending — your savings are negative.');
      } else {
        hideWarning();
      }

      if (ctx) createOrUpdateChart(ctx, expensesTotalVal, savings);

      // Save to localStorage
      localStorage.setItem('lastSavings', savings);
      localStorage.setItem('lastBudget', JSON.stringify({
        income, expensesArr, savings, expensesTotal: expensesTotalVal, ts: Date.now()
      }));
    });

    clearBtn.addEventListener('click', () => {
      incomeInput.value = '';
      expensesInput.value = '';
      savingsDisplay.textContent = '—';
      totalExpenses.textContent = '—';
      hideWarning();
      if (budgetChart) {
        budgetChart.destroy();
        budgetChart = null;
      }
    });

    // Load previous budget if exists
    const prev = localStorage.getItem('lastBudget');
    if (prev && ctx) {
      try {
        const obj = JSON.parse(prev);
        document.getElementById('savingsDisplay').textContent = obj.savings;
        document.getElementById('totalExpenses').textContent = obj.expensesTotal;
        createOrUpdateChart(ctx, obj.expensesTotal, obj.savings);
      } catch (e) {
        // ignore parse errors
      }
    }
  });
})();
