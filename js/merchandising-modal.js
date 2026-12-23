/* Modal de Merchandising - Scripts */

document.addEventListener('DOMContentLoaded', function() {
  
  // Elementos del modal de merchandising
  const merchModalContainer = document.getElementById('merchandising-modal-container');
  const merchBackdrop = document.getElementById('merchandising-modal-backdrop');
  const merchCloseBtn = document.getElementById('merchandising-modal-close');
  const merchForm = document.getElementById('merchandising-form');
  const merchOptionBtns = document.querySelectorAll('#merchandising-modal-container .consulta-option-btn');
  const merchSendBtn = document.getElementById('merchandising-send-btn');
  const merchFeedback = document.getElementById('merchandising-feedback');
  
  // Botones que abren el modal de merchandising - más flexible
  let merchOpenBtns = document.querySelectorAll('[data-open-merchandising]');
  
  let merchSelectedOption = null;

  // ===== Funciones de control del modal =====

  function openMerchModal() {
    if (merchModalContainer) {
      merchModalContainer.classList.remove('consulta-modal-hidden');
      merchModalContainer.style.display = 'block';
    }
    if (merchBackdrop) {
      merchBackdrop.classList.remove('consulta-modal-hidden');
      merchBackdrop.style.display = 'block';
    }
    document.body.style.overflow = 'hidden';
  }

  function closeMerchModal() {
    if (merchModalContainer) {
      merchModalContainer.classList.add('consulta-modal-hidden');
      merchModalContainer.style.display = 'none';
    }
    if (merchBackdrop) {
      merchBackdrop.classList.add('consulta-modal-hidden');
      merchBackdrop.style.display = 'none';
    }
    document.body.style.overflow = 'auto';
    resetMerchForm();
  }

  function resetMerchForm() {
    if (merchForm) {
      merchForm.reset();
    }
    merchSelectedOption = null;
    merchOptionBtns.forEach(btn => btn.classList.remove('active'));
    if (merchFeedback) {
      merchFeedback.classList.remove('success', 'error');
    }
  }

  // ===== Event Listeners =====

  // Abrir modal de merchandising - versión mejorada
  function attachMerchHandlers() {
    merchOpenBtns = document.querySelectorAll('[data-open-merchandising]');
    merchOpenBtns.forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        openMerchModal();
        return false;
      });
      // Agregar soporte para touch en móvil
      btn.addEventListener('touchend', function(e) {
        e.preventDefault();
        e.stopPropagation();
        openMerchModal();
        return false;
      }, {passive: false});
    });
  }

  attachMerchHandlers();

  // Re-atachar handlers si es necesario (para elementos que se cargan dinámicamente)
  window.attachMerchHandlers = attachMerchHandlers;

  // Cerrar modal
  if (merchCloseBtn) {
    merchCloseBtn.addEventListener('click', closeMerchModal);
  }
  if (merchBackdrop) {
    merchBackdrop.addEventListener('click', closeMerchModal);
  }

  // Seleccionar opción de contacto
  merchOptionBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      merchOptionBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      merchSelectedOption = this.dataset.option;
    });
    // Agregar soporte para touch en móvil
    btn.addEventListener('touchstart', function() {
      merchOptionBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      merchSelectedOption = this.dataset.option;
    });
  });

  // Enviar formulario
  if (merchSendBtn) {
    merchSendBtn.addEventListener('click', function(e) {
      e.preventDefault();

      // Validar que se ha seleccionado una opción
      if (!merchSelectedOption) {
        showMerchFeedback('Por favor, selecciona un método de contacto.', 'error');
        return;
      }

      const nombre = document.getElementById('merch-nombre').value.trim();
      const email = document.getElementById('merch-email').value.trim();
      const empresa = document.getElementById('merch-empresa').value.trim();
      const cantidad = document.getElementById('merch-cantidad').value.trim();
      const tipo = document.getElementById('merch-tipo').value;
      const mensaje = document.getElementById('merch-mensaje').value.trim();

      // Validar campos obligatorios
      if (!nombre || !email) {
        showMerchFeedback('Por favor, completa Nombre y Email.', 'error');
        return;
      }

      if (!tipo) {
        showMerchFeedback('Por favor, selecciona un tipo de producto.', 'error');
        return;
      }

      // Enviar según la opción seleccionada
      handleMerchSend(merchSelectedOption, nombre, email, empresa, cantidad, tipo, mensaje);
    });
  }

  function handleMerchSend(option, nombre, email, empresa, cantidad, tipo, mensaje) {
    let contactUrl = '';
    let mensaje_full = `SOLICITUD DE MERCHANDISING\n\n` +
                       `Nombre: ${nombre}\n` +
                       `Email: ${email}\n` +
                       `Empresa: ${empresa || 'No especificada'}\n` +
                       `Cantidad: ${cantidad || 'No especificada'} unidades\n` +
                       `Tipo de producto: ${tipo}\n` +
                       `Detalles: ${mensaje || 'Sin detalles adicionales'}\n\n` +
                       `Por favor, espero tu propuesta personalizada. Gracias.`;

    switch(option) {
      case 'merch-whatsapp':
        const whatsappNumber = '+34632367168';
        const whatsappMsg = encodeURIComponent(mensaje_full);
        contactUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMsg}`;
        break;

      case 'merch-telegram':
        // Chat directo con Paco (@Pacozom); copiamos el mensaje para pegarlo
        try { if (navigator.clipboard) navigator.clipboard.writeText(mensaje_full).catch(function () {}); } catch (e) {}
        contactUrl = 'https://t.me/Pacozom';
        break;

      case 'merch-email':
        const subject = encodeURIComponent(`Solicitud de Merchandising - ${nombre}`);
        const emailBody = encodeURIComponent(mensaje_full);
        contactUrl = `mailto:pacozom@hotmail.com?subject=${subject}&body=${emailBody}`;
        break;
    }

    if (contactUrl) {
      window.open(contactUrl, '_blank');
      showMerchFeedback('✓ Tu solicitud se está abriendo...', 'success');
      setTimeout(() => closeMerchModal(), 2000);
    }
  }

  function showMerchFeedback(message, type) {
    merchFeedback.textContent = message;
    merchFeedback.classList.remove('success', 'error');
    merchFeedback.classList.add(type);
  }

  // Cerrar modal con tecla Escape
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && !merchModalContainer.classList.contains('consulta-modal-hidden')) {
      closeMerchModal();
    }
  });
});
