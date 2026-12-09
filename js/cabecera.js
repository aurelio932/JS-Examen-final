// Cabecera de Inicio: transparente encima de la portada y sólida al hacer scroll
const cabecera = document.querySelector('header');

function actualizarCabecera() {
  cabecera.classList.toggle('solido', window.scrollY > 50);
}

window.addEventListener('scroll', actualizarCabecera, { passive: true });
actualizarCabecera();
