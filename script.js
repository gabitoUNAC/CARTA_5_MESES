const envelope = document.getElementById('envelope');
const envelopeScreen = document.getElementById('envelope-screen');
const cardScreen = document.getElementById('card-screen');
const musicBtn = document.getElementById('music-btn');
const musicText = document.getElementById('music-text');
const bgMusic = document.getElementById('bg-music');
const heartsContainer = document.getElementById('hearts-container');

let isOpened = false;
let isPlaying = false;

envelope.addEventListener('click', () => {
  if (isOpened) return;
  isOpened = true;

  // 1. Abrir la solapa y sacar la carta
  envelope.classList.add('open');

  // 2. Intentar reproducir música si existe el archivo
  bgMusic.play().then(() => {
    isPlaying = true;
    musicBtn.classList.remove('hidden');
    musicText.textContent = 'Pausar';
  }).catch(() => {
    // Si no hay archivo cancion.mp3 o el navegador requiere otro toque
    musicBtn.classList.remove('hidden');
    musicText.textContent = 'Música';
  });

  // 3. Lluvia inicial de corazones
  for (let i = 0; i < 18; i++) {
    setTimeout(createHeart, i * 120);
  }

  // 4. Desplegar la tarjeta completa con las fotos
  setTimeout(() => {
    envelopeScreen.classList.add('fade-out');
    setTimeout(() => {
      envelopeScreen.classList.add('hidden');
      cardScreen.classList.remove('hidden');
      // Corazones suaves continuos
      setInterval(createHeart, 1400);
    }, 650);
  }, 1100);
});

// Control de música
musicBtn.addEventListener('click', () => {
  if (isPlaying) {
    bgMusic.pause();
    musicText.textContent = 'Reproducir';
  } else {
    bgMusic.play();
    musicText.textContent = 'Pausar';
  }
  isPlaying = !isPlaying;
});

// Crear corazones flotantes
function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('floating-heart');
  const emojis = ['❤️', '💖', '💕', '✨', '🌹'];
  heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  heart.style.left = Math.random() * 95 + 'vw';
  heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 7000);
}

// Modal de fotos
function openModal(imgSrc, captionText) {
  const modal = document.getElementById('photo-modal');
  const modalImg = document.getElementById('modal-img');
  const modalCaption = document.getElementById('modal-caption');

  modalImg.src = imgSrc;
  modalCaption.textContent = captionText;
  modal.classList.remove('hidden');
}

function closeModal() {
  document.getElementById('photo-modal').classList.add('hidden');
}