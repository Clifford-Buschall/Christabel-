(() => {
const EMAIL = 'cliffordbuschall16@gmail.com';
const PHOTOS = ['pic/1.jpg', 'pic/2.jpg', 'pic/3.jpg', 'pic/4.jpg'];
const el = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };
const q = s => document.querySelector(s);

document.head.appendChild(el(`<style>
.gallery{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%}
.gallery img{width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:6px;border:5px solid #fff;box-shadow:0 6px 16px rgba(0,0,0,.15)}
#wishText{width:100%;min-height:80px;padding:12px;border:1.5px solid #f4c3d9;border-radius:14px;font:1rem 'Poppins',sans-serif}
#wishAudio{width:100%}
</style>`));

/* photos and muted video */
const gallery = el(`<section id="photos" class="screen"><h2>Look at you 📸</h2><div class="gallery"></div><button class="btn">Next 🎡</button></section>`);
PHOTOS.forEach(src => {
  const img = new Image(); img.alt = 'Christabel'; img.onerror = () => img.remove(); img.src = src;
  gallery.querySelector('.gallery').appendChild(img);
});
const video = el('<video src="pic/video.mp4" controls muted playsinline preload="metadata" style="width:100%;max-height:380px;border-radius:12px"></video>');
video.muted = true;
video.onvolumechange = () => { if (!video.muted) video.muted = true; };
gallery.querySelector('.gallery').after(video);
gallery.querySelector('button').onclick = () => { video.pause(); go('wheel'); };
q('.card').appendChild(gallery);
q('#balloonsNext').dataset.go = 'photos';
q('#balloonsNext').textContent = 'Next 📸';

/* wish: write it, say it, or both */
const oldBtn = q('#blowBtn'), btn = oldBtn.cloneNode(true);
oldBtn.replaceWith(btn);
btn.textContent = '🎂 Blow the candles and send my wish';
const box = el(`<div style="width:100%;display:flex;flex-direction:column;gap:10px;align-items:center">
<textarea id="wishText" maxlength="1000" placeholder="Write your wish here" aria-label="Your wish"></textarea>
<button type="button" class="btn small ghost" id="recBtn">🎙️ Record my wish</button>
<audio id="wishAudio" controls class="hidden"></audio>
<small id="wishNote" role="status">Your written wish and recording will be emailed to Clifford.</small></div>`);
btn.before(box);

let recorder = null, clip = null, timer;
const note = t => q('#wishNote').textContent = t;

q('#recBtn').onclick = async () => {
  if (recorder && recorder.state === 'recording') return recorder.stop();
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const chunks = [];
    recorder = new MediaRecorder(stream);
    recorder.ondataavailable = e => chunks.push(e.data);
    recorder.onstop = () => {
      clearTimeout(timer);
      stream.getTracks().forEach(t => t.stop());
      clip = new Blob(chunks, { type: recorder.mimeType });
      q('#wishAudio').src = URL.createObjectURL(clip);
      q('#wishAudio').classList.remove('hidden');
      q('#recBtn').textContent = '🎙️ Record again';
    };
    recorder.start();
    q('#recBtn').textContent = '⏹️ Stop recording';
    timer = setTimeout(() => recorder.state === 'recording' && recorder.stop(), 60000);
  } catch (e) { note('The microphone is not available. You can write your wish instead.'); }
};

function send(text) {
  return new Promise(done => {
    const frame = el('<iframe name="mailbox" class="hidden"></iframe>');
    const form = el(`<form class="hidden" method="POST" enctype="multipart/form-data" target="mailbox" action="https://formsubmit.co/${EMAIL}">
<input name="_subject" value="Christabel's birthday wish"><input name="_captcha" value="false">
<textarea name="wish"></textarea><input type="file" name="attachment"></form>`);
    form.querySelector('textarea').value = text || '(voice wish only)';
    if (clip) {
      const ext = clip.type.includes('mp4') ? 'm4a' : clip.type.includes('ogg') ? 'ogg' : 'webm';
      const dt = new DataTransfer();
      dt.items.add(new File([clip], 'wish.' + ext, { type: clip.type }));
      form.querySelector('[type=file]').files = dt.files;
    }
    document.body.append(frame, form);
    const finish = () => { frame.remove(); form.remove(); done(); };
    setTimeout(() => { frame.onload = finish; form.submit(); setTimeout(finish, 8000); }, 100);
  });
}

btn.onclick = async () => {
  btn.disabled = true;
  if (recorder && recorder.state === 'recording') {
    await new Promise(r => { recorder.addEventListener('stop', r, { once: true }); recorder.stop(); });
  }
  const text = q('#wishText').value.trim();
  if ((text || clip) && !navigator.onLine) {
    note('You are offline. Connect to the internet and tap again.');
    btn.disabled = false; return;
  }
  q('.candles').classList.add('out');
  if (text || clip) { note('Sending your wish…'); await send(text); }
  else await new Promise(r => setTimeout(r, 1400));
  go('final');
};

q('#replayBtn').addEventListener('click', () => {
  clip = null; q('#wishText').value = '';
  q('#wishAudio').classList.add('hidden');
  q('#recBtn').textContent = '🎙️ Record my wish';
  note('Your written wish and recording will be emailed to Clifford.');
});
})();(() => {
const EMAIL = 'cliffordbuschall16@gmail.com';
const PHOTOS = ['pic/1.jpg', 'pic/2.jpg', 'pic/3.jpg', 'pic/4.jpg'];
const NOTICE = 'Your wish will come to me 💌';
const el = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };
const q = s => document.querySelector(s);

document.head.appendChild(el(`<style>
.gallery{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%}
.gallery img{width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:6px;border:5px solid #fff;box-shadow:0 6px 16px rgba(0,0,0,.15)}
#wishText{width:100%;min-height:80px;padding:12px;border:1.5px solid #f4c3d9;border-radius:14px;font:1rem 'Poppins',sans-serif}
#wishAudio{width:100%}
</style>`));

/* photos and muted video */
const gallery = el(`<section id="photos" class="screen"><h2>Look at you 📸</h2><div class="gallery"></div><button class="btn">Next 🎡</button></section>`);
PHOTOS.forEach(src => {
  const img = new Image(); img.alt = 'Christabel'; img.onerror = () => img.remove(); img.src = src;
  gallery.querySelector('.gallery').appendChild(img);
});
const video = el('<video src="pic/video.mp4" controls muted playsinline preload="metadata" style="width:100%;max-height:380px;border-radius:12px"></video>');
video.muted = true;
video.onvolumechange = () => { if (!video.muted) video.muted = true; };
gallery.querySelector('.gallery').after(video);
gallery.querySelector('button').onclick = () => { video.pause(); go('wheel'); };
q('.card').appendChild(gallery);
q('#balloonsNext').dataset.go = 'photos';
q('#balloonsNext').textContent = 'Next 📸';

/* wish: write it, say it, or both */
const oldBtn = q('#blowBtn'), btn = oldBtn.cloneNode(true);
oldBtn.replaceWith(btn);
btn.textContent = '🎂 Blow the candles and send my wish';
const box = el(`<div style="width:100%;display:flex;flex-direction:column;gap:10px;align-items:center">
<textarea id="wishText" maxlength="1000" placeholder="Write your wish here" aria-label="Your wish"></textarea>
<button type="button" class="btn small ghost" id="recBtn">🎙️ Record my wish</button>
<audio id="wishAudio" controls class="hidden"></audio>
<small id="wishNote" role="status">${NOTICE}</small></div>`);
btn.before(box);

let recorder = null, clip = null, timer;
const note = t => q('#wishNote').textContent = t;

q('#recBtn').onclick = async () => {
  if (recorder && recorder.state === 'recording') return recorder.stop();
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const chunks = [];
    recorder = new MediaRecorder(stream, { audioBitsPerSecond: 64000 });
    recorder.ondataavailable = e => chunks.push(e.data);
    recorder.onstop = () => {
      clearTimeout(timer);
      stream.getTracks().forEach(t => t.stop());
      clip = new Blob(chunks, { type: recorder.mimeType });
      q('#wishAudio').src = URL.createObjectURL(clip);
      q('#wishAudio').classList.remove('hidden');
      q('#recBtn').textContent = '🎙️ Record again';
    };
    recorder.start();
    q('#recBtn').textContent = '⏹️ Stop recording';
    timer = setTimeout(() => recorder.state === 'recording' && recorder.stop(), 300000);
  } catch (e) { note('The microphone is not available. You can write your wish instead.'); }
};

function send(text) {
  return new Promise(done => {
    const frame = el('<iframe name="mailbox" class="hidden"></iframe>');
    const form = el(`<form class="hidden" method="POST" enctype="multipart/form-data" target="mailbox" action="https://formsubmit.co/${EMAIL}">
<input name="_subject" value="Christabel's birthday wish"><input name="_captcha" value="false">
<textarea name="wish"></textarea><input type="file" name="attachment"></form>`);
    form.querySelector('textarea').value = text || '(voice wish only)';
    if (clip) {
      const ext = clip.type.includes('mp4') ? 'm4a' : clip.type.includes('ogg') ? 'ogg' : 'webm';
      const dt = new DataTransfer();
      dt.items.add(new File([clip], 'wish.' + ext, { type: clip.type }));
      form.querySelector('[type=file]').files = dt.files;
    }
    document.body.append(frame, form);
    const finish = () => { frame.remove(); form.remove(); done(); };
    setTimeout(() => { frame.onload = finish; form.submit(); setTimeout(finish, 60000); }, 100);
  });
}

btn.onclick = async () => {
  btn.disabled = true;
  if (recorder && recorder.state === 'recording') {
    await new Promise(r => { recorder.addEventListener('stop', r, { once: true }); recorder.stop(); });
  }
  const text = q('#wishText').value.trim();
  if ((text || clip) && !navigator.onLine) {
    note('You are offline. Connect to the internet and tap again.');
    btn.disabled = false; return;
  }
  q('.candles').classList.add('out');
  if (text || clip) { note('Sending your wish…'); await send(text); }
  else await new Promise(r => setTimeout(r, 1400));
  go('final');
};

q('#replayBtn').addEventListener('click', () => {
  clip = null; q('#wishText').value = '';
  q('#wishAudio').classList.add('hidden');
  q('#recBtn').textContent = '🎙️ Record my wish';
  note(NOTICE);
});
})();(() => {
const EMAIL = 'cliffordbuschall16@gmail.com';
const PHOTOS = ['pic/1.jpg', 'pic/2.jpg', 'pic/3.jpg', 'pic/4.jpg'];
const el = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };
const q = s => document.querySelector(s);

document.head.appendChild(el(`<style>
.gallery{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%}
.gallery img{width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:6px;border:5px solid #fff;box-shadow:0 6px 16px rgba(0,0,0,.15)}
#wishText{width:100%;min-height:80px;padding:12px;border:1.5px solid #f4c3d9;border-radius:14px;font:1rem 'Poppins',sans-serif}
#wishAudio{width:100%}
</style>`));

/* photos and muted video */
const gallery = el(`<section id="photos" class="screen"><h2>Look at you 📸</h2><div class="gallery"></div><button class="btn">Next 🎡</button></section>`);
PHOTOS.forEach(src => {
  const img = new Image(); img.alt = 'Christabel'; img.onerror = () => img.remove(); img.src = src;
  gallery.querySelector('.gallery').appendChild(img);
});
const video = el('<video src="pic/video.mp4" controls muted playsinline preload="metadata" style="width:100%;max-height:380px;border-radius:12px"></video>');
video.muted = true;
video.onvolumechange = () => { if (!video.muted) video.muted = true; };
gallery.querySelector('.gallery').after(video);
gallery.querySelector('button').onclick = () => { video.pause(); go('wheel'); };
q('.card').appendChild(gallery);
q('#balloonsNext').dataset.go = 'photos';
q('#balloonsNext').textContent = 'Next 📸';

/* wish: write it, say it, or both */
const oldBtn = q('#blowBtn'), btn = oldBtn.cloneNode(true);
oldBtn.replaceWith(btn);
btn.textContent = '🎂 Blow the candles and send my wish';
const box = el(`<div style="width:100%;display:flex;flex-direction:column;gap:10px;align-items:center">
<textarea id="wishText" maxlength="1000" placeholder="Write your wish here" aria-label="Your wish"></textarea>
<button type="button" class="btn small ghost" id="recBtn">🎙️ Record my wish</button>
<audio id="wishAudio" controls class="hidden"></audio>
<small id="wishNote" role="status">Your written wish and recording will be emailed to Clifford.</small></div>`);
btn.before(box);

let recorder = null, clip = null, timer;
const note = t => q('#wishNote').textContent = t;

q('#recBtn').onclick = async () => {
  if (recorder && recorder.state === 'recording') return recorder.stop();
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const chunks = [];
    recorder = new MediaRecorder(stream);
    recorder.ondataavailable = e => chunks.push(e.data);
    recorder.onstop = () => {
      clearTimeout(timer);
      stream.getTracks().forEach(t => t.stop());
      clip = new Blob(chunks, { type: recorder.mimeType });
      q('#wishAudio').src = URL.createObjectURL(clip);
      q('#wishAudio').classList.remove('hidden');
      q('#recBtn').textContent = '🎙️ Record again';
    };
    recorder.start();
    q('#recBtn').textContent = '⏹️ Stop recording';
    timer = setTimeout(() => recorder.state === 'recording' && recorder.stop(), 60000);
  } catch (e) { note('The microphone is not available. You can write your wish instead.'); }
};

function send(text) {
  return new Promise(done => {
    const frame = el('<iframe name="mailbox" class="hidden"></iframe>');
    const form = el(`<form class="hidden" method="POST" enctype="multipart/form-data" target="mailbox" action="https://formsubmit.co/${EMAIL}">
<input name="_subject" value="Christabel's birthday wish"><input name="_captcha" value="false">
<textarea name="wish"></textarea><input type="file" name="attachment"></form>`);
    form.querySelector('textarea').value = text || '(voice wish only)';
    if (clip) {
      const ext = clip.type.includes('mp4') ? 'm4a' : clip.type.includes('ogg') ? 'ogg' : 'webm';
      const dt = new DataTransfer();
      dt.items.add(new File([clip], 'wish.' + ext, { type: clip.type }));
      form.querySelector('[type=file]').files = dt.files;
    }
    document.body.append(frame, form);
    const finish = () => { frame.remove(); form.remove(); done(); };
    setTimeout(() => { frame.onload = finish; form.submit(); setTimeout(finish, 8000); }, 100);
  });
}

btn.onclick = async () => {
  btn.disabled = true;
  if (recorder && recorder.state === 'recording') {
    await new Promise(r => { recorder.addEventListener('stop', r, { once: true }); recorder.stop(); });
  }
  const text = q('#wishText').value.trim();
  if ((text || clip) && !navigator.onLine) {
    note('You are offline. Connect to the internet and tap again.');
    btn.disabled = false; return;
  }
  q('.candles').classList.add('out');
  if (text || clip) { note('Sending your wish…'); await send(text); }
  else await new Promise(r => setTimeout(r, 1400));
  go('final');
};

q('#replayBtn').addEventListener('click', () => {
  clip = null; q('#wishText').value = '';
  q('#wishAudio').classList.add('hidden');
  q('#recBtn').textContent = '🎙️ Record my wish';
  note('Your written wish and recording will be emailed to Clifford.');
});
})();