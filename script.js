const wishes = [
  'May your coffee be strong, your sunsets be golden, and your socks always match. (A rare miracle.)',
  'May every day bring you good music, kind people, and absolutely zero suspicious bears.',
  'Wishing you a year full of art, laughter, delicious food, and main-character weather.',
  'May your creativity stay loud and your alarm clock learn some manners.',
  'A thousand purple stars for you. The bear council has voted unanimously.'
];
const analyses = [
  ['A certified 4D human.', 'Can be found operating on jazz, imagination, and mysterious side quests.'],
  ['73% vintage soul, 27% happy chaos.', 'Warning: may spontaneously turn a normal moment into a whole cinematic universe.'],
  ['Rare species: TaeTaeus Maximus.', 'Habitat: art galleries, good music, sunsets, and wherever the snacks are.'],
  ['The vibes are scientifically unmeasurable.', 'Our calculator melted. The bear has requested a day off.']
];
const wishOutput = document.getElementById('wishOutput');
document.getElementById('randomWish').addEventListener('click', () => {
  wishOutput.textContent = wishes[Math.floor(Math.random() * wishes.length)];
});
document.getElementById('analyzeBtn').addEventListener('click', () => {
  const result = analyses[Math.floor(Math.random() * analyses.length)];
  document.getElementById('analysisResult').innerHTML = `<span class="result-label">OFFICIAL-ISH RESULT</span><div class="loading-face">👽✨</div><h3>${result[0]}</h3><p>${result[1]}</p>`;
});
const toast = document.getElementById('toast');
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2600);
}
document.getElementById('blowBtn').addEventListener('click', () => {
  const candle = document.getElementById('candle');
  const message = document.getElementById('cakeMessage');
  if (!candle.classList.contains('out')) {
    candle.classList.add('out');
    message.textContent = 'WISH SENT! 💜 The bear council is now throwing confetti in your honour.';
    showToast('✨ WISH SUCCESSFULLY LAUNCHED INTO THE UNIVERSE ✨');
    for (let i = 0; i < 24; i++) {
      const bit = document.createElement('span');
      bit.textContent = ['✦','♡','🐻','💜'][i % 4];
      bit.style.cssText = `position:fixed;z-index:50;left:${Math.random()*100}vw;top:-20px;color:${['#c39be8','#f1a5b6','#efc96e','#9ed7c0'][i%4]};font-size:${14+Math.random()*20}px;pointer-events:none;transition:transform 2.2s ease,opacity 2.2s ease`;
      document.body.appendChild(bit);
      requestAnimationFrame(() => { bit.style.transform = `translateY(${window.innerHeight+80}px) rotate(${Math.random()*600}deg)`; bit.style.opacity = '0'; });
      setTimeout(() => bit.remove(), 2300);
    }
  } else {
    candle.classList.remove('out');
    message.textContent = 'The candle has respawned. Birthday magic has no budget limit.';
    showToast('THE FLAME IS BACK. THE CAKE IS POWERFUL.');
  }
});

/* ===== UPGRADE ===== */
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, cols = ['#c8a2ff','#ffb3dd','#ffd166','#9ed7c0'];
function spark(x, y, t, big) {
  const s = document.createElement('span');
  s.textContent = t || ['✦','♡','✷'][Math.random() * 3 | 0];
  s.style.cssText = `position:fixed;left:${x}px;top:${y}px;z-index:60;pointer-events:none;color:${cols[Math.random() * 4 | 0]};font-size:${big ? 22 + Math.random() * 18 : 10 + Math.random() * 10}px;transform:translate(-50%,-50%);transition:transform .9s ease-out,opacity .9s`;
  document.body.appendChild(s);
  requestAnimationFrame(() => { s.style.transform = `translate(calc(-50% + ${(Math.random() - .5) * (big ? 260 : 50)}px),calc(-50% + ${big ? (Math.random() - .8) * 260 : 30}px)) rotate(${Math.random() * 360}deg)`; s.style.opacity = 0; });
  setTimeout(() => s.remove(), 950);
}
const burst = (x, y) => { for (let i = 0; i < 14; i++) spark(x, y, ['💜','✦','♡','🐻'][i % 4], 1); };
const bear = document.getElementById('bear'), pupils = document.querySelectorAll('.eye i');
let last = 0;
addEventListener('pointermove', e => {
  if (calm) return;
  if (e.pointerType === 'mouse' && Date.now() - last > 45) { last = Date.now(); spark(e.clientX, e.clientY); }
  const r = bear.getBoundingClientRect(), a = Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2));
  pupils.forEach(p => p.style.transform = `translate(${Math.cos(a) * 7}px,${Math.sin(a) * 7}px)`);
}, { passive: true });
bear.addEventListener('click', e => {
  bear.classList.remove('hop'); void bear.offsetWidth; bear.classList.add('hop');
  const r = bear.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2);
  showToast(['BEAR HUG DELIVERED 🐻💜','THE BEAR SAYS: SAENGIL CHUKAHAE!','BEAR APPROVES THIS BIRTHDAY'][Math.random() * 3 | 0]);
});
document.querySelectorAll('.fact-card').forEach(c => c.addEventListener('click', e => burst(e.clientX, e.clientY)));
const tk = document.querySelector('.ticker div'); if (tk) tk.textContent = tk.textContent.repeat(4);
const cd = document.getElementById('countdown');
function tick() {
  const n = new Date();
  if (n.getMonth() === 11 && n.getDate() === 30) { cd.innerHTML = '<div class="cd today">🎉 IT’S V-DAY! HAPPY BIRTHDAY! 🎉</div>'; return; }
  let t = new Date(n.getFullYear(), 11, 30); if (n > t) t = new Date(n.getFullYear() + 1, 11, 30);
  const s = Math.floor((t - n) / 1e3);
  cd.innerHTML = [[Math.floor(s / 86400), 'DAYS'], [Math.floor(s / 3600) % 24, 'HRS'], [Math.floor(s / 60) % 60, 'MIN'], [s % 60, 'SEC']].map(([v, l]) => `<div class="cd"><b>${String(v).padStart(2, '0')}</b><span>${l}</span></div>`).join('');
}
tick(); setInterval(tick, 1000);
const bar = document.getElementById('progress');
addEventListener('scroll', () => { bar.style.width = scrollY / (document.documentElement.scrollHeight - innerHeight) * 100 + '%'; }, { passive: true });

/* photo lightbox */
const lb = document.getElementById('lightbox'), lbImg = lb.querySelector('img');
const closeLb = () => { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); };
document.querySelectorAll('.photo-slot').forEach(s => s.addEventListener('click', () => {
  const img = s.querySelector('img'); if (!img) return;
  lbImg.src = img.src; lbImg.alt = img.alt; lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false');
}));
lb.addEventListener('click', e => { if (e.target !== lbImg) closeLb(); });
document.addEventListener('keydown', e => e.key === 'Escape' && closeLb());
