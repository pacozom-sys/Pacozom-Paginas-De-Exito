/* ===== PAQUETE MODAL - JAVASCRIPT ===== */
/* Colores: Amarillo #e3d043, Azul Marino #172f3e, Blanco #ffffff */

(function() {
  'use strict';

  // Cursos disponibles con precios
  const COURSES = {
    'marca-personal': {
      name: 'Curso de Marca Personal para Profesionales',
      price: 135,
      short: 'Marca Personal'
    },
    'branding-ia': {
      name: 'Curso de Branding Visual con IA',
      price: 275,
      short: 'Branding Visual'
    },
    'chatgpt': {
      name: 'Marketing con ChatGPT y Prompts Avanzados',
      price: 45,
      short: 'Marketing ChatGPT'
    }
  };

  // Estado del selector
  let selectedCourses = [];

  // Esperar a que el DOM esté listo
  function initModal() {
    // Elementos del DOM
    const openBtn = document.querySelector('[data-open-paquete-modal]');
    const backdrop = document.querySelector('.paquete-modal-backdrop');
    const container = document.querySelector('.paquete-modal-container');
    const closeBtn = document.querySelector('.paquete-modal-close');
    const courseCards = document.querySelectorAll('[data-course]');
    const summaryContainer = document.querySelector('.paquete-summary');

    // Validar que existan elementos
    if (!backdrop || !container) {
      console.warn('Paquete modal: elementos del modal no encontrados');
      return;
    }

    if (courseCards.length === 0) {
      console.warn('Paquete modal: tarjetas de cursos no encontradas');
      return;
    }

    console.log('✅ Paquete modal inicializado correctamente');

    // Abrir modal
    if (openBtn) {
      openBtn.addEventListener('click', () => {
        backdrop.classList.add('paquete-modal-visible');
        container.classList.remove('paquete-modal-hidden');
        backdrop.classList.remove('paquete-modal-hidden');
        document.body.style.overflow = 'hidden';
        console.log('✅ Modal abierto');
      });
    } else {
      console.warn('Paquete modal: botón de apertura no encontrado');
    }

    // Cerrar modal
    function closeModal() {
      backdrop.classList.remove('paquete-modal-visible');
      container.classList.add('paquete-modal-hidden');
      backdrop.classList.add('paquete-modal-hidden');
      document.body.style.overflow = 'auto';
      console.log('✅ Modal cerrado');
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', closeModal);
    }

    // Cerrar al hacer clic en el backdrop
    if (backdrop) {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) {
          closeModal();
        }
      });
    }

    // Cerrar con ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && backdrop.classList.contains('paquete-modal-visible')) {
        closeModal();
      }
    });

    // Inicializar event listeners en tarjetas
    courseCards.forEach((card) => {
      card.addEventListener('click', () => {
        toggleCourse(card);
      });
    });

    // Inicializar botones de envío
    const whatsappBtn = document.querySelector('[data-send-method="whatsapp"]');
    const emailBtn = document.querySelector('[data-send-method="email"]');
    const telegramBtn = document.querySelector('[data-send-method="telegram"]');

    if (whatsappBtn) {
      whatsappBtn.addEventListener('click', () => sendPackage('whatsapp'));
    }
    if (emailBtn) {
      emailBtn.addEventListener('click', () => sendPackage('email'));
    }
    if (telegramBtn) {
      telegramBtn.addEventListener('click', () => sendPackage('telegram'));
    }

    // Alternar selección de curso
    function toggleCourse(card) {
      const courseId = card.getAttribute('data-course');
      
      if (selectedCourses.includes(courseId)) {
        selectedCourses = selectedCourses.filter(id => id !== courseId);
        card.classList.remove('selected');
      } else {
        selectedCourses.push(courseId);
        card.classList.add('selected');
      }

      updateSummary();
    }

    // Actualizar resumen de paquete
    function updateSummary() {
      if (selectedCourses.length === 0) {
        summaryContainer.innerHTML = `
          <div class="empty-state">
            👇 Selecciona para ver el total
          </div>
        `;
        updateButtonsState();
        return;
      }

      let totalPrice = 0;
      let summaryHTML = '<div class="summary-title show">Tu paquete:</div>';

      selectedCourses.forEach(courseId => {
        const course = COURSES[courseId];
        if (course) {
          summaryHTML += `
            <div class="summary-item">
              <span>📚 ${course.short}</span>
              <span class="summary-price">${course.price}€</span>
            </div>
          `;
          totalPrice += course.price;
        }
      });

      // Calcular descuento si hay 3 cursos
      let discount = 0;
      if (selectedCourses.length === 3) {
        discount = Math.floor(totalPrice * 0.15); // 15% descuento
        summaryHTML += `
          <div class="summary-item" style="color: #16a34a; font-weight: 700;">
            <span>🎉 Descuento Pack (15%)</span>
            <span class="summary-price">-${discount}€</span>
          </div>
        `;
        totalPrice -= discount;
      }

      summaryHTML += `
        <div class="total-price">
          <span>Total a pagar:</span>
          <span class="total-amount">${totalPrice}€</span>
        </div>
      `;

      summaryContainer.innerHTML = summaryHTML;

      // Actualizar estado de botones
      updateButtonsState();
    }

    // Actualizar estado de botones
    function updateButtonsState() {
      const hasSelection = selectedCourses.length > 0;
      
      if (whatsappBtn) {
        whatsappBtn.disabled = !hasSelection;
        whatsappBtn.style.opacity = hasSelection ? '1' : '0.5';
      }
      if (emailBtn) {
        emailBtn.disabled = !hasSelection;
        emailBtn.style.opacity = hasSelection ? '1' : '0.5';
      }
      if (telegramBtn) {
        telegramBtn.disabled = !hasSelection;
        telegramBtn.style.opacity = hasSelection ? '1' : '0.5';
      }
    }

    // Construir mensaje del paquete
    function buildPackageMessage() {
      let message = '🎓 *CONSULTA DE PAQUETE DE CURSOS*\n\n';
      message += 'He seleccionado los siguientes cursos:\n\n';

      let totalPrice = 0;
      selectedCourses.forEach(courseId => {
        const course = COURSES[courseId];
        if (course) {
          message += `✅ ${course.name}\n`;
          message += `   Precio: ${course.price}€\n\n`;
          totalPrice += course.price;
        }
      });

      if (selectedCourses.length === 3) {
        const discount = Math.floor(totalPrice * 0.15);
        message += `🎉 *Descuento Pack (15%): -${discount}€*\n`;
        totalPrice -= discount;
      }

      message += `\n💰 *TOTAL: ${totalPrice}€*\n\n`;
      message += 'Me gustaría recibir más información sobre:\n';
      message += '- Cronograma y duración\n';
      message += '- Forma de pago\n';
      message += '- Contenido detallado\n';
      message += '- Acceso y materiales\n\n';
      message += 'Gracias';

      return message;
    }

    // Enviar paquete por el método seleccionado
    function sendPackage(method) {
      if (selectedCourses.length === 0) {
        showValidationMessage('❌ Por favor selecciona al menos un curso');
        return;
      }

      const message = buildPackageMessage();
      const whatsappNumber = '34632367168';

      // Crear atributo data-package-message temporalmente para que contact-actions.js lo maneje
      const btn = document.querySelector(`[data-send-method="${method}"]`);
      if (btn) {
        btn.setAttribute('data-package-message', message);
      }

      // Disparar evento de click de forma que contact-actions.js lo capture
      if (btn) {
        btn.click();
      }

      // Después de enviar, mostrar validación
      setTimeout(() => {
        if (method === 'telegram') {
          showValidationMessage('✅ Se abrió Telegram. Por favor, pega el mensaje en el chat y envía.');
        } else {
          showValidationMessage('✅ Se abrió el medio de contacto. Por favor completa tu mensaje.');
        }
      }, 500);
    }

    // Mostrar mensaje de validación
    function showValidationMessage(message) {
      const validationEl = document.getElementById('paquete-validation');
      if (validationEl) {
        validationEl.textContent = message;
        validationEl.classList.add('show');
        
        setTimeout(() => {
          validationEl.classList.remove('show');
        }, 5000);
      }
    }

    // Inicializar estado
    updateSummary();
    updateButtonsState();
  }

  // Ejecutar cuando el DOM está listo
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initModal);
  } else {
    initModal();
  }
})();
