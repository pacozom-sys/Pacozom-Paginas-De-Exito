/* Modal de Consulta Gratuita - Scripts */

document.addEventListener('DOMContentLoaded', function() {
  
  // Elementos del modal
  const modalContainer = document.getElementById('consulta-modal-container');
  const backdrop = document.getElementById('consulta-modal-backdrop');
  const closeBtn = document.getElementById('consulta-modal-close');
  const form = document.getElementById('consulta-form');
  const optionBtns = document.querySelectorAll('.consulta-option-btn');
  const sendBtn = document.getElementById('consulta-send-btn');
  const feedback = document.getElementById('consulta-feedback');
  
  // Botones que abren el modal
  const openBtns = document.querySelectorAll('[data-open-consulta]');
  
  let selectedOption = null;

  // ===== Funciones de control del modal =====

  function openModal() {
    modalContainer.classList.remove('consulta-modal-hidden');
    backdrop.classList.remove('consulta-modal-hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modalContainer.classList.add('consulta-modal-hidden');
    backdrop.classList.add('consulta-modal-hidden');
    document.body.style.overflow = 'auto';
    resetForm();
  }

  function resetForm() {
    form.reset();
    selectedOption = null;
    optionBtns.forEach(btn => btn.classList.remove('active'));
    feedback.classList.remove('success', 'error');
  }

  // ===== Event Listeners =====

  // Abrir modal
  openBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      openModal();
    });
  });

  // Cerrar modal
  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);

  // Seleccionar opción de contacto
  optionBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      optionBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      selectedOption = this.dataset.option;
    });
  });

  // Enviar formulario
  sendBtn.addEventListener('click', function(e) {
    e.preventDefault();

    // Validar que se ha seleccionado una opción
    if (!selectedOption) {
      showFeedback('Por favor, selecciona un método de contacto.', 'error');
      return;
    }

    const nombre = document.getElementById('consulta-nombre').value.trim();
    const email = document.getElementById('consulta-email').value.trim();
    const web = document.getElementById('consulta-web').value.trim();
    const mensaje = document.getElementById('consulta-mensaje').value.trim();

    // Validar campos obligatorios
    if (!nombre || !email) {
      showFeedback('Por favor, completa Nombre y Email.', 'error');
      return;
    }

    // Enviar según la opción seleccionada
    handleSend(selectedOption, nombre, email, web, mensaje);
  });

  function handleSend(option, nombre, email, web, mensaje) {
    let contactUrl = '';
    let mensaje_full = `Hola, me llamo ${nombre}. Mi email es ${email}. ${web ? 'Mi web: ' + web + '. ' : ''}${mensaje ? mensaje : ''}`;

    switch(option) {
      case 'whatsapp':
        const whatsappNumber = '+34632367168';
        const whatsappMsg = encodeURIComponent(mensaje_full);
        contactUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMsg}`;
        break;

      case 'telegram':
        // Chat directo con Paco (@Pacozom); copiamos el mensaje para pegarlo
        try { if (navigator.clipboard) navigator.clipboard.writeText(mensaje_full).catch(function () {}); } catch (e) {}
        contactUrl = 'https://t.me/Pacozom';
        break;

      case 'email':
        const subject = encodeURIComponent(`Solicitud de consulta - ${nombre}`);
        const emailBody = encodeURIComponent(mensaje_full);
        contactUrl = `mailto:pacozom@hotmail.com?subject=${subject}&body=${emailBody}`;
        break;
    }

    if (contactUrl) {
      window.open(contactUrl, '_blank');
      showFeedback('✓ Abriendo tu método de contacto preferido...', 'success');
      setTimeout(() => closeModal(), 2000);
    }
  }

  function showFeedback(message, type) {
    feedback.textContent = message;
    feedback.classList.remove('success', 'error');
    feedback.classList.add(type);
  }

  // Cerrar modal con tecla Escape
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeModal();
    }
  });
});
