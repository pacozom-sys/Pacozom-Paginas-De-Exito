/**
 * GESTOR DE CALCULADORA DE CONTACTO
 * Maneja el envío de presupuestos por WhatsApp, Email y Telegram
 */

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  // Configuración
  const CONFIG = {
    phone: '34632367168',
    email: 'pacozom@hotmail.com',
    telegramUser: 'Pacozom'
  };

  // Elementos
  const calcContactButtons = document.querySelectorAll('.calc-contact-btn');
  const totalElement = document.getElementById('total');

  if (!calcContactButtons.length || !totalElement) {
    console.warn('⚠️ Elementos de calculadora no encontrados');
    return;
  }

  /**
   * Verifica si hay servicios seleccionados
   */
  function hasServicesSelected() {
    // Checkboxes seleccionados
    const checkedCheckboxes = document.querySelectorAll('.pkg:checked');
    if (checkedCheckboxes.length > 0) {
      return true;
    }

    // Cantidades de inputs
    const quantityInputs = document.querySelectorAll('.qty');
    for (let input of quantityInputs) {
      if (input.value && parseInt(input.value) > 0) {
        return true;
      }
    }

    // Select de SEO
    const seoSelect = document.getElementById('seoSelect');
    if (seoSelect && seoSelect.value !== '0') {
      return true;
    }

    return false;
  }

  /**
   * Actualiza estado de botones (habilitados/deshabilitados)
   */
  function updateButtonsState() {
    const hasServices = hasServicesSelected();

    calcContactButtons.forEach(button => {
      if (hasServices) {
        button.removeAttribute('disabled');
      } else {
        button.setAttribute('disabled', 'disabled');
      }
    });
  }

  /**
   * Obtiene el presupuesto actual
   */
  function getCurrentBudget() {
    const totalText = totalElement.textContent.replace('€', '').trim();
    return (totalText || '0') + ' €';
  }

  /**
   * Obtiene los servicios seleccionados
   */
  function getSelectedServices() {
    const selectedServices = [];

    // Checkboxes seleccionados
    const checkedCheckboxes = document.querySelectorAll('.pkg:checked');
    checkedCheckboxes.forEach(checkbox => {
      selectedServices.push({
        name: checkbox.getAttribute('data-name'),
        price: checkbox.getAttribute('data-price')
      });
    });

    // Cantidades de inputs
    const quantityInputs = document.querySelectorAll('.qty');
    quantityInputs.forEach(input => {
      if (input.value && parseInt(input.value) > 0) {
        const unitPrice = input.getAttribute('data-unit-price');
        const name = input.getAttribute('data-name');
        const total = parseInt(input.value) * parseInt(unitPrice);
        selectedServices.push({
          name: `${name} (${input.value} x ${unitPrice} €)`,
          price: total
        });
      }
    });

    // Select de SEO
    const seoSelect = document.getElementById('seoSelect');
    if (seoSelect && seoSelect.value !== '0') {
      const selectedOption = seoSelect.options[seoSelect.selectedIndex].text;
      selectedServices.push({
        name: selectedOption,
        price: seoSelect.value
      });
    }

    return selectedServices;
  }

  /**
   * Construye el mensaje para enviar
   */
  function buildMessage() {
    const services = getSelectedServices();
    const total = getCurrentBudget();

    if (services.length === 0) {
      return '¡Hola Paco!\n\nMe gustaría recibir más información sobre tus servicios.\n\nGracias.';
    }

    let message = '¡Hola Paco! 👋\n\n';
    message += 'Me interesa el siguiente presupuesto:\n\n';

    services.forEach((service, index) => {
      message += `${index + 1}. ${service.name} — ${service.price} €\n`;
    });

    message += `\n💰 *Total estimado: ${total}*\n\n`;
    message += '¿Podemos hablar de los detalles?\n\nGracias.';

    return message;
  }

  /**
   * Valida antes de enviar
   */
  function validateAndSend(method) {
    if (!hasServicesSelected()) {
      alert('⚠️ Por favor, selecciona al menos un servicio antes de enviar.');
      return false;
    }
    return true;
  }

  /**
   * Envía por WhatsApp
   */
  function sendWhatsApp() {
    if (!validateAndSend('whatsapp')) return;

    const message = buildMessage();
    const encoded = encodeURIComponent(message);
    const url = `https://wa.me/${CONFIG.phone}?text=${encoded}`;

    try {
      window.open(url, '_blank', 'noopener,noreferrer');
      console.log('✅ WhatsApp enviado');
    } catch (err) {
      console.error('Error en WhatsApp:', err);
      alert('No se pudo abrir WhatsApp. Intenta nuevamente.');
    }
  }

  /**
   * Envía por Email
   */
  function sendEmail() {
    if (!validateAndSend('email')) return;

    const message = buildMessage();
    const services = getSelectedServices();
    const total = getCurrentBudget();

    let subject = 'Presupuesto personalizado - Servicios Pacozom';
    if (services.length > 0) {
      subject = `Presupuesto: ${services.map(s => s.name).slice(0, 2).join(', ')}...`;
    }

    const body = message;
    const encodedSubject = encodeURIComponent(subject);
    const encodedBody = encodeURIComponent(body);

    try {
      window.location.href = `mailto:${CONFIG.email}?subject=${encodedSubject}&body=${encodedBody}`;
      console.log('✅ Email enviado');
    } catch (err) {
      console.error('Error en Email:', err);
      alert('No se pudo abrir el cliente de email.');
    }
  }

  /**
   * Envía por Telegram
   */
  function sendTelegram() {
    if (!validateAndSend('telegram')) return;

    // Telegram no permite dejar el texto escrito en un chat personal:
    // copiamos el presupuesto para que el cliente solo tenga que pegarlo.
    const message = buildMessage();
    const url = `https://t.me/${CONFIG.telegramUser}`;
    try { if (navigator.clipboard) navigator.clipboard.writeText(message).catch(function () {}); } catch (e) {}
    const note = document.getElementById('calc-telegram-note');
    if (note) note.textContent = '✅ Presupuesto copiado. Pégalo en el chat de Telegram que se acaba de abrir.';

    try {
      window.open(url, '_blank', 'noopener,noreferrer');
      console.log('✅ Telegram enviado');
    } catch (err) {
      console.error('Error en Telegram:', err);
      alert('No se pudo abrir Telegram. Intenta nuevamente.');
    }
  }

  /**
   * Manejador de clicks en botones
   */
  calcContactButtons.forEach(button => {
    button.addEventListener('click', function (e) {
      e.preventDefault();

      const method = this.getAttribute('data-method');

      switch (method) {
        case 'whatsapp':
          sendWhatsApp();
          break;
        case 'email':
          sendEmail();
          break;
        case 'telegram':
          sendTelegram();
          break;
        default:
          console.warn('Método desconocido:', method);
      }
    });
  });

  /**
   * Monitorea cambios en la calculadora para actualizar estado de botones
   */
  const checkboxes = document.querySelectorAll('.pkg');
  const quantityInputs = document.querySelectorAll('.qty');
  const seoSelect = document.getElementById('seoSelect');

  checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', updateButtonsState);
  });

  quantityInputs.forEach(input => {
    input.addEventListener('change', updateButtonsState);
    input.addEventListener('input', updateButtonsState);
  });

  if (seoSelect) {
    seoSelect.addEventListener('change', updateButtonsState);
  }

  // Estado inicial
  updateButtonsState();

  console.log('✅ Sistema de calculadora de contacto inicializado con validación');
});
