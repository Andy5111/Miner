/* ===== AetherHash — Client Script ===== */

document.addEventListener('DOMContentLoaded', () => {
  // Header scroll effect
  const header = document.getElementById('header');
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');
  navToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
  });

  // Close mobile nav on link click
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('open'));
  });

  // Animated counter for hero stats
  const animateCount = (el, target, duration = 1800) => {
    const start = 0;
    const startTime = performance.now();
    const isInt = Number.isInteger(target);

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = start + (target - start) * eased;
      el.textContent = isInt
        ? Math.floor(current).toLocaleString()
        : current.toFixed(1);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = isInt ? target.toLocaleString() : target;
    };
    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseFloat(el.dataset.count);
          if (!isNaN(target)) animateCount(el, target);
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  document.querySelectorAll('[data-count]').forEach((el) => observer.observe(el));

  // Profitability Calculator
  // Simplified model for demo purposes (not real mining math)
  const hashrateInput = document.getElementById('hashrate');
  const powerInput = document.getElementById('power');
  const btcPriceInput = document.getElementById('btcPrice');
  const daysInput = document.getElementById('days');
  const calcBtn = document.getElementById('calcBtn');

  const estBtc = document.getElementById('estBtc');
  const estUsd = document.getElementById('estUsd');
  const dailyRev = document.getElementById('dailyRev');

  // Rough constants (illustrative only)
  // ~0.0000014 BTC per TH/s per day at current difficulty (placeholder)
  const BTC_PER_TH_PER_DAY = 0.00000135;
  const POWER_WATTS_PER_TH = 30; // modern efficiency assumption

  function calculate() {
    const th = parseFloat(hashrateInput.value) || 0;
    const powerCost = parseFloat(powerInput.value) || 0;
    const btcPrice = parseFloat(btcPriceInput.value) || 0;
    const days = parseFloat(daysInput.value) || 30;

    const btcPerDay = th * BTC_PER_TH_PER_DAY;
    const powerKwhPerDay = (th * POWER_WATTS_PER_TH * 24) / 1000;
    const powerCostPerDay = powerKwhPerDay * powerCost;

    // In cloud mining the power cost is usually baked into the plan,
    // but we still show a net estimate for transparency.
    const revenueBtc = btcPerDay * days;
    const revenueUsd = revenueBtc * btcPrice;
    const netUsd = Math.max(0, revenueUsd - powerCostPerDay * days);
    const dailyNet = netUsd / days;

    estBtc.textContent = revenueBtc.toFixed(8);
    estUsd.textContent = '$' + netUsd.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    dailyRev.textContent = '$' + dailyNet.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }

  calcBtn.addEventListener('click', calculate);
  // Live update on input change
  [hashrateInput, powerInput, btcPriceInput, daysInput].forEach((input) => {
    input.addEventListener('input', calculate);
  });
  calculate(); // initial run

  // FAQ accordion
  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;

... 
