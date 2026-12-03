const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('hidden');
    navMenu.classList.toggle('flex');
  });
}

const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const formStatus = document.getElementById('formStatus');

if (contactForm && submitBtn && formStatus) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    submitBtn.disabled = true;
    submitBtn.textContent = 'Enviando...';
    formStatus.classList.add('hidden');

    setTimeout(() => {
      contactForm.reset();
      submitBtn.disabled = false;
      submitBtn.textContent = 'Enviar';
      formStatus.textContent = 'Formulario enviado correctamente.';
      formStatus.classList.remove('hidden');
    }, 500);
  });

  contactForm.addEventListener('reset', () => {
    formStatus.textContent = '';
    formStatus.classList.add('hidden');
  });
}

const audio = new Audio('assets/MusicaDeFondo.mp3');
audio.loop = true;
audio.volume = 0.3;

let started = false;

function startMusic() {
  if (started) return;
  started = true;
  audio.play();
}

['click', 'pointerdown', 'keydown', 'touchstart', 'scroll'].forEach((evt) => {
  window.addEventListener(evt, startMusic, { passive: true });
});
