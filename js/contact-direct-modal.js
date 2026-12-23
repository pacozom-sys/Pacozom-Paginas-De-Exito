/* ========================================
   MODAL DE CONTACTO DIRECTO - JAVASCRIPT
   Manejo de apertura, cierre e interacciones
   ======================================== */

document.addEventListener('DOMContentLoaded', function () {
  
  // ===== ELEMENTOS DEL DOM =====
  const backdrop = document.getElementById('contact-modal-backdrop');
  const container = document.getElementById('contact-modal-container');
  const closeBtn = document.getElementById('contact-modal-close');
  const openBtns = document.querySelectorAll('[data-open-contact-modal]');
  const optionBtns = document.querySelectorAll('.contact-option-btn');

  // Validar que existan los elementos esenciales
  if (!backdrop || !container) {
    console.warn('⚠️ Elementos del modal de contacto directo no encontrados. Se omitirá la inicialización en esta página.');
    // Pero registrar fallback por delegación para los botones que existan
    if (openBtns && openBtns.length > 0) {
      document.addEventListener('click', function(e){
        const btn = e.target.closest && e.target.closest('[data-open-contact-modal]');
        if (btn) {
          e.preventDefault(); e.stopPropagation();
          // Si no hay DOM para el modal, redirigir a WhatsApp como fallback
          const wa = 'https://wa.me/34632367168?text=' + encodeURIComponent('Hola Paco, quiero contactar directamente.');
          window.open(wa, '_blank');
        }
      });
    }
    return;
  }

  let selectedMethod = null;

  // ===== FUNCIONES =====

  /**
   * Rellena el modal según el botón disparador (data-contact-service)
   */
  function populateModalFromTrigger(trigger) {
    if (!trigger) return;
    const serviceKey = trigger.getAttribute('data-contact-service') || trigger.dataset.contactService;
    const titleEl = document.getElementById('contact-modal-title');
    const headerP = container.querySelector('.contact-modal-header p');
    const serviceSelect = document.getElementById('contact-service');

    if (serviceKey === 'vuelos-dron') {
      if (titleEl) titleEl.textContent = '🚁 Vuelos con Dron';
      if (headerP) headerP.textContent = 'Fotografía y vídeo aéreo profesional para inmuebles, eventos y seguimiento de obra. Pilotos certificados.';
      if (serviceSelect) {
        serviceSelect.innerHTML = `
          <option value="">-- Elige una opción --</option>
          <option value="fotos-aereas">📸 Fotos Aéreas</option>
          <option value="video-4k">🎥 Video 4K</option>
          <option value="inspeccion-obra">🏗️ Inspección de Obra</option>
          <option value="video-inmueble">🏠 Video de Inmueble</option>
          <option value="evento">🎉 Evento/Celebración</option>
          <option value="renders-terreno">🗺️ Renders / Mapas de Terreno</option>
          <option value="otro">💡 Otro (especificar en mensaje)</option>
        `;
      }
    } else if (serviceKey === 'impresion-3d') {
      if (titleEl) titleEl.textContent = '🖨️ Impresión 3D';
      if (headerP) headerP.textContent = 'Cuéntame qué quieres crear y te preparo el diseño y el presupuesto.';
      if (serviceSelect) {
        serviceSelect.innerHTML = `
          <option value="">-- Elige una opción --</option>
          <option value="letras-led">💡 Nombre con luz LED</option>
          <option value="nombre-decorativo">✨ Nombre decorativo</option>
          <option value="letrero-negocio">🏪 Letrero o logotipo para negocio</option>
          <option value="soporte-movil">📱 Soporte de móvil / amplificador</option>
          <option value="llaveros">🔑 Llaveros personalizados</option>
          <option value="hucha">🐷 Hucha</option>
          <option value="mascota">🐾 Figura de mi mascota</option>
          <option value="cruces">✝️ Cruces y recuerdos</option>
          <option value="filamentos">🎨 Comprar filamento</option>
          <option value="otro">💡 Otro (especificar en mensaje)</option>
        `;
      }
    } else if (serviceKey === 'detectores-metales') {
      if (titleEl) titleEl.textContent = '🧲 Detectores de metales';
      if (headerP) headerP.textContent = 'Cuéntame dónde quieres buscar y te digo qué detector te conviene.';
      if (serviceSelect) {
        serviceSelect.innerHTML = `
          <option value="">-- Elige una opción --</option>
          <option value="bm-vevor">🧲 Detector VEVOR con pantalla LCD</option>
          <option value="bm-ligero">🎒 Detector con pantalla LCD y pinpoint</option>
          <option value="bm-pointer">📍 Localizador GP-Pointer</option>
          <option value="bm-oro">🏞️ Caja de lavado de oro</option>
          <option value="bm-eagle">📡 Localizador Black Eagle 3D</option>
          <option value="bm-varillas">📡 Localizador de doble varilla</option>
          <option value="detector-pedido">📦 Pedir otro modelo</option>
          <option value="consejo">🎯 Que me aconsejes cuál elegir</option>
          <option value="otro">💡 Otro (especificar en mensaje)</option>
        `;
        // Si el botón viene de una ficha concreta, deja ese modelo ya elegido
        const detector = trigger.getAttribute('data-detector');
        if (detector) serviceSelect.value = detector;
      }
    } else if (serviceKey === 'vende-en-pacozom') {
      if (titleEl) titleEl.textContent = '🤝 Vende en Pacozom';
      if (headerP) headerP.textContent = 'Cuéntame qué vendes y dónde lo vendes ahora. Te respondo sin compromiso.';
      if (serviceSelect) {
        serviceSelect.innerHTML = `
          <option value="">-- Elige una opción --</option>
          <option value="vp-motor">🚗 Motor: coches, motos, recambios</option>
          <option value="vp-moda">👕 Moda y complementos</option>
          <option value="vp-videojuegos">🎮 Videojuegos y consolas</option>
          <option value="vp-movil">📱 Accesorios de móvil: carcasas, fundas…</option>
          <option value="vp-hogar">🛋️ Hogar, muebles y decoración</option>
          <option value="vp-deporte">🏋️ Deporte y aire libre</option>
          <option value="vp-mascotas">🐾 Mascotas</option>
          <option value="vp-jardin">🌱 Jardín y bricolaje</option>
          <option value="vp-joyeria">💎 Joyería y relojes</option>
          <option value="vp-juguetes">🧩 Juguetes</option>
          <option value="vp-cursos">🎓 Cursos y formación</option>
          <option value="vp-alimentacion">🧺 Alimentación</option>
          <option value="otro">💡 Otra categoría (especificar en mensaje)</option>
        `;
      }
    } else if (serviceKey === 'manual-corporativo') {
      if (titleEl) titleEl.textContent = '📘 Manual corporativo para tu marca';
      if (headerP) headerP.textContent = 'Cuéntame tu negocio y qué necesitas. Te respondo con una propuesta a tu medida.';
      if (serviceSelect) {
        serviceSelect.innerHTML = `
          <option value="">-- Elige una opción --</option>
          <option value="manual-completo">📘 Manual corporativo completo</option>
          <option value="logo-significado">🛡️ Logo y su significado</option>
          <option value="colores-tipografia">🎨 Colores y tipografías</option>
          <option value="cliente-tono">🎯 Cliente ideal y tono de voz</option>
          <option value="eslogan-storytelling">✍️ Eslogan y storytelling</option>
          <option value="revisar-manual">🔍 Revisar el manual que ya tengo</option>
          <option value="otro">💡 Otro (especificar en mensaje)</option>
        `;
      }
    } else {
      // Restaurar texto genérico si proviene de otra sección
      if (titleEl) titleEl.textContent = '¿Cómo puedo ayudarte?';
      if (headerP) headerP.textContent = 'Cuéntame primero en qué puedo ayudarte, luego elige tu método de contacto preferido';
      if (serviceSelect) {
        // Restaurar las opciones por defecto (respetando lo que ya existía)
        serviceSelect.innerHTML = `
          <option value="">-- Elige una opción --</option>
          <option value="tienda-online">🛒 Tienda Online</option>
          <option value="marketing-digital">📱 Marketing Digital</option>
          <option value="mentoria">🎓 Mentoría y Consultoría</option>
          <option value="cursos">📚 Cursos y Formación</option>
          <option value="branding">🎨 Branding y Diseño</option>
          <option value="seo">🔍 SEO y Posicionamiento</option>
          <option value="redes-sociales">📲 Redes Sociales</option>
          <option value="otro">💡 Otro (especificar en mensaje)</option>
        `;
      }
    }
  }

  /**
   * Abre el modal
   */
  function openModal() {
    backdrop.classList.remove('contact-modal-hidden');
    container.classList.remove('contact-modal-hidden');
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
    
    // Focus en el campo de servicio si existe, sino en el primer botón
    const serviceSelect = document.getElementById('contact-service');
    if (serviceSelect) {
      setTimeout(() => serviceSelect.focus(), 100);
    } else if (optionBtns.length > 0) {
      setTimeout(() => optionBtns[0].focus(), 100);
    }
  }

  /**
   * Cierra el modal
   */
  function closeModal() {
    backdrop.classList.add('contact-modal-hidden');
    container.classList.add('contact-modal-hidden');
    backdrop.setAttribute('aria-hidden', 'true');
    container.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = 'auto';
    resetSelection();
  }

  /**
   * Resetea la selección y el formulario
   */
  function resetSelection() {
    selectedMethod = null;
    optionBtns.forEach(btn => btn.classList.remove('active'));
    
    // Resetear formulario
    const serviceSelect = document.getElementById('contact-service');
    const detailsTextarea = document.getElementById('contact-details');
    const charCount = document.getElementById('char-count');
    const validationMsg = document.getElementById('contact-validation-msg');
    
    if (serviceSelect) serviceSelect.value = '';
    if (detailsTextarea) detailsTextarea.value = '';
    if (charCount) charCount.textContent = '0';
    if (validationMsg) {
      validationMsg.textContent = '';
      validationMsg.className = 'contact-validation-msg';
    }
  }

  /**
   * Ejecuta la acción según el método de contacto
   */
  function executeContact(method) {
    const serviceSelect = document.getElementById('contact-service');
    const detailsTextarea = document.getElementById('contact-details');
    const validationMsg = document.getElementById('contact-validation-msg');
    
    const phoneNumber = '34632367168'; // Sin +
    const email = 'pacozom@hotmail.com';
    const telegramUser = 'Pacozom';
    
    // Obtener el servicio seleccionado (puede estar vacío)
    let serviceName = 'Consulta general';
    if (serviceSelect && serviceSelect.value !== '') {
      // Limpiar emojis del texto del option seleccionado
      serviceName = serviceSelect.options[serviceSelect.selectedIndex].text
        .replace(/[🛒📱🎓💡🏷️🔍📸🎥🏗️🏠🎉]/g, '')
        .trim();
    }
    
    const details = detailsTextarea ? detailsTextarea.value.trim() : '';
    
    // Construir mensaje mejorado
    let message = `Hola Paco, me gustaría conectar contigo.\n\n📌 Servicio: ${serviceName}`;
    if (details) {
      message += `\n💬 Detalles: ${details}`;
    }
    message += '\n\n¿Podemos conversar? Gracias.';
    
    let encodedMsg = encodeURIComponent(message);
    let url = '';

    switch (method) {
      case 'whatsapp':
        url = `https://wa.me/${phoneNumber}?text=${encodedMsg}`;
        break;
      case 'email':
        const subject = encodeURIComponent('Solicitud de contacto - ' + serviceName);
        const body = encodeURIComponent(message);
        url = `mailto:${email}?subject=${subject}&body=${body}`;
        break;
      case 'telegram':
        // Chat directo con Paco (@Pacozom). Telegram no deja el texto escrito: lo copiamos para pegarlo.
        url = `https://t.me/${telegramUser}`;
        try { if (navigator.clipboard) navigator.clipboard.writeText(message).catch(function () {}); } catch (e) {}
        break;
    }

    if (url) {
      // Mostrar mensaje de éxito
      if (validationMsg) {
        validationMsg.textContent = method === 'telegram'
          ? '✅ Mensaje copiado: pégalo en el chat de Telegram que se acaba de abrir.'
          : '✅ Abriendo ' + method.toUpperCase() + '...';
        validationMsg.className = 'contact-validation-msg success';
      }

      console.log('Contact direct ->', method, url);
      try {
        const w = window.open(url, '_blank', 'noopener,noreferrer');
        if (!w) {
          console.warn('window.open blocked, fallback to location.href');
          window.location.href = url;
        }
      } catch (err) {
        console.error('Error opening URL', err);
        window.location.href = url;
      }

      // Cierra el modal tras enviar
      setTimeout(() => closeModal(), 500);
    }
  }

  // ===== EVENT LISTENERS =====

  // Actualizar contador de caracteres
  const detailsTextarea = document.getElementById('contact-details');
  if (detailsTextarea) {
    detailsTextarea.addEventListener('input', function () {
      const charCount = document.getElementById('char-count');
      const currentLength = this.value.length;
      
      if (charCount) {
        charCount.textContent = currentLength;
      }
      
      // Cambiar color según cantidad de caracteres
      if (currentLength >= 190) {
        this.classList.add('near-limit');
        this.classList.add('at-limit');
      } else if (currentLength >= 150) {
        this.classList.add('near-limit');
        this.classList.remove('at-limit');
      } else {
        this.classList.remove('near-limit');
        this.classList.remove('at-limit');
      }
    });
  }

  // Abrir modal al hacer click en los botones
  if (openBtns && openBtns.length > 0) {
    openBtns.forEach(btn => {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        // Si el trigger pide un servicio concreto, rellenar el modal antes de abrir
        populateModalFromTrigger(btn);
        openModal();
      });
    });
  }

  // Cerrar modal (si existe el botón/backdrop)
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (backdrop) backdrop.addEventListener('click', closeModal);

  // Seleccionar opción de contacto
  optionBtns.forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();

      const method = this.getAttribute('data-contact-method');
      
      // Toggle active state
      optionBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      selectedMethod = method;

      // Ejecutar contacto inmediatamente
      setTimeout(() => executeContact(method), 300);
    });

    // Soporte para navegación por teclado
    btn.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.click();
      }
    });
  });

  // Cerrar con tecla Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (!backdrop.classList.contains('contact-modal-hidden')) {
        closeModal();
      }
    }
  });

  // Cerrar modal si se hace click fuera del contenedor (en el backdrop)
  // Pero no interferir con clics en elementos del modal
  container.addEventListener('click', function (e) {
    e.stopPropagation();
  });

  // Soporte para dispositivos táctiles
  let touchStartX = 0;
  container.addEventListener('touchstart', function (e) {
    touchStartX = e.touches[0].clientX;
  });

  container.addEventListener('touchend', function (e) {
    const touchEndX = e.changedTouches[0].clientX;
    // Si desliza más de 100px hacia la izquierda, cierra
    if (touchStartX - touchEndX > 100) {
      closeModal();
    }
  });

  // Prevenir scroll del body cuando el modal está abierto
  window.addEventListener('scroll', function () {
    if (!backdrop.classList.contains('contact-modal-hidden')) {
      window.scrollTo(0, 0);
    }
  });
});
