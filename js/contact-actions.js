document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  // ===== CONFIGURACIÓN =====
  const CONFIG = {
    whatsappPhone: '34632367168',
    email: 'pacozom@hotmail.com',
    telegramGroup: 'https://t.me/+73RwEETHmWkyNzI0'
  };

  // ===== UTILIDADES =====

  /**
   * Construye un mensaje de contacto basado en el contexto
   */
  function buildMessage(context = {}) {
    let message = '';

    if (context.packageMessage) {
      // Si es un mensaje de paquete (especial)
      return context.packageMessage;
    }

    if (context.courseName) {
      message = `Hola Paco, me interesa el curso: ${context.courseName}\n`;
    } else if (context.service) {
      message = `Hola Paco, quiero información sobre: ${context.service}\n`;
    } else {
      message = 'Hola Paco, me interesa conocer más sobre tus servicios\n';
    }

    if (context.details && context.details.trim()) {
      message += `\nDetalles: ${context.details}`;
    }

    message += '\n\n¿Podemos hablar? Gracias.';

    return message;
  }

  /**
   * Abre contacto por WhatsApp
   */
  function openWhatsApp(message) {
    try {
      const encoded = encodeURIComponent(message);
      const url = `https://wa.me/${CONFIG.whatsappPhone}?text=${encoded}`;
      window.open(url, '_blank', 'noopener,noreferrer');
      console.log('💬 WhatsApp action executed');
      return true;
    } catch (err) {
      console.error('Error opening WhatsApp', err);
      alert('No se pudo abrir WhatsApp. Intenta nuevamente.');
      return false;
    }
  }

  /**
   * Abre contacto por Email
   */
  function openEmail(message, subject = 'Consulta desde web Pacozom') {
    try {
      // Codificar mensaje y asunto
      const encodedMessage = encodeURIComponent(message);
      const encodedSubject = encodeURIComponent(subject);
      
      // Construir URL de mailto
      const url = `mailto:${CONFIG.email}?subject=${encodedSubject}&body=${encodedMessage}`;
      
      // Usar window.location.href para garantizar apertura
      window.location.href = url;
      
      // Pequeño delay para permitir que se abra el cliente de email
      setTimeout(() => {
        console.log('📧 Email action executed');
      }, 100);
      
      return true;
    } catch (err) {
      console.error('Error opening Email', err);
      alert('No se pudo abrir el cliente de email. Intenta nuevamente.');
      return false;
    }
  }

  /**
   * Abre contacto por Telegram - Contacto privado directo
   */
  function openTelegram(message) {
    // Usar tu usuario de telegram directamente
    const username = 'Pacozom'; // @Pacozom
    // Telegram no deja el texto escrito en un chat personal: lo copiamos para pegarlo
    try { if (message && navigator.clipboard) navigator.clipboard.writeText(message).catch(function () {}); } catch (e) {}
    const url = `https://t.me/${username}`;
    try {
      window.open(url, '_blank', 'noopener,noreferrer');
      return true;
    } catch (err) {
      console.error('Error opening Telegram', err);
      return false;
    }
  }

  /**
   * Cierra todos los modales abiertos
   */
  function closeAllModals() {
    // Cerrar backdrops
    document.querySelectorAll('.contact-modal-backdrop, .course-modal-backdrop, .paquete-modal-backdrop, .collab-modal-backdrop').forEach(el => {
      el.classList.add('contact-modal-hidden', 'collab-modal-hidden', 'paquete-modal-hidden');
      el.setAttribute('aria-hidden', 'true');
    });

    // Cerrar containers
    document.querySelectorAll('.contact-modal-container, .course-modal-container, .paquete-modal-container, .collab-modal-container').forEach(el => {
      el.classList.add('contact-modal-hidden', 'collab-modal-hidden', 'paquete-modal-hidden');
      el.setAttribute('aria-hidden', 'true');
    });

    // Restaurar scroll
    document.body.style.overflow = 'auto';
  }

  /**
   * Realiza acción de contacto
   */
  function handleContactAction(method, context = {}) {
    const message = buildMessage(context);
    let success = false;

    switch (method) {
      case 'whatsapp':
        success = openWhatsApp(message);
        break;
      case 'email':
        success = openEmail(message, context.subject);
        break;
      case 'telegram':
        success = openTelegram(message);
        break;
      default:
        console.warn('Unknown contact method:', method);
        return;
    }

    if (success) {
      closeAllModals();
    }
  }

  /**
   * Extrae información del contexto del botón clickeado
   */
  function extractContext(button) {
    const context = {};

    // Obtener método de contacto
    const method = button.getAttribute('data-course-method') ||
                   button.getAttribute('data-contact-method') ||
                   button.getAttribute('data-contact-pack-method') ||
                   button.getAttribute('data-send-method') ||
                   button.getAttribute('data-collab-method');

    // Obtener ID del curso
    const courseKey = button.getAttribute('data-course') || button.getAttribute('data-course-key');

    // Obtener nombre del curso desde el modal o atributo
    if (courseKey) {
      // Buscar el título en el modal correspondiente
      const modalTitle = document.querySelector(`#course-${courseKey}-modal h2`) ||
                        document.querySelector(`#course-${courseKey}-modal .course-modal-header h2`);
      if (modalTitle) {
        context.courseName = modalTitle.textContent.trim();
      }
    }

    // Obtener servicio si existe (del modal de contacto directo)
    const contactService = document.getElementById('contact-service');
    if (contactService && contactService.value) {
      context.service = contactService.options[contactService.selectedIndex].text;
    }

    // Obtener detalles si existen
    const detailsEl = document.getElementById('contact-details');
    if (detailsEl && detailsEl.value) {
      context.details = detailsEl.value.trim();
    }

    // Para colaboraciones
    const collabType = document.getElementById('collab-type');
    if (collabType && collabType.value) {
      context.service = `Colaboración: ${collabType.options[collabType.selectedIndex].text}`;
    }

    const collabDetails = document.getElementById('collab-details');
    if (collabDetails && collabDetails.value) {
      context.details = collabDetails.value.trim();
    }

    // Para pack de cursos
    const packageMsg = button.getAttribute('data-package-message');
    if (packageMsg) {
      context.packageMessage = packageMsg;
    }

    return { method, context };
  }

  // ===== EVENT LISTENERS =====

  /**
   * Delegador de eventos para todos los botones de contacto
   */
  document.addEventListener('click', function (e) {
    // Buscar si el botón clickeado tiene alguno de los atributos de contacto
    const btn = e.target.closest(
      '[data-course-method],' +
      '[data-contact-method],' +
      '[data-contact-pack-method],' +
      '[data-send-method],' +
      '[data-collab-method]'
    );

    if (!btn) return;

    e.preventDefault();
    e.stopPropagation();

    console.log('📍 Botón de contacto clickeado:', btn);

    const { method, context } = extractContext(btn);

    if (!method) {
      console.warn('⚠️ No contact method found on button', btn);
      return;
    }

    console.log('🔄 Procesando método:', method, 'Contexto:', context);
    handleContactAction(method, context);
  }, true); // Usar captura para garantizar que se capture antes que otros listeners

  console.log('✅ Contact actions system initialized successfully');
});
