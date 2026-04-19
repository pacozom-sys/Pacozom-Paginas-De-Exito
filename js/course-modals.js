document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  // ====== CONFIGURACIÓN ======
  const phoneNumber = '34632367168';
  const email = 'pacozom@hotmail.com';

  // Mapeo de cursos con sus modales
  const mapping = {
    chatgpt: {
      backdropId: 'course-chatgpt-backdrop',
      modalId: 'course-chatgpt-modal',
      closeId: 'course-chatgpt-close',
      title: 'Marketing con ChatGPT y Prompts Avanzados'
    },
    marca: {
      backdropId: 'course-marca-backdrop',
      modalId: 'course-marca-modal',
      closeId: 'course-marca-close',
      title: 'Curso de Marca Personal para Profesionales'
    },
    branding: {
      backdropId: 'course-branding-backdrop',
      modalId: 'course-branding-modal',
      closeId: 'course-branding-close',
      title: 'Curso de Branding Visual con IA'
    }
  };

  // ====== UTILIDADES ======
  
  /**
   * Abre un modal de curso específico
   */
  function openCourseModal(courseKey) {
    const config = mapping[courseKey];
    if (!config) {
      console.warn(`Course key "${courseKey}" not found in mapping`);
      return;
    }

    const backdrop = document.getElementById(config.backdropId);
    const modal = document.getElementById(config.modalId);

    if (!backdrop || !modal) {
      console.warn(`Modal elements not found for course: ${courseKey}`);
      return;
    }

    // Mostrar elementos
    backdrop.classList.remove('course-modal-hidden', 'contact-modal-hidden');
    modal.classList.remove('course-modal-hidden', 'contact-modal-hidden');
    backdrop.classList.add('course-modal-visible');
    
    // Actualizar atributos ARIA
    backdrop.setAttribute('aria-hidden', 'false');
    modal.setAttribute('aria-hidden', 'false');
    
    // Deshabilitar scroll
    document.body.style.overflow = 'hidden';

    console.log(`✅ Modal de curso "${courseKey}" abierto`);

    // Enfocar primer botón
    setTimeout(() => {
      const firstButton = modal.querySelector('.course-option-btn');
      if (firstButton) firstButton.focus();
    }, 100);
  }

  /**
   * Cierra un modal de curso específico
   */
  function closeCourseModal(courseKey) {
    const config = mapping[courseKey];
    if (!config) return;

    const backdrop = document.getElementById(config.backdropId);
    const modal = document.getElementById(config.modalId);

    if (!backdrop || !modal) return;

    // Ocultar elementos
    backdrop.classList.remove('course-modal-visible');
    backdrop.classList.add('course-modal-hidden', 'contact-modal-hidden');
    modal.classList.add('course-modal-hidden', 'contact-modal-hidden');
    
    // Actualizar atributos ARIA
    backdrop.setAttribute('aria-hidden', 'true');
    modal.setAttribute('aria-hidden', 'true');
    
    // Restaurar scroll
    document.body.style.overflow = 'auto';

    console.log(`✅ Modal de curso "${courseKey}" cerrado`);
  }

  /**
   * Cierra todos los modales de cursos
   */
  function closeAllCourseModals() {
    Object.keys(mapping).forEach(key => closeCourseModal(key));
  }

  // ====== EVENT LISTENERS ======

  // 1. Abrir modal cuando se hace clic en botones de cursos
  document.querySelectorAll('[data-open-course-modal]').forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      const courseKey = this.getAttribute('data-open-course-modal');
      openCourseModal(courseKey);
    });
  });

  // 2. Cerrar modal cuando se hace clic en botón X o backdrop
  Object.keys(mapping).forEach(courseKey => {
    const config = mapping[courseKey];
    
    // Botón cerrar (X)
    const closeButton = document.getElementById(config.closeId);
    if (closeButton) {
      closeButton.addEventListener('click', (e) => {
        e.preventDefault();
        closeCourseModal(courseKey);
      });
    }

    // Backdrop (fondo oscuro)
    const backdrop = document.getElementById(config.backdropId);
    if (backdrop) {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) {
          closeCourseModal(courseKey);
        }
      });
    }

    // Evitar que clicks dentro del modal cierren el modal
    const modal = document.getElementById(config.modalId);
    if (modal) {
      modal.addEventListener('click', (e) => e.stopPropagation());
    }
  });

  // 3. Cerrar modal con tecla ESC
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' || e.code === 'Escape') {
      closeAllCourseModals();
    }
  });

  // ====== INICIALIZACIÓN ======
  console.log('✅ Course modals initialized successfully');
});
