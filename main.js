const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('hidden');
    navMenu.classList.toggle('flex');
  });
}

if (typeof emailjs !== 'undefined') {
  (function () {
    emailjs.init('V0GhNysnrCSlaaio1');
  })();
}

const contactForm = document.getElementById('contact-form');
const submitBtn = document.getElementById('submitBtn');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando...';
    }
    if (formStatus) {
      formStatus.classList.add('hidden');
    }

    emailjs.sendForm('service_rvd8akh', 'template_jjt02c8', this).then(
      function () {
        alert('¡Correo enviado con éxito!');
        contactForm.reset();
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Enviar';
        }
        if (formStatus) {
          formStatus.textContent = '¡Correo enviado con éxito!';
          formStatus.classList.remove('hidden');
        }
      },
      function (error) {
        alert('Error al enviar: ' + JSON.stringify(error));
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Enviar';
        }
      }
    );
  });

  contactForm.addEventListener('reset', function () {
    if (formStatus) {
      formStatus.textContent = '';
      formStatus.classList.add('hidden');
    }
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
