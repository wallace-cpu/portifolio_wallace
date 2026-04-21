const canvas = document.getElementById('bg');
const ctx = canvas.getContext('2d');
let W, H;

function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
resize();
window.addEventListener('resize', resize);

const mouse = { x: -999, y: -999 };
document.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * W; this.y = Math.random() * H;
    this.vx = (Math.random() - .5) * .35; this.vy = (Math.random() - .5) * .35;
    this.r = Math.random() * 1.5 + .5;
    this.alpha = Math.random() * .5 + .1;
    this.color = Math.random() > .5 ? '0,245,212' : '123,47,255';
  }
  update() {
    this.x += this.vx; this.y += this.vy;
    if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
  }
  draw() {
    ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.color},${this.alpha})`; ctx.fill();
  }
}

const particles = [];
for (let i = 0; i < 80; i++) particles.push(new Particle());

function drawGrid() {
  ctx.strokeStyle = 'rgba(26,53,80,0.25)'; ctx.lineWidth = .5;
  const gap = 60;
  for (let x = 0; x < W; x += gap) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y < H; y += gap) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
}

function animate() {
  ctx.clearRect(0, 0, W, H);
  drawGrid();
  particles.forEach(p => { p.update(); p.draw(); });
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < 120) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(0,245,212,${(1 - d / 120) * .14})`;
        ctx.lineWidth = .5; ctx.moveTo(particles[i].x, particles[i].y); ctx.lineTo(particles[j].x, particles[j].y); ctx.stroke();
      }
    }
    const dx = particles[i].x - mouse.x, dy = particles[i].y - mouse.y;
    const d = Math.sqrt(dx * dx + dy * dy);
    if (d < 160) {
      ctx.beginPath();
      ctx.strokeStyle = `rgba(0,245,212,${(1 - d / 160) * .4})`;
      ctx.lineWidth = .5; ctx.moveTo(particles[i].x, particles[i].y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
    }
  }
  requestAnimationFrame(animate);
}
animate();

/* ── TYPEWRITER ── */
const phrases = ['Frontend Developer', 'UI Engineer', 'CSS Artisan', 'Web Creator'];
let pi = 0, ci = 0, deleting = false, txt = '';
const el = document.getElementById('typewriter');
setInterval(() => {
  const p = phrases[pi];
  if (!deleting) {
    txt = p.slice(0, ++ci);
    if (ci === p.length) setTimeout(() => deleting = true, 1600);
  } else {
    txt = p.slice(0, --ci);
    if (ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; }
  }
  el.textContent = txt + '|';
}, 80);

/* ── COUNT UP ── */
document.querySelectorAll('[data-count]').forEach(el => {
  const target = +el.dataset.count;
  const obs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      let c = 0; const step = target / 60;
      const t = setInterval(() => {
        c = Math.min(c + step, target);
        el.textContent = Math.floor(c) + (target === 100 ? '%' : '+');
        if (c >= target) clearInterval(t);
      }, 16);
      obs.disconnect();
    }
  });
  obs.observe(el);
});

/* ── SKILL BARS ── */
document.querySelectorAll('.skill-fill').forEach(el => {
  const w = el.dataset.width;
  const obs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      setTimeout(() => { el.style.width = w; }, 200);
      obs.disconnect();
    }
  });
  obs.observe(el);
});

/* ── FADE UP ON SCROLL ── */
const fadeEls = document.querySelectorAll('.fade-up');
const fadeObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); fadeObs.unobserve(e.target); } });
}, { threshold: 0.12 });
fadeEls.forEach(el => fadeObs.observe(el));