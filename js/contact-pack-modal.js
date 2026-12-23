/**
 * MODAL DE CONTACTO - PACK DE CURSOS
 * Gestiona la apertura, cierre e interacción con el modal de contacto para pack de cursos
 */

document.addEventListener('DOMContentLoaded', function () {
  // ====== CONFIGURACIÓN ======
  const phoneNumber = '34632367168';
  const email = 'pacozom@hotmail.com';
  const telegramUser = 'Pacozom';

  // ====== ELEMENTOS DEL MODAL ======
  const backdropEl = document.getElementById('contact-pack-backdrop');
  const modalEl = document.getElementById('contact-pack-modal');
  const closeBtn = document.getElementById('contact-pack-close');
  const triggerBtn = document.getElementById('contact-pack-modal-trigger');

  // Validar que existen los elementos
  if (!backdropEl || !modalEl || !triggerBtn) {
    console.warn('❌ Contact pack modal elements not found');
    return;
  }

  // ====== FUNCIONES ======

  /**
   * Abre el modal de contacto del pack
   */
  function openContactPackModal() {
    backdropEl.classList.remove('contact-modal-hidden');
    modalEl.classList.remove('contact-modal-hidden');
    backdropEl.setAttribute('aria-hidden', 'false');
    modalEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Enfocar primer botón
    setTimeout(() => {
      const firstButton = modalEl.querySelector('.contact-option-btn');
      if (firstButton) firstButton.focus();
    }, 100);
  }

  /**
   * Cierra el modal de contacto del pack
   */
  function closeContactPackModal() {
    backdropEl.classList.add('contact-modal-hidden');
    modalEl.classList.add('contact-modal-hidden');
    backdropEl.setAttribute('aria-hidden', 'true');
    modalEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = 'auto';
  }

  /**
   * Ejecuta la acción de contacto
   */
  function handleContactAction(method) {
    // Mensajes específicos y optimizados por canal
    let message = '';
    let subject = '';

    switch (method) {
      case 'whatsapp':
        // WhatsApp: Más casual y directo, perfecto para consultas rápidas
        message = `Hola Paco 👋\n\nMe interesa conocer más sobre tus packs de cursos. Me gustaría saber:\n\n✓ Qué cursos incluye cada pack\n✓ Cuánto cuesta con el descuento del 15%\n✓ Si hay flexibilidad de horarios\n\n¿Podemos hablar? 😊`;
        break;
      case 'email':
        // Email: Profesional, detallado y bien estructurado
        subject = 'Solicito información sobre los Packs Premium de Cursos';
        message = `Estimado Paco,

Espero que te encuentres bien. He visto tu oferta de packs de cursos premium y me gustaría conocer más detalles.

Me interesa especialmente:

📚 Estructura de los packs disponibles
💰 Presupuesto con el descuento especial del 15%
📅 Calendario y disponibilidad de inicio
🎓 Metodología y certificaciones incluidas
📞 Próximos pasos para contratar

Quedo atenta a tu respuesta. Puedes contactarme por este medio o por WhatsApp si lo prefieres.

Saludos cordiales,
Un interesado en tus cursos`;
        break;
      case 'telegram':
        // Telegram: Similar a WhatsApp pero puede ser un poco más formal
        message = `Hola Paco 👋\n\nMe ha interesado tu oferta de packs de cursos premium. Me gustaría saber:\n\n✓ Qué cursos incluye cada pack\n✓ Descuentos disponibles\n✓ Disponibilidad próxima\n\n¿Podemos coordinarnos? 😊`;
        break;
      default:
        console.warn(`Unknown contact method: ${method}`);
        return;
    }

    const encodedMessage = encodeURIComponent(message);
    let contactUrl = '';

    switch (method) {
      case 'whatsapp':
        contactUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
        break;
      case 'email':
        const encodedSubject = encodeURIComponent(subject);
        contactUrl = `mailto:${email}?subject=${encodedSubject}&body=${encodedMessage}`;
        break;
      case 'telegram':
        // Chat directo con Paco (@Pacozom); el mensaje se copia para pegarlo
        try { if (navigator.clipboard) navigator.clipboard.writeText(decodeURIComponent(encodedMessage)).catch(function () {}); } catch (e) {}
        contactUrl = `https://t.me/${telegramUser}`;
        break;
      default:
        return;
    }

    if (contactUrl) {
      console.log('Contact pack ->', method, contactUrl);
      try {
        const w = window.open(contactUrl, '_blank', 'noopener,noreferrer');
        if (!w) {
          console.warn('window.open blocked, fallback to location.href');
          window.location.href = contactUrl;
        }
      } catch (err) {
        console.error('Error opening contact URL', err);
        window.location.href = contactUrl;
      }
      closeContactPackModal();
    }
  }

  // ====== EVENT LISTENERS ======

  // Abrir modal
  if (triggerBtn) {
    triggerBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openContactPackModal();
    });
  }

  // Cerrar modal con botón X
  if (closeBtn) {
    closeBtn.addEventListener('click', closeContactPackModal);
  }

  // Cerrar modal con click en backdrop
  backdropEl.addEventListener('click', closeContactPackModal);

  // Prevenir que click dentro del modal cierre el modal
  modalEl.addEventListener('click', (e) => e.stopPropagation());

  // Botones de contacto
  document.addEventListener('click', function (e) {
    const button = e.target.closest('[data-contact-pack-method]');
    
    if (!button) return;

    const method = button.getAttribute('data-contact-pack-method');
    e.preventDefault();
    handleContactAction(method);
  });

  // Cerrar con tecla ESC
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Escape' || e.code === 'Escape') && !modalEl.classList.contains('contact-modal-hidden')) {
      closeContactPackModal();
    }
  });

  console.log('✅ Contact pack modal initialized successfully');
});
