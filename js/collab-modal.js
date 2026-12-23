/* ========================================
   MODAL DE COLABORACIONES - JAVASCRIPT
   Manejo de apertura, cierre e interacciones
   ======================================== */

document.addEventListener('DOMContentLoaded', function () {
  
  // ===== ELEMENTOS DEL DOM =====
  const backdrop = document.getElementById('collab-modal-backdrop');
  const container = document.getElementById('collab-modal-container');
  const closeBtn = document.getElementById('collab-modal-close');
  const openBtns = document.querySelectorAll('[data-open-collab-modal]');
  const optionBtns = document.querySelectorAll('.collab-option-btn');

  // Validar que existan los elementos
  if (!backdrop || !container) {
    console.warn('⚠️ Elementos del modal de colaboraciones no encontrados');
    return;
  }

  let selectedMethod = null;

  // ===== FUNCIONES =====

  /**
   * Abre el modal
   */
  function openModal() {
    backdrop.classList.remove('collab-modal-hidden');
    container.classList.remove('collab-modal-hidden');
    backdrop.setAttribute('aria-hidden', 'false');
    container.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    
    // Cerrar menú móvil si está abierto (usar API global si existe)
    if (window.pacozomMenu && typeof window.pacozomMenu.closeMenu === 'function') {
      try { window.pacozomMenu.closeMenu(); } catch(e){ /* ignore */ }
    } else {
      const mainMenu = document.querySelector('.main-menu');
      const menuToggleBtn = document.querySelector('.menu-toggle-btn');
      if (mainMenu && mainMenu.classList.contains('menu-open')) {
        mainMenu.classList.remove('menu-open');
        if (menuToggleBtn) {
          menuToggleBtn.classList.remove('active');
        }
      }
    }
    
    // Focus en el primer botón
    if (optionBtns.length > 0) {
      setTimeout(() => optionBtns[0].focus(), 100);
    }
  }

  /**
   * Cierra el modal
   */
  function closeModal() {
    backdrop.classList.add('collab-modal-hidden');
    container.classList.add('collab-modal-hidden');
    backdrop.setAttribute('aria-hidden', 'true');
    container.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = 'auto';
    selectedMethod = null;
  }

  /**
   * Maneja la selección de método de contacto
   */
  function handleOptionClick(event) {
    const btn = event.currentTarget;
    const method = btn.dataset.collabMethod;
    selectedMethod = method;
    
    // Obtener detalles
    const collabType = document.getElementById('collab-type')?.value || 'colaboración general';
    const collabDetails = document.getElementById('collab-details')?.value || '';

    // URLs de contacto
    const contacts = {
      whatsapp: `https://wa.me/34632367168?text=${encodeURIComponent(
        `Hola Paco, quisiera colaborar contigo.\n\nTipo: ${collabType}\n\nDetalles: ${collabDetails || 'Ver detalles en contacto directo'}`
      )}&utm_source=collab_modal&utm_medium=modal&utm_campaign=collaborations`,
      
      email: `mailto:pacozom@hotmail.com?subject=Propuesta de Colaboración&body=${encodeURIComponent(
        `Hola Paco,\n\nMe gustaría colaborar contigo.\n\nTipo de colaboración: ${collabType}\n\nDetalles:\n${collabDetails || 'Ver detalles en el formulario de colaboración'}\n\nSaludos`
      )}`,
      
      // Chat directo con Paco (@Pacozom); el mensaje se copia para pegarlo
      telegram: 'https://t.me/Pacozom'
    };

    if (method === 'telegram') {
      try { if (navigator.clipboard) navigator.clipboard.writeText(`Hola Paco, quisiera colaborar contigo. Tipo: ${collabType}. Detalles: ${collabDetails || 'Lo hablamos en privado'}`).catch(function () {}); } catch (e) {}
    }

    if (contacts[method]) {
      if (method === 'email') {
        window.location.href = contacts[method];
      } else {
        window.open(contacts[method], '_blank', 'width=800,height=600');
      }
      
      // Cerrar modal después de 500ms
      setTimeout(() => closeModal(), 500);
    }
  }

  // ===== EVENT LISTENERS =====

  // Abrir modal
  openBtns.forEach(btn => {
    btn.addEventListener('click', openModal);
  });

  // Cerrar modal
  closeBtn?.addEventListener('click', closeModal);
  backdrop?.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });

  // Manejar opciones de contacto
  optionBtns.forEach(btn => {
    btn.addEventListener('click', handleOptionClick);
    btn.addEventListener('keypress', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleOptionClick(e);
      }
    });
  });

  // Cerrar con Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !container?.classList.contains('collab-modal-hidden')) {
      closeModal();
    }
  });

  // Contador de caracteres
  const detailsField = document.getElementById('collab-details');
  const charCount = document.getElementById('collab-char-count');
  if (detailsField && charCount) {
    detailsField.addEventListener('input', () => {
      charCount.textContent = detailsField.value.length;
    });
  }
});
