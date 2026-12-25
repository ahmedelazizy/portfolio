(() => {
  'use strict';
  const root = document.getElementById('simulator');
  if (!root) return;
  const baseline = 3.1;
  const maxRate = 12;
  const fmt = new Intl.NumberFormat('en-US');
  const chartRow = (key, label) => `
    <div class="lab-row">
      <div class="lab-pair"><span><i></i>${label} <span data-lab="${key}Rate"></span></span>
        <strong data-lab="${key}Count"></strong>
      </div>
      <svg viewBox="0 0 480 22" width="480" height="22" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="lab-${key}">
          <stop stop-color="${key === 'base' ? '#276ed6' : '#6845de'}"/>
          <stop offset="1" stop-color="${key === 'base' ? '#68daff' : '#c4aeff'}"/>
        </linearGradient></defs>
        <rect width="480" height="22" rx="4" fill="#ffffff0a"/>
        <rect width="0" height="22" rx="4" fill="url(#lab-${key})" data-lab="${key}Bar"/>
        <path d="M120 0v22M240 0v22M360 0v22" stroke="#fff" opacity=".15"/>
      </svg>
    </div>`;
  root.innerHTML = `
    <div class="lab-controls">
      <div class="lab-kicker">Retention simulator</div>
      <h3>What if more customers came back?</h3>
      <p>In the Olist dataset, 3.1% of customers placed another order. Try a higher repeat purchase rate for a hypothetical group of shoppers.</p>
      <div class="lab-pair"><label for="lab-size">Customers</label><output for="lab-size" data-lab="sizeValue"></output></div>
      <input type="range" id="lab-size" min="1000" max="100000" step="1000" value="10000">
      <div class="lab-pair"><label for="lab-rate">Target repeat rate</label><output for="lab-rate" data-lab="rateValue"></output></div>
      <input type="range" id="lab-rate" min="${baseline}" max="${maxRate}" step="0.1" value="7">
    </div>
    <div class="lab-chart">
      <div class="lab-kicker">Hypothetical outcome</div>
      <div class="lab-delta" aria-live="polite" aria-atomic="true">
        <strong data-lab="gain"></strong> <span data-lab="gainText"></span>
      </div>
      ${chartRow('base','Olist baseline')}
      ${chartRow('goal','Your target')}
      <div class="lab-scale" aria-hidden="true"><span>0%</span><span>3%</span><span>6%</span><span>9%</span><span>12%</span></div>
      <div class="lab-foot"><a href="https://github.com/ahmedelazizy/Customer-Churn-Analytics" target="_blank" rel="noopener noreferrer">View Olist analysis ↗</a>
        <button type="button" data-lab="reset">Reset</button></div>
    </div>`;
  const el = key => root.querySelector('[data-lab="' + key + '"]');
  const size = root.querySelector('#lab-size');
  const rate = root.querySelector('#lab-rate');
  function render() {
    const n = +size.value;
    const target = +rate.value;
    const numberAt = value => Math.round(n * value / 100);
    const gain = numberAt(target) - numberAt(baseline);
    const percent = value => value.toFixed(1) + '%';
    for (const [key, value] of [['base', baseline], ['goal', target]]) {
      el(key+'Rate').textContent = percent(value);
      el(key+'Count').textContent = fmt.format(numberAt(value));
      el(key+'Bar').setAttribute('width', String(480 * value / maxRate));
    }
    el('gain').textContent = '+' + fmt.format(gain);
    el('gainText').textContent = 'additional repeat ' + (gain === 1 ? 'customer' : 'customers');
    el('sizeValue').textContent = fmt.format(n);
    el('rateValue').textContent = percent(target);
    size.setAttribute('aria-valuetext', fmt.format(n) + ' customers');
    rate.setAttribute('aria-valuetext', percent(target));
    for (const field of [size, rate]) {
      field.style.setProperty('--progress', 100 * (field.value - field.min) / (field.max - field.min) + '%');
    }
  }
  root.addEventListener('input', render);
  el('reset').addEventListener('click', () => {
    size.value = size.defaultValue;
    rate.value = rate.defaultValue;
    render();
  });
  render();
})();
