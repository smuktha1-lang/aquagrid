// Navigation
const pages = document.querySelectorAll('.page');
const navItems = document.querySelectorAll('.nav-item');

function navigate(pageId) {
  pages.forEach(p => p.classList.remove('active'));
  navItems.forEach(n => n.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
  document.querySelector(`[data-page="${pageId}"]`).classList.add('active');
  window.scrollTo(0, 0);
  document.getElementById('navLinks').classList.remove('open');
}

navItems.forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    navigate(item.dataset.page);
  });
});

document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

// Map layer toggles
const layers = { heat: true, water: true, noise: true };

function toggleLayer(type) {
  layers[type] = !layers[type];
  const chip = document.getElementById(`toggle-${type}`);
  chip.classList.toggle('active', layers[type]);
  document.querySelectorAll(`.map-dot[data-type="${type}"]`).forEach(dot => {
    dot.style.opacity = layers[type] ? '1' : '0';
    dot.style.transition = 'opacity 0.3s';
  });
}

// My Area data
const areaData = {
  'new york, us': { water: 78, noise: 65, heat: 82, risk: 'high' },
  'london, uk':   { water: 55, noise: 72, heat: 48, risk: 'moderate' },
  'tokyo, jp':    { water: 42, noise: 38, heat: 45, risk: 'safe' },
  'sydney, au':   { water: 30, noise: 28, heat: 35, risk: 'safe' },
  'virginia, us': { water: 95, noise: 88, heat: 91, risk: 'critical' },
  'frankfurt, de':{ water: 74, noise: 69, heat: 85, risk: 'high' },
  'singapore':    { water: 48, noise: 44, heat: 52, risk: 'moderate' },
};

const riskLabels = { safe: 'Safe', moderate: 'Moderate', high: 'High Risk', critical: 'Critical' };
const riskColors = { safe: '#22c55e', moderate: '#eab308', high: '#f97316', critical: '#a855f7' };

function setLocation(loc) {
  document.getElementById('locationInput').value = loc;
  checkArea();
}

function checkArea() {
  const input = document.getElementById('locationInput').value.trim().toLowerCase();
  if (!input) return;

  // Find matching key
  const key = Object.keys(areaData).find(k => k.includes(input) || input.includes(k.split(',')[0]));
  const data = key ? areaData[key] : {
    water: Math.floor(Math.random() * 80) + 10,
    noise: Math.floor(Math.random() * 80) + 10,
    heat:  Math.floor(Math.random() * 80) + 10,
    risk: ['safe','moderate','high','critical'][Math.floor(Math.random()*4)]
  };

  const displayName = key
    ? key.split(',').map(s => s.trim().replace(/\b\w/g, c => c.toUpperCase())).join(', ')
    : document.getElementById('locationInput').value.trim();

  document.getElementById('areaName').innerHTML = `<i class="fa-solid fa-map-pin"></i> ${displayName}`;

  const riskEl = document.getElementById('overallRisk');
  riskEl.textContent = riskLabels[data.risk];
  riskEl.className = `overall-risk badge ${data.risk}`;

  animateBar('waterBar', data.water);
  animateBar('noiseBar', data.noise);
  animateBar('heatBar', data.heat);

  document.getElementById('waterVal').textContent = `${data.water}%`;
  document.getElementById('noiseVal').textContent = `${data.noise}%`;
  document.getElementById('heatVal').textContent  = `${data.heat}%`;

  document.getElementById('areaResults').classList.remove('hidden');
}

function animateBar(id, pct) {
  const el = document.getElementById(id);
  el.style.width = '0%';
  setTimeout(() => { el.style.width = pct + '%'; }, 50);
}

document.getElementById('locationInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') checkArea();
});

// Alert form
async function subscribeAlert(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  const errEl = document.getElementById('alertError');
  errEl.classList.add('hidden');
  btn.disabled = true;
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Subscribing...';

  const email = document.getElementById('alertEmail').value;
  const phone = document.getElementById('alertPhone').value;
  const carrier = document.getElementById('alertCarrier').value;
  const location = document.getElementById('alertLocation').value;

  try {
    const res = await fetch('http://localhost:3001/api/alerts/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, phone, carrier, location })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Server error');
    document.getElementById('alertForm').classList.add('hidden');
    document.getElementById('alertSuccess').classList.remove('hidden');
  } catch (err) {
    errEl.textContent = err.message === 'Failed to fetch'
      ? '⚠️ Cannot reach server. Make sure the backend is running on port 5000.'
      : '⚠️ ' + err.message;
    errEl.classList.remove('hidden');
    btn.disabled = false;
    btn.innerHTML = '<i class="fa-solid fa-bell"></i> Subscribe Now';
  }
}



// Report form
function submitReport(e) {
  e.preventDefault();
  document.getElementById('reportSuccess').classList.remove('hidden');
  e.target.reset();
  setTimeout(() => document.getElementById('reportSuccess').classList.add('hidden'), 4000);
}

// Animate metric bars on dashboard load
window.addEventListener('load', () => {
  setTimeout(() => {
    document.querySelectorAll('.bar-fill').forEach(bar => {
      const w = bar.style.width;
      bar.style.width = '0%';
      setTimeout(() => { bar.style.width = w; }, 100);
    });
  }, 300);
});
