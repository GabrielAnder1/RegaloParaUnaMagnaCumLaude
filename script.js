/* ============================================
   GENERAR ESTRELLAS DEL FONDO
   ============================================ */
function createStars() {
  const container = document.getElementById('stars');
  if (!container) return;

  const STAR_COUNT = 45;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < STAR_COUNT; i++) {
    const star = document.createElement('span');
    star.className = 'star';
    star.style.left = `${Math.random() * 100}%`;

    const size = 1 + Math.random() * 2;
    star.style.width  = `${size}px`;
    star.style.height = `${size}px`;

    star.style.animationDuration = `${8 + Math.random() * 12}s`;
    star.style.animationDelay    = `${-Math.random() * 20}s`;

    fragment.appendChild(star);
  }

  container.appendChild(fragment);
}

/* ============================================
   FLUJO DEL REGALO
   ============================================ */
function initGift() {
  // Elementos
  const gift       = document.getElementById('gift');
  const modal1     = document.getElementById('modal1');   // ¿Seguro?
  const modal2     = document.getElementById('modal2');   // ¿Estás segura?
  const btnNo      = document.getElementById('btnNo');
  const btnYes     = document.getElementById('btnYes');
  const btnReturn  = document.getElementById('btnReturn');
  const cardReveal = document.getElementById('cardReveal');
  const flipInner  = document.getElementById('flipInner');
  const btnFlip    = document.getElementById('btnFlip');
  const btnBackFlip = document.getElementById('btnBackFlip');

  if (!gift || !modal1 || !modal2 || !cardReveal || !flipInner) return;

  /* ---------- Helpers de modal ---------- */
  function showModal(modal, focusTarget) {
    modal.hidden = false;
    // Doble rAF asegura que el estado inicial se pinte antes de la transición
    requestAnimationFrame(() => {
      requestAnimationFrame(() => modal.classList.add('is-visible'));
    });
    if (focusTarget) setTimeout(() => focusTarget.focus(), 80);
  }

  function hideModal(modal, onDone) {
    modal.classList.remove('is-visible');
    setTimeout(() => {
      modal.hidden = true;
      if (onDone) onDone();
    }, 260);
  }

  /* ---------- Flujo de modales con bucle ---------- */
  function openModal1() {
    showModal(modal1, btnYes);
  }

  // [No] → ocultar modal1 → abrir modal2
  function handleNo() {
    hideModal(modal1, () => showModal(modal2, btnReturn));
  }

  // [Volver] desde modal2 → ocultar modal2 → reabrir modal1 (loop)
  function handleReturn() {
    hideModal(modal2, () => openModal1());
  }

  // [Sí] → ocultar modal1 → animación apertura → mostrar tarjeta
  function handleYes() {
    hideModal(modal1, () => {
      gift.classList.add('gift--opening');

      setTimeout(() => {
        cardReveal.hidden = false;
        requestAnimationFrame(() => {
          requestAnimationFrame(() => cardReveal.classList.add('is-visible'));
        });
      }, 750);
    });
  }

  /* ---------- Flip de la tarjeta ---------- */
  function handleFlip() {
    flipInner.classList.add('is-flipped');
  }

  function handleBackFlip() {
    flipInner.classList.remove('is-flipped');
  }

  /* ---------- Eventos ---------- */
  gift.addEventListener('click', openModal1);
  btnNo.addEventListener('click', handleNo);
  btnYes.addEventListener('click', handleYes);
  btnReturn.addEventListener('click', handleReturn);
  btnFlip.addEventListener('click', handleFlip);
  btnBackFlip.addEventListener('click', handleBackFlip);

  // Escape: cierra el modal visible (sin romper el loop)
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!modal1.hidden) hideModal(modal1);
    else if (!modal2.hidden) hideModal(modal2);
  });

  // Click en el backdrop del modal (solo modal1/modal2, no en card-reveal)
  [modal1, modal2].forEach((m) => {
    m.addEventListener('click', (e) => {
      if (e.target === m) hideModal(m);
    });
  });
}

/* ============================================
   INICIALIZACIÓN
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
  createStars();
  initGift();
});