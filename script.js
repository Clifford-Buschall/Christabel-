const $ = s => document.querySelector(s);
const NAME = 'Christabel';

/* ---------- navigation ---------- */
function go(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s.id === id));
  if (id === 'balloons') initBalloons();
  if (id === 'cake') { $('.candles').classList.remove('out'); $('#blowBtn').disabled = false; }
  if (id === 'final') burst();
}
document.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go)));

/* ---------- modal ---------- */
let modalCb = null;
function showModal(emoji, title, text, cb) {
  $('#mEmoji').textContent = emoji; $('#mTitle').textContent = title; $('#mText').textContent = text;
  modalCb = cb || null; $('#modal').classList.remove('hidden');
}
$('#mClose').addEventListener('click', () => {
  $('#modal').classList.add('hidden');
  if (modalCb) { modalCb(); modalCb = null; }
});

/* ---------- "No" button runs away ---------- */
const noBtn = $('#noBtn');
['mouseenter', 'touchstart', 'click'].forEach(ev => noBtn.addEventListener(ev, e => {
  e.preventDefault();
  noBtn.style.transform = `translate(${(Math.random() - .5) * 120}px, ${(Math.random() - .5) * 80}px)`;
  noBtn.textContent = '😜 Nope!';
}));

/* ---------- balloons ---------- */
const balloonMsgs = [
  ['💖', 'You light up every room', 'Your smile makes people forget their bad days.'],
  ['🌟', 'You are one of a kind', 'There is simply no one else like you, Christabel.'],
  ['🎶', 'Your laugh is my favourite sound', 'It can turn any ordinary moment into a good one.'],
  ['🌷', 'You deserve the best', 'This year, may everything you wish for find its way to you.'],
  ['💌', 'Someone is very glad you exist', 'More than you know. Keep going, the best is coming.']
];
const colors = ['#ff6fae', '#f2b134', '#7ccfd0', '#b48be0', '#ff8a7a'];
function initBalloons() {
  const sky = $('#sky'); sky.innerHTML = ''; let popped = 0;
  $('#balloonsNext').classList.add('hidden');
  balloonMsgs.forEach((m, i) => {
    const b = document.createElement('button');
    b.className = 'balloon'; b.textContent = 'Pop Me!';
    b.style.background = colors[i];
    b.style.left = (6 + i * 18) + '%'; b.style.top = (20 + (i % 2) * 90) + 'px';
    b.style.animationDelay = (i * .5) + 's';
    b.addEventListener('click', () => {
      b.classList.add('pop'); popped++;
      showModal(m[0], m[1], m[2], () => { if (popped === balloonMsgs.length) $('#balloonsNext').classList.remove('hidden'); });
    });
    sky.appendChild(b);
  });
}

/* ---------- wheel ---------- */
const prizes = [
  ['🍀', 'Good Luck!', 'Luck will follow you everywhere this year.'],
  ['🏆', 'Success!', 'Every goal you chase will be within reach.'],
  ['🌠', 'Sweet Wish!', 'The wish you make tonight is going to come true.'],
  ['🎁', 'A Gift!', 'A little surprise is waiting for you. Check with me soon.'],
  ['💞', 'Love!', 'You will be surrounded by people who adore you.'],
  ['😊', 'Happiness!', 'Wishing you 365 days of genuine smiles and pure bliss.']
];
const disc = $('#wheelDisc');
prizes.forEach((p, i) => {
  const s = document.createElement('div'); s.className = 'slice';
  s.style.transform = `rotate(${i * 60 + 30}deg)`;
  s.innerHTML = `<span>${p[0]}<br>${p[1].replace('!', '')}</span>`;
  disc.appendChild(s);
});
let rot = 0, spinning = false;
$('#spinBtn').addEventListener('click', () => {
  if (spinning) return; spinning = true;
  const i = Math.floor(Math.random() * 6);
  const target = (360 - (i * 60 + 30) + 360) % 360;
  rot += 1800 + ((target - (rot % 360)) + 360) % 360;
  disc.style.transform = `rotate(${rot}deg)`;
  setTimeout(() => {
    spinning = false;
    showModal(prizes[i][0], 'You Won: ' + prizes[i][1], prizes[i][2], () => {
      $('#spinBtn').classList.add('hidden'); $('#wheelNext').classList.remove('hidden');
    });
  }, 4400);
});

/* ---------- certificate ---------- */
$('#dlBtn').addEventListener('click', () => window.print());
$('#shareBtn').addEventListener('click', async () => {
  const data = { title: 'Best Friend Certificate', text: `Best Friend Certificate for ${NAME} 🏆`, url: location.href };
  try { navigator.share ? await navigator.share(data) : (await navigator.clipboard.writeText(location.href), alert('Link copied!')); } catch (e) {}
});

/* ---------- cake ---------- */
$('#blowBtn').addEventListener('click', () => {
  $('#blowBtn').disabled = true; $('.candles').classList.add('out');
  setTimeout(() => go('final'), 1400);
});

/* ---------- confetti ---------- */
function burst() {
  const box = $('#confetti'); box.innerHTML = '';
  const pal = ['#e0187c', '#ff6fae', '#e8c15a', '#b8860b', '#7ccfd0', '#b48be0'];
  for (let i = 0; i < 70; i++) {
    const c = document.createElement('i');
    c.style.left = Math.random() * 100 + '%';
    c.style.background = pal[i % pal.length];
    c.style.animationDuration = (2.5 + Math.random() * 3) + 's';
    c.style.animationDelay = Math.random() * 1.5 + 's';
    box.appendChild(c);
  }
  setTimeout(() => box.innerHTML = '', 8000);
}
$('#replayBtn').addEventListener('click', () => {
  $('#spinBtn').classList.remove('hidden'); $('#wheelNext').classList.add('hidden');
  go('ready');
});
const $ = s => document.querySelector(s);
const NAME = 'Christabel';

/* ---------- navigation ---------- */
function go(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s.id === id));
  if (id === 'balloons') initBalloons();
  if (id === 'cake') { $('.candles').classList.remove('out'); $('#blowBtn').disabled = false; }
  if (id === 'final') burst();
}
document.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go)));

/* ---------- modal ---------- */
let modalCb = null;
function showModal(emoji, title, text, cb) {
  $('#mEmoji').textContent = emoji; $('#mTitle').textContent = title; $('#mText').textContent = text;
  modalCb = cb || null; $('#modal').classList.remove('hidden');
}
$('#mClose').addEventListener('click', () => {
  $('#modal').classList.add('hidden');
  if (modalCb) { modalCb(); modalCb = null; }
});

/* ---------- "No" button runs away ---------- */
const noBtn = $('#noBtn');
['mouseenter', 'touchstart', 'click'].forEach(ev => noBtn.addEventListener(ev, e => {
  e.preventDefault();
  noBtn.style.transform = `translate(${(Math.random() - .5) * 120}px, ${(Math.random() - .5) * 80}px)`;
  noBtn.textContent = '😜 Nope!';
}));

/* ---------- balloons ---------- */
const balloonMsgs = [
  ['💖', 'You light up every room', 'Your smile makes people forget their bad days.'],
  ['🌟', 'You are one of a kind', 'There is simply no one else like you, Christabel.'],
  ['🎶', 'Your laugh is my favourite sound', 'It can turn any ordinary moment into a good one.'],
  ['🌷', 'You deserve the best', 'This year, may everything you wish for find its way to you.'],
  ['💌', 'Someone is very glad you exist', 'More than you know. Keep going, the best is coming.']
];
const colors = ['#ff6fae', '#f2b134', '#7ccfd0', '#b48be0', '#ff8a7a'];
function initBalloons() {
  const sky = $('#sky'); sky.innerHTML = ''; let popped = 0;
  $('#balloonsNext').classList.add('hidden');
  balloonMsgs.forEach((m, i) => {
    const b = document.createElement('button');
    b.className = 'balloon'; b.textContent = 'Pop Me!';
    b.style.background = colors[i];
    b.style.left = (6 + i * 18) + '%'; b.style.top = (20 + (i % 2) * 90) + 'px';
    b.style.animationDelay = (i * .5) + 's';
    b.addEventListener('click', () => {
      b.classList.add('pop'); popped++;
      showModal(m[0], m[1], m[2], () => { if (popped === balloonMsgs.length) $('#balloonsNext').classList.remove('hidden'); });
    });
    sky.appendChild(b);
  });
}

/* ---------- wheel ---------- */
const prizes = [
  ['🍀', 'Good Luck!', 'Luck will follow you everywhere this year.'],
  ['🏆', 'Success!', 'Every goal you chase will be within reach.'],
  ['🌠', 'Sweet Wish!', 'The wish you make tonight is going to come true.'],
  ['🎁', 'A Gift!', 'A little surprise is waiting for you. Check with me soon.'],
  ['💞', 'Love!', 'You will be surrounded by people who adore you.'],
  ['😊', 'Happiness!', 'Wishing you 365 days of genuine smiles and pure bliss.']
];
const disc = $('#wheelDisc');
prizes.forEach((p, i) => {
  const s = document.createElement('div'); s.className = 'slice';
  s.style.transform = `rotate(${i * 60 + 30}deg)`;
  s.innerHTML = `<span>${p[0]}<br>${p[1].replace('!', '')}</span>`;
  disc.appendChild(s);
});
let rot = 0, spinning = false;
$('#spinBtn').addEventListener('click', () => {
  if (spinning) return; spinning = true;
  const i = Math.floor(Math.random() * 6);
  const target = (360 - (i * 60 + 30) + 360) % 360;
  rot += 1800 + ((target - (rot % 360)) + 360) % 360;
  disc.style.transform = `rotate(${rot}deg)`;
  setTimeout(() => {
    spinning = false;
    showModal(prizes[i][0], 'You Won: ' + prizes[i][1], prizes[i][2], () => {
      $('#spinBtn').classList.add('hidden'); $('#wheelNext').classList.remove('hidden');
    });
  }, 4400);
});

/* ---------- certificate ---------- */
$('#dlBtn').addEventListener('click', () => window.print());
$('#shareBtn').addEventListener('click', async () => {
  const data = { title: 'Best Friend Certificate', text: `Best Friend Certificate for ${NAME} 🏆`, url: location.href };
  try { navigator.share ? await navigator.share(data) : (await navigator.clipboard.writeText(location.href), alert('Link copied!')); } catch (e) {}
});

/* ---------- cake ---------- */
$('#blowBtn').addEventListener('click', () => {
  $('#blowBtn').disabled = true; $('.candles').classList.add('out');
  setTimeout(() => go('final'), 1400);
});

/* ---------- confetti ---------- */
function burst() {
  const box = $('#confetti'); box.innerHTML = '';
  const pal = ['#e0187c', '#ff6fae', '#e8c15a', '#b8860b', '#7ccfd0', '#b48be0'];
  for (let i = 0; i < 70; i++) {
    const c = document.createElement('i');
    c.style.left = Math.random() * 100 + '%';
    c.style.background = pal[i % pal.length];
    c.style.animationDuration = (2.5 + Math.random() * 3) + 's';
    c.style.animationDelay = Math.random() * 1.5 + 's';
    box.appendChild(c);
  }
  setTimeout(() => box.innerHTML = '', 8000);
}
$('#replayBtn').addEventListener('click', () => {
  $('#spinBtn').classList.remove('hidden'); $('#wheelNext').classList.add('hidden');
  go('ready');
});