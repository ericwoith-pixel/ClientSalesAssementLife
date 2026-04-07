const form = document.getElementById('lifeAssessmentForm');
const resultBox = document.getElementById('resultBox');
const resetBtn = document.getElementById('resetBtn');

function getRecommendation(data) {
  const { goal, timeline, budget, cashInterest, health } = data;

  let recommendation = 'Explore a personalized mix of term and permanent coverage';
  let badge = 'Preliminary Direction';
  let why = [];
  let nextSteps = [];

  const wantsLowCost = budget === 'lowest';
  const wantsCash = cashInterest === 'high' || goal === 'cashvalue';
  const permanentNeed = timeline === 'lifetime' || goal === 'legacy' || goal === 'business';

  if ((goal === 'protection' || goal === 'mortgage') && wantsLowCost && cashInterest === 'none' && (timeline === '10-20' || timeline === '20plus')) {
    recommendation = 'Term Life Insurance is likely the best fit';
    badge = 'Term Life';
    why = [
      'Primary objective is protection or debt coverage.',
      'You prefer the lowest cost for maximum death benefit.',
      'Your need appears to be time-bound rather than permanent.'
    ];
    nextSteps = [
      'Evaluate 10, 20, or 30-year level term options.',
      'Confirm coverage amount based on income, debt, and dependents.',
      'Consider conversion options if long-term needs may change.'
    ];
  } else if (wantsCash && permanentNeed) {
    recommendation = 'Whole Life or Indexed Universal Life (IUL) may be a strong fit';
    badge = 'Permanent Coverage';
    why = [
      'You indicated a long-term or lifetime need.',
      'Cash value growth is important to you.',
      'You may benefit from guarantees (Whole Life) or growth potential (IUL).'
    ];
    nextSteps = [
      'Compare Whole Life guarantees vs IUL flexibility and upside potential.',
      'Review long-term funding strategy and premium commitment.',
      'Align design with protection vs accumulation priorities.'
    ];
  } else if (goal === 'cashvalue' || (cashInterest === 'high' && budget !== 'lowest')) {
    recommendation = 'Indexed Universal Life (IUL) or Universal Life (UL) may be the best fit';
    badge = 'Cash Value Focus';
    why = [
      'You are prioritizing accumulation alongside protection.',
      'You are open to higher premiums for flexibility and growth.',
      'IUL and UL structures allow for customizable funding and performance potential.'
    ];
    nextSteps = [
      'Review indexed vs fixed crediting strategies.',
      'Stress test policy performance under different assumptions.',
      'Ensure funding levels are sufficient for long-term sustainability.'
    ];
  } else if (health === 'moderate' || health === 'complex') {
    recommendation = 'Carrier selection and product type (Term, UL, or Whole Life) will depend heavily on underwriting';
    badge = 'Underwriting Strategy';
    why = [
      'Your health profile may significantly impact pricing and eligibility.',
      'Different carriers specialize in different risk profiles.',
      'Product choice may be secondary to approval and rating class.'
    ];
    nextSteps = [
      'Consider informal underwriting before applying.',
      'Work with an advisor to identify favorable carriers.',
      'Compare term and permanent options based on actual offers.'
    ];
  } else {
    recommendation = 'A combination of Term Life and Permanent Coverage (IUL or Whole Life) may be optimal';
    badge = 'Blended Strategy';
    why = [
      'You have both short-term and long-term objectives.',
      'Balancing affordability with long-term planning appears important.',
      'A layered approach can provide flexibility and efficiency.'
    ];
    nextSteps = [
      'Use term for maximum immediate coverage.',
      'Layer in IUL or Whole Life for long-term goals.',
      'Adjust allocation based on budget and priorities.'
    ];
  }

  return { recommendation, badge, why, nextSteps };
}

if (form && resultBox && resetBtn) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    const result = getRecommendation(data);
    const userName = data.name ? data.name.trim() : '';

    resultBox.innerHTML = `
      <div class="result-badge">${result.badge}</div>
      <h3>${userName ? userName + ', you are most aligned with:' : 'You are most aligned with:'}</h3>
      <p><strong>${result.recommendation}</strong></p>
      <p>This reflects the product type(s) that best match your inputs.</p>
      <p>Based on your answers, this is the type of coverage most aligned with your goals and priorities.</p>
      <ul>
        ${result.why.map(item => `<li>${item}</li>`).join('')}
      </ul>
      <p><strong>Suggested next steps:</strong></p>
      <ul>
        ${result.nextSteps.map(item => `<li>${item}</li>`).join('')}
      </ul>
    `;
    resultBox.classList.add('active');
    resultBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  resetBtn.addEventListener('click', function () {
    resultBox.classList.remove('active');
    resultBox.innerHTML = '';
  });
}
