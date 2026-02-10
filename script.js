// Romantic page interactions tuned for mobile browsers.
const roseButton = document.getElementById('roseButton');
const landingScreen = document.getElementById('landingScreen');
const experienceScreen = document.getElementById('experienceScreen');
const audio = document.getElementById('bgAudio');
const video = document.getElementById('romanticVideo');
const petalLayer = document.getElementById('petalLayer');
const heartsLayer = document.getElementById('heartsLayer');

let started = false;

function vibrateTap() {
  if (typeof navigator.vibrate === 'function') {
    navigator.vibrate(45);
  }
}

async function startRomance() {
  if (started) return;
  started = true;

  vibrateTap();

  landingScreen.classList.add('hidden');
  experienceScreen.classList.add('active');

  // User gesture triggered: improves autoplay reliability in Android/WhatsApp browsers.
  try {
    audio.currentTime = 0;
    await audio.play();
  } catch (err) {
    console.warn('Audio autoplay blocked until another user interaction.', err);
  }

  try {
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute('muted', '');
    await video.play();
  } catch (err) {
    console.warn('Video autoplay blocked.', err);
  }
}

roseButton.addEventListener('click', startRomance, { passive: true });
roseButton.addEventListener('touchstart', () => {}, { passive: true });

function spawnPetal() {
  const petal = document.createElement('span');
  petal.className = 'petal';
  petal.style.setProperty('--x', `${Math.random() * 100}vw`);
  petal.style.setProperty('--drift', `${Math.random() * 140 - 70}px`);
  petal.style.setProperty('--t', `${8 + Math.random() * 7}s`);
  petal.style.transform = `rotate(${Math.random() * 360}deg)`;
  petalLayer.appendChild(petal);

  setTimeout(() => petal.remove(), 15000);
}

function spawnHeart() {
  const heart = document.createElement('span');
  heart.className = 'heart';
  heart.textContent = '❤';
  heart.style.left = `${8 + Math.random() * 84}%`;
  heart.style.bottom = `${10 + Math.random() * 25}%`;
  heart.style.setProperty('--size', `${13 + Math.random() * 18}px`);
  heart.style.setProperty('--t', `${4 + Math.random() * 4}s`);
  heartsLayer.appendChild(heart);

  setTimeout(() => heart.remove(), 9000);
}

for (let i = 0; i < 22; i += 1) {
  setTimeout(spawnPetal, i * 350);
}

setInterval(spawnPetal, 520);
setInterval(spawnHeart, 1300);
