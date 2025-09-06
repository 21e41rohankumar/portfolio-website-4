document.addEventListener('DOMContentLoaded', () => {
  // helpers
  const $ = sel => document.querySelector(sel);
  const $$ = sel => Array.from(document.querySelectorAll(sel));

  // Year in footer
  const year = new Date().getFullYear();
  const yEl = document.getElementById('year');
  if (yEl) yEl.textContent = year;

  // Resume button
  $('#downloadResume')?.addEventListener('click', () => {
    // update path if you named resume differently
    window.open('assets/resume.pdf', '_blank');
  });

  // Theme toggle
  const themeBtn = $('#themeToggle');
  themeBtn?.addEventListener('click', () => {
    const body = document.body;
    const cur = body.getAttribute('data-theme') || 'aurora';
    const next = cur === 'aurora' ? 'midnight' : 'aurora';
    body.setAttribute('data-theme', next);
    themeBtn.setAttribute('aria-pressed', String(next === 'midnight'));
  });

  // Mobile hamburger
  const ham = $('#hamburger'), nav = $('.main-nav');
  ham?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    ham.setAttribute('aria-expanded', String(open));
    ham.classList.toggle('active');
    nav.style.display = open ? 'flex' : '';
  });

  /* TYPING EFFECT */
  const roles = [
    'AI / ML Engineer',
    'Software Developer',
    'Computer Vision Enthusiast',
    'Data Science Practitioner',
    'Backend & Web Developer'
  ];
  const typingEl = document.getElementById('typing');
  let ri = 0, ci = 0, erasing = false;
  function typer() {
    const w = roles[ri];
    if (!erasing) {
      typingEl.textContent = w.slice(0, ++ci);
      if (ci === w.length) { erasing = true; setTimeout(typer, 1300); return; }
    } else {
      typingEl.textContent = w.slice(0, --ci);
      if (ci === 0) { erasing = false; ri = (ri + 1) % roles.length; }
    }
    setTimeout(typer, erasing ? 36 : 84);
  }
  typer();

  /* Reveal on scroll */
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.15 });
  reveals.forEach(r => io.observe(r));

  /* Circular progress animation (skills) */
  const radials = $$('.radial');
  radials.forEach(r => {
    const val = parseInt(r.dataset.val || '0', 10);
    const circle = r.querySelector('.circular');
    const pct = (100 - val) * 0.01;
    // create stroke based on val
    const stroke = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    stroke.setAttribute('d', 'M18 2.0845a15.9155 15.9155 0 1 0 0 31.831 15.9155 15.9155 0 1 0 0-31.831');
    stroke.setAttribute('fill', 'none');
    stroke.setAttribute('stroke-width', '2.8');
    stroke.setAttribute('stroke-linecap', 'round');
    stroke.setAttribute('class', 'stroke');
    // length = circumference ~ 2πr (r ~ 15.9155). Using stroke-dasharray 100.
    stroke.style.strokeDasharray = '100';
    stroke.style.strokeDashoffset = String(100 - val);
    stroke.style.transition = 'stroke-dashoffset 1.2s cubic-bezier(.2,.9,.3,1)';
    // color
    stroke.style.stroke = `url(#grad-${val})`;
    circle.appendChild(stroke);
    // label animate
    setTimeout(()=> {
      const span = r.querySelector('.radial-label span');
      if (span) span.textContent = `${val}%`;
    }, 600);
  });

  /* Simple proj filter & search */
  const filters = $$('.filter');
  const grid = $('#projectsGrid');
  filters.forEach(f => f.addEventListener('click', () => {
    filters.forEach(x => x.classList.remove('active'));
    f.classList.add('active');
    const key = f.dataset.filter;
    Array.from(grid.children).forEach(card => {
      if (key === 'all') { card.style.display = ''; return; }
      const tags = (card.dataset.tags || '').split(',');
      card.style.display = tags.includes(key) ? '' : 'none';
    });
  }));
  $('#projSearch')?.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase();
    Array.from(grid.children).forEach(card => {
      const text = card.textContent.toLowerCase();
      card.style.display = text.includes(q) ? '' : 'none';
    });
  });

  /* Simple tilt effect on project cards */
  const tilts = $$('.tilt');
  tilts.forEach(card => {
    card.addEventListener('mousemove', (ev) => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width/2;
      const cy = rect.top + rect.height/2;
      const dx = (ev.clientX - cx) / rect.width;
      const dy = (ev.clientY - cy) / rect.height;
      const rx = dy * 8;
      const ry = dx * -12;
      card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(8px)`;
      card.style.transition = 'transform 0.06s';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform .4s cubic-bezier(.2,.9,.3,1)';
    });
  });

  /* Certificates carousel */
  // ===== Certificates Carousel =====
const track = document.getElementById('certTrack');
const prev = document.getElementById('certPrev');
const next = document.getElementById('certNext');

let certPos = 0;

// card width (including margin/gap)
function cardWidth() {
  const el = document.querySelector('.cert-card');
  return el ? el.getBoundingClientRect().width + 20 : 340;
}

// max scroll value
function maxScroll() {
  return Math.max(0, track.scrollWidth - track.clientWidth);
}

// update slider position
function updateCertSlider() {
  track.style.transform = `translateX(-${certPos}px)`;
}

// Prev button (loop)
prev?.addEventListener('click', () => {
  if (certPos <= 0) {
    certPos = maxScroll(); // jump to last
  } else {
    certPos = Math.max(0, certPos - cardWidth());
  }
  updateCertSlider();
});

// Next button (loop)
next?.addEventListener('click', () => {
  if (certPos >= maxScroll()) {
    certPos = 0; // jump back to first
  } else {
    certPos = Math.min(maxScroll(), certPos + cardWidth());
  }
  updateCertSlider();
});

// ===== Auto-slide every 4s =====
let autoSlide = setInterval(() => {
  if (certPos >= maxScroll()) {
    certPos = 0;
  } else {
    certPos = Math.min(maxScroll(), certPos + cardWidth());
  }
  updateCertSlider();
}, 4000);

// Pause auto-slide on hover
track?.addEventListener('mouseenter', () => clearInterval(autoSlide));
track?.addEventListener('mouseleave', () => {
  autoSlide = setInterval(() => {
    if (certPos >= maxScroll()) {
      certPos = 0;
    } else {
      certPos = Math.min(maxScroll(), certPos + cardWidth());
    }
    updateCertSlider();
  }, 4000);
});


  /* Contact form (demo) */
  const form = document.getElementById('contactForm');
  const formMsg = document.getElementById('formMsg');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const n = document.getElementById('name').value.trim();
    const em = document.getElementById('email').value.trim();
    const m = document.getElementById('message').value.trim();
    if (!n || !em || !m) {
      formMsg.textContent = '⚠️ Please fill all fields';
      formMsg.style.color = '#ffb3b3';
      return;
    }
    formMsg.textContent = '✅ Message sent (demo). Set up EmailJS or backend to accept real messages.';
    formMsg.style.color = '#bfffcf';
    form.reset();
  });

  /* Canvas background (aurora) */
  const canvas = document.getElementById('bgCanvas');
  const ctx = canvas.getContext('2d');
  let W = canvas.width = innerWidth;
  let H = canvas.height = innerHeight;
  window.addEventListener('resize', () => { W = canvas.width = innerWidth; H = canvas.height = innerHeight; });

  const waves = [];
  for (let i=0;i<3;i++){
    waves.push({
      amp: 30 + Math.random()*80,
      len: 0.0025 + Math.random()*0.003,
      speed: 0.2 + Math.random()*0.6,
      phase: Math.random()*Math.PI*2,
      hue: 180 + Math.random()*140,
      y: H * (0.2 + i*0.25),
      alpha: 0.04 + Math.random()*0.06
    });
  }
  function draw(ts){
    ctx.clearRect(0,0,W,H);
    waves.forEach(w=>{
      ctx.beginPath();
      for (let x=0;x<=W;x+=8){
        const y = Math.sin((x * w.len) + (ts * 0.001 * w.speed) + w.phase) * w.amp + w.y;
        if (x===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
      }
      ctx.lineTo(W,H); ctx.lineTo(0,H); ctx.closePath();
      const g = ctx.createLinearGradient(0,0,W,H);
      g.addColorStop(0, `hsla(${w.hue},90%,60%,${w.alpha})`);
      g.addColorStop(1, `hsla(${(w.hue+60)%360},90%,60%,0)`);
      ctx.fillStyle = g; ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);

  /* portrait micro-parallax */
  const portrait = document.querySelector('.portrait');
  document.addEventListener('mousemove', (ev) => {
    const cx = innerWidth/2, cy = innerHeight/2;
    const dx = (ev.clientX - cx)/cx, dy = (ev.clientY - cy)/cy;
    if (portrait) portrait.style.transform = `translate3d(${dx*6}px, ${dy*6}px, 0) rotate(${dx*2}deg)`;
  });
  document.addEventListener('mouseleave', () => { if (portrait) portrait.style.transform = ''; });
});
