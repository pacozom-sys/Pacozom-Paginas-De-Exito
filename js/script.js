document.addEventListener('DOMContentLoaded', function () {

  // Evitar inicialización múltiple (protección contra inclusiones duplicadas)
  if (window.pacozomMenu && window.pacozomMenu.__initialized) {
    console.warn('⚠️ pacozomMenu ya inicializado — abortando segunda inicialización');
    return;
  }

  // ===================================================================
  // MENÚ RESPONSIVE - SIMPLICIDAD ABSOLUTA
  // ===================================================================

  console.log('✅ DOMContentLoaded disparado');
  console.log('📍 URL actual:', window.location.pathname);

  const menuToggleBtn = document.querySelector('.menu-toggle-btn');
  const mainMenu = document.querySelector('.main-menu');
  const menuOverlay = document.querySelector('.menu-overlay');
  const menuCloseBtn = document.querySelector('.menu-close');
  const submenuTriggers = document.querySelectorAll('.submenu-trigger');

  console.log('🔍 Elementos encontrados:', {
    menuToggleBtn: !!menuToggleBtn,
    mainMenu: !!mainMenu,
    menuOverlay: !!menuOverlay,
    menuCloseBtn: !!menuCloseBtn,
    submenuTriggers: submenuTriggers.length
  });

  // Validar que los elementos existan (no abortar: usar fallback por delegación)
  if (!menuToggleBtn || !mainMenu) {
    console.error('❌ Aviso: Elementos del menú no encontrados. Se aplicará fallback por delegación.');
  }

  // Validar estilos computados
  const toggleBtnStyles = window.getComputedStyle(menuToggleBtn);
  const mainMenuStyles = window.getComputedStyle(mainMenu);
  console.log('🎨 Estilos computados:', {
    toggleBtnDisplay: toggleBtnStyles.display,
    toggleBtnPointerEvents: toggleBtnStyles.pointerEvents,
    mainMenuDisplay: mainMenuStyles.display,
    mainMenuPointerEvents: mainMenuStyles.pointerEvents
  });

  let menuOpen = false;
  let lastInteractionWasTouch = 0; // timestamp para evitar doble disparo (touch -> click)

  // FUNCIONES
  function toggleMenu() {
    menuOpen = !menuOpen;
    console.log('🔄 Toggle menú:', menuOpen);
    
    if (menuOpen) {
      mainMenu.classList.add('menu-open');
      if (menuToggleBtn) menuToggleBtn.classList.add('active');
      if (mainMenu) mainMenu.setAttribute('aria-hidden', 'false');
      if (menuToggleBtn) menuToggleBtn.setAttribute('aria-expanded', 'true');
      if (menuOverlay) menuOverlay.classList.add('menu-open');

      // Accesibilidad: llevar foco al primer elemento del menú y activar bloqueo de tabulación
      setTimeout(function(){
        var firstFocusable = mainMenu.querySelector('button, a, [tabindex]:not([tabindex="-1"])');
        if (firstFocusable) firstFocusable.focus();
      }, 50);
      document.addEventListener('keydown', trapFocus);
    } else {
      mainMenu.classList.remove('menu-open');
      if (menuToggleBtn) menuToggleBtn.classList.remove('active');
      if (mainMenu) mainMenu.setAttribute('aria-hidden', 'true');
      if (menuToggleBtn) menuToggleBtn.setAttribute('aria-expanded', 'false');
      if (menuOverlay) menuOverlay.classList.remove('menu-open');

      // Devolver foco al botón que abrió el menú y remover bloqueo
      if (menuToggleBtn) menuToggleBtn.focus();
      document.removeEventListener('keydown', trapFocus);
    }
  }

  function closeMenu() {
    menuOpen = false;
    console.log('❌ Cerrando menú');
    mainMenu.classList.remove('menu-open');
    if (menuToggleBtn) menuToggleBtn.classList.remove('active');
    if (menuOverlay) menuOverlay.classList.remove('menu-open');
    // Cerrar todos los submenús
    document.querySelectorAll('.submenu.submenu-open').forEach(sm => {
      sm.classList.remove('submenu-open');
      const btn = sm.previousElementSibling;
      if (btn && btn.classList.contains('submenu-trigger')) {
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  function toggleSubmenu(btn) {
    const submenu = btn.nextElementSibling;
    if (submenu && submenu.classList.contains('submenu')) {
      const isOpen = submenu.classList.contains('submenu-open');
      console.log('🔽 Submenú:', isOpen ? 'cerrando' : 'abriendo');
      submenu.classList.toggle('submenu-open');
      btn.setAttribute('aria-expanded', String(!isOpen));
    }
  }

  // EVENT LISTENERS - MENÚ - EDGE MOBILE COMPATIBLE
  function addMenuAction(element, action) {
    if (!element) return;
    let touchInProgress = false;

    // Para dispositivos táctiles
    element.addEventListener('touchstart', function(e) {
      touchInProgress = true;
    }, {passive: true});

    element.addEventListener('touchend', function(e) {
      if (touchInProgress) {
        e.preventDefault();
        e.stopPropagation();
        touchInProgress = false;
        action(e);
      }
    }, {passive: false});

    element.addEventListener('touchcancel', function(e) {
      touchInProgress = false;
    }, {passive: true});

    // Para mouse/teclado (ignorar si acaba de haber touch)
    element.addEventListener('click', function(e) {
      if (!touchInProgress) {
        action(e);
      }
    }, {passive: false});
  }

  if (menuToggleBtn) {
    addMenuAction(menuToggleBtn, function(e) {
      console.log('🔲 MENÚ TOGGLE');
      e.preventDefault();
      e.stopPropagation();
      toggleMenu();
    });
    console.log('✅ Event listeners registrados en menu-toggle-btn');
  } else {
    console.error('❌ menu-toggle-btn no encontrado');
  }

  if (menuCloseBtn) {
    addMenuAction(menuCloseBtn, function(e) {
      console.log('❌ CERRAR MENÚ');
      e.preventDefault();
      e.stopPropagation();
      closeMenu();
    });
    console.log('✅ Event listeners registrados en menu-close-btn');
  }

  if (submenuTriggers.length > 0) {
    submenuTriggers.forEach((btn, idx) => {
      addMenuAction(btn, function(e) {
        console.log('🔽 SUBMENÚ #' + idx);
        e.preventDefault();
        e.stopPropagation();
        toggleSubmenu(btn);
      });
    });
    console.log('✅ Event listeners registrados en ' + submenuTriggers.length + ' submenu-triggers');
  }

  if (menuOverlay) {
    addMenuAction(menuOverlay, function(e) {
      console.log('🔘 OVERLAY');
      e.preventDefault();
      e.stopPropagation();
      closeMenu();
    });
    console.log('✅ Event listeners registrados en menu-overlay');
  }

  // FALLBACK: delegación de eventos si no se encuentran los botones directos
  if (!menuToggleBtn || !menuCloseBtn || submenuTriggers.length === 0) {
    document.addEventListener('click', function(e){
      const mbtn = e.target.closest && e.target.closest('.menu-toggle-btn');
      if (mbtn) {
        e.preventDefault(); e.stopPropagation(); toggleMenu(); return;
      }
      const sbtn = e.target.closest && e.target.closest('.submenu-trigger');
      if (sbtn) {
        e.preventDefault(); e.stopPropagation(); toggleSubmenu(sbtn); return;
      }
      const close = e.target.closest && e.target.closest('.menu-close, .menu-overlay');
      if (close) {
        e.preventDefault(); e.stopPropagation(); closeMenu(); return;
      }
    }, {passive: false});
    console.log('⚠️ Fallback de delegación de eventos registrado para el menú');
  }

  // ESC PARA CERRAR
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && menuOpen) {
      console.log('🔓 ESC presionado');
      closeMenu();
    }
  });

  // Enfoque: bloqueo simple de tabulación dentro del menú cuando está abierto
  function trapFocus(e) {
    if (!menuOpen) return;
    if (e.key !== 'Tab') return;
    var focusable = Array.prototype.slice.call(mainMenu.querySelectorAll('button, a, [tabindex]:not([tabindex="-1"])'))
      .filter(function(el){ return !el.hasAttribute('disabled') && el.offsetParent !== null; });
    if (!focusable.length) return;
    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  // Exponer API global para que otros scripts (modales) cierren/consulten el estado del menú
  window.pacozomMenu = {
    closeMenu: closeMenu,
    toggleMenu: toggleMenu,
    isOpen: function(){ return menuOpen; },
    __initialized: true
  };
  // Escuchar evento personalizado para cerrar menú (compatibilidad)
  document.addEventListener('pacozom:closeMenu', function(){ closeMenu(); });
  console.log('🔌 pacozomMenu API expuesta en window.pacozomMenu');

  console.log('✅ Script de menú inicializado completamente');

  var swiper = new Swiper('.swiper-container', {
    effect: 'slide',
    loop: true,
    autoplay: {
      delay: 4500,
      disableOnInteraction: false,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    keyboard: {
      enabled: true,
      onlyInViewport: true,
    },
    a11y: {
      enabled: true,
      prevSlideMessage: 'Slide anterior',
      nextSlideMessage: 'Siguiente slide',
      paginationBulletMessage: 'Ir al slide {{index}}',
    },
    slidesPerView: 1,
    spaceBetween: 12,
    autoHeight: true,
  });

  // Pausar carrusel al pasar el ratón y reanudar al salir
  var swiperContainer = document.querySelector('.swiper-container');
  if(swiperContainer){
    swiperContainer.addEventListener('mouseenter', function(){
      swiper.autoplay.stop();
    });
    swiperContainer.addEventListener('mouseleave', function(){
      swiper.autoplay.start();
    });
  }

  // Inicialización de Swiper para el carrusel de reseñas (efecto fade/desvanecer)
  var reviewsSwiper = new Swiper('.reviews-swiper-container', {
    effect: 'fade',
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    navigation: {
      nextEl: '.reviews-next',
      prevEl: '.reviews-prev',
    },
    pagination: {
      el: '.reviews-pagination',
      clickable: true,
    },
    keyboard: {
      enabled: true,
      onlyInViewport: true,
    },
    a11y: {
      enabled: true,
      prevSlideMessage: 'Reseña anterior',
      nextSlideMessage: 'Siguiente reseña',
      paginationBulletMessage: 'Ir a reseña {{index}}',
    },
    slidesPerView: 1,
    spaceBetween: 0,
    fadeEffect: {
      crossFade: true,
    },
  });

  // Inicialización de Swiper para el carrusel de mentoría
  var mentoriaSwiper = new Swiper('.mentoria-swiper-container', {
    effect: 'slide',
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    navigation: {
      nextEl: '.mentoria-next',
      prevEl: '.mentoria-prev',
    },
    pagination: {
      el: '.mentoria-pagination',
      clickable: true,
      bulletActiveClass: 'swiper-pagination-bullet-active',
    },
    keyboard: {
      enabled: true,
      onlyInViewport: true,
    },
    a11y: {
      enabled: true,
      prevSlideMessage: 'Servicio anterior',
      nextSlideMessage: 'Siguiente servicio',
      paginationBulletMessage: 'Ir al servicio {{index}}',
    },
    slidesPerView: 1,
    spaceBetween: 12,
    autoHeight: true,
  });

  // Pausar carrusel de mentoría al pasar el ratón y reanudar al salir
  var mentoriaContainer = document.querySelector('.mentoria-swiper-container');
  if(mentoriaContainer){
    mentoriaContainer.addEventListener('mouseenter', function(){
      mentoriaSwiper.autoplay.stop();
    });
    mentoriaContainer.addEventListener('mouseleave', function(){
      mentoriaSwiper.autoplay.start();
    });
  }

  // Modal consulta rápida / WhatsApp
  var openBtn = document.getElementById('open-consulta');
  var modal = document.getElementById('consulta-modal');
  var closeBtn = document.getElementById('close-consulta');
  var cancelBtn = document.getElementById('cancel-consulta');
  var backdrop = document.getElementById('modal-backdrop');
  var form = document.getElementById('consulta-form');

  function showModal(){
    if(!modal) return;
    modal.hidden = false;
    modal.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
    var first = modal.querySelector('input, textarea, button');
    if(first) first.focus();
  }
  function hideModal(){
    if(!modal) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  }

  // Botón "Solicita una consulta gratis" - Abre Modal
  if(openBtn) openBtn.addEventListener('click', function(e){ 
    e.preventDefault();
    showModal();
  });
  
  // Abrir modal desde otros CTAs (sección About) - También abre Modal
  var openBtn2 = document.getElementById('open-consulta-2');
  if(openBtn2) openBtn2.addEventListener('click', function(e){ 
    e.preventDefault();
    showModal();
  });
  
  // Abrir modal desde CTA final (antes del footer)
  var openBtnFinal = document.getElementById('open-consulta-final');
  if(openBtnFinal) openBtnFinal.addEventListener('click', function(e){ 
    e.preventDefault();
    showModal();
  });
  
  // Abrir modal desde CTA de mentoría
  var openMentoriaBtn = document.getElementById('open-mentoria-consulta');
  if(openMentoriaBtn) openMentoriaBtn.addEventListener('click', function(e){ 
    e.preventDefault();
    showModal();
  });
  
  if(closeBtn) closeBtn.addEventListener('click', hideModal);
  if(cancelBtn) cancelBtn.addEventListener('click', hideModal);
  if(backdrop) backdrop.addEventListener('click', hideModal);


  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      // Recopilar datos del formulario
      var nombre = document.getElementById('nombre').value;
      var email = document.getElementById('email').value;
      var web = document.getElementById('web').value;
      var mensaje = document.getElementById('mensaje').value;
      
      // Construir mensaje para WhatsApp
      var whatsappNumber = '34632367168';
      var webText = web ? `Web/Tienda: ${web}\n` : '';
      var fullMessage = encodeURIComponent(
        'Hola Paco,\n\nMe gustaría solicitar una consulta gratuita.\n\n' +
        'Nombre: ' + nombre + '\n' +
        'Email: ' + email + '\n' +
        webText +
        'Objetivo: ' + mensaje
      );
      
      // Abrir WhatsApp
      window.open('https://wa.me/' + whatsappNumber + '?text=' + fullMessage, '_blank');
      
      // Mostrar feedback
      var feedback = document.getElementById('consulta-feedback');
      feedback.style.display = 'block';
      feedback.textContent = '¡Redirigiendo a WhatsApp! Abre la app o confirma el número.';
      
      setTimeout(hideModal, 1400);
    });
  }

  // Lightbox / imagen ampliada para el carrusel
  var imageModal = document.getElementById('image-modal');
  var imageModalBackdrop = document.getElementById('image-modal-backdrop');
  var imageModalImg = document.getElementById('image-modal-img');
  var imageModalCaption = document.getElementById('image-modal-caption');
  var imageModalClose = document.getElementById('image-modal-close');

  function showImageModal(src, caption){
    if(!imageModal) return;
    imageModalImg.src = src;
    imageModalImg.alt = caption || 'Imagen Pacozom';
    imageModalCaption.textContent = caption || '';
    imageModal.hidden = false;
    imageModal.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
    if(imageModalClose) imageModalClose.focus();
  }
  function hideImageModal(){
    if(!imageModal) return;
    imageModal.hidden = true;
    imageModal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
    imageModalImg.src = '';
    imageModalCaption.textContent = '';
  }

  // Abrir lightbox al hacer click sobre cualquier imagen del carrusel principal
  var carouselImages = document.querySelectorAll('.swiper-container .swiper-slide figure img');
  var imagesArray = Array.prototype.slice.call(carouselImages);
  var currentImageIndex = -1;

  function showByIndex(index){
    if(index < 0 || imagesArray.length === 0) return;
    var i = (index + imagesArray.length) % imagesArray.length; // wrap
    var el = imagesArray[i];
    var src = el.getAttribute('src');
    var fig = el.closest('figure');
    var caption = '';
    if(fig){
      var fc = fig.querySelector('figcaption');
      if(fc) caption = fc.textContent.trim();
    }
    currentImageIndex = i;
    showImageModal(src, caption);
  }

  imagesArray.forEach(function(img, idx){
    img.addEventListener('click', function(e){
      e.preventDefault();
      currentImageIndex = idx;
      var src = img.getAttribute('src');
      var fig = img.closest('figure');
      var caption = '';
      if(fig){
        var fc = fig.querySelector('figcaption');
        if(fc) caption = fc.textContent.trim();
      }
      showImageModal(src, caption);
    });
  });

  // Funciones para navegar entre imágenes en el lightbox
  function showNextImage(){ showByIndex(currentImageIndex + 1); }
  function showPrevImage(){ showByIndex(currentImageIndex - 1); }

  // Controles del modal
  var imageModalPrev = document.getElementById('image-modal-prev');
  var imageModalNext = document.getElementById('image-modal-next');
  if(imageModalPrev) imageModalPrev.addEventListener('click', function(e){ e.stopPropagation(); showPrevImage(); });
  if(imageModalNext) imageModalNext.addEventListener('click', function(e){ e.stopPropagation(); showNextImage(); });

  // Cerrar lightbox
  if(imageModalBackdrop) imageModalBackdrop.addEventListener('click', hideImageModal);
  if(imageModalClose) imageModalClose.addEventListener('click', hideImageModal);
  document.addEventListener('keydown', function(e){
    if(!imageModal) return;
    if(e.key === 'Escape') return hideImageModal();
    // Navegación por teclado cuando el lightbox está abierto
    if(imageModal.hidden === false){
      if(e.key === 'ArrowLeft') { e.preventDefault(); showPrevImage(); }
      if(e.key === 'ArrowRight') { e.preventDefault(); showNextImage(); }
    }
  });

  // Pausar/continuar autoplay del swiper cuando se abre/cierra el modal
  var originalShowImageModal = showImageModal;
  showImageModal = function(src, caption){
    // detener autoplay mientras el lightbox está abierto
    try{ swiper && swiper.autoplay && swiper.autoplay.stop(); }catch(e){}
    originalShowImageModal(src, caption);
  };
  var originalHideImageModal = hideImageModal;
  hideImageModal = function(){
    originalHideImageModal();
    try{ swiper && swiper.autoplay && swiper.autoplay.start(); }catch(e){}
  };

  // ===================================================================
  // CALCULADORA DE PRECIOS - FUNCIONALIDAD GLOBAL
  // ===================================================================
  
  const emailBtn = document.getElementById('emailBtn');
  const totalEl = document.getElementById('total');

  function formatMoney(n) {
    return Number(n).toLocaleString('es-ES') + ' €';
  }

  function updateTotal() {
    let total = 0;
    const lines = [];

    // paquetes (checkboxes)
    document.querySelectorAll('.pkg').forEach(chk => {
      if (chk.checked) {
        const price = Number(chk.dataset.price || 0);
        total += price;
        const name = chk.dataset.name || chk.parentNode.textContent.trim();
        lines.push(`${name} — ${formatMoney(price)}`);
      }
    });

    // cantidades (qty inputs)
    document.querySelectorAll('.qty').forEach(input => {
      const qty = Number(input.value || 0);
      const unit = Number(input.dataset.unitPrice || input.getAttribute('data-unit-price') || 0);
      if (qty > 0 && unit > 0) {
        const subtotal = qty * unit;
        total += subtotal;
        const name = input.dataset.name || 'Item';
        lines.push(`${name} x ${qty} — ${formatMoney(subtotal)}`);
      }
    });

    // SEO select
    const seo = document.getElementById('seoSelect');
    if (seo) {
      const seoPrice = Number(seo.value || 0);
      if (seoPrice > 0) {
        total += seoPrice;
        const label = seo.options[seo.selectedIndex].text;
        lines.push(`${label} — ${formatMoney(seoPrice)}`);
      }
    }

    if (totalEl) totalEl.textContent = formatMoney(total);

    // build mailto
    const subject = encodeURIComponent('Presupuesto Pacozom — ' + (totalEl ? totalEl.textContent : formatMoney(total)));
    const bodyLines = ['Hola,', '', 'Resumen de servicios seleccionados:', '', ...lines, '', `Total: ${totalEl ? totalEl.textContent : formatMoney(total)}`, '', 'Saludos,', 'Pacozom'];
    const body = encodeURIComponent(bodyLines.join('\n'));
    // Email a pacozom@hotmail.com
    if (emailBtn) emailBtn.setAttribute('href', `mailto:pacozom@hotmail.com?subject=${subject}&body=${body}`);
    // WhatsApp Business: crear un mensaje con formato atractivo (negritas y emojis)
    const whatsappBtn = document.getElementById('whatsappBtn');
    if (whatsappBtn) {
      // construir cuerpo con formato para WhatsApp (usar * para negrita)
      const waHeader = '*📌 Presupuesto Pacozom*\n';
      const waIntro = 'Hola Paco, te comparto una propuesta rápida:\n\n';
      const waItems = lines.length ? lines.map(l => `- ${l}`).join('\n') + '\n\n' : '';
      const waTotal = `*Total estimado: ${totalEl ? totalEl.textContent : formatMoney(total)}*\n\n`;
      const waFooter = '¿Te interesa? Podemos ajustar plazos y entregables. — Pacozom';
      const waFull = waHeader + waIntro + waItems + waTotal + waFooter;
      const waMsg = encodeURIComponent(waFull);
      whatsappBtn.setAttribute('href', `https://wa.me/34632367168?text=${waMsg}`);
    }
  }

  // eventos delegados
  document.addEventListener('change', function (e) {
    if (e.target.matches('.pkg') || e.target.matches('.qty') || e.target.matches('#seoSelect')) {
      updateTotal();
    }
  });

  // init calculadora
  if (document.querySelectorAll('.pkg, .qty, #seoSelect').length > 0) {
    updateTotal();
  }

  // ===================================================================
  // SISTEMA DE PESTAÑAS - PARA PRECIOS Y CALCULADORA
  // ===================================================================

  // Pestañas de calculadora
  const calcButtons = document.querySelectorAll('.tab-btn');
  const calcPanels = document.querySelectorAll('.tab-panel');
  calcButtons.forEach(btn => btn.addEventListener('click', () => {
    calcButtons.forEach(b=>{b.classList.remove('active'); b.setAttribute('aria-selected','false')});
    btn.classList.add('active'); btn.setAttribute('aria-selected','true');
    const tab = btn.dataset.tab;
    calcPanels.forEach(p=>{
      p.classList.toggle('hidden', p.dataset.panel !== tab);
    });
  }));

  // Pestañas de lista de precios
  const priceBtns = document.querySelectorAll('.price-tab-btn');
  const pricePanels = document.querySelectorAll('.price-tab-panel');
  priceBtns.forEach(btn => btn.addEventListener('click', () => {
    priceBtns.forEach(b=>{b.classList.remove('active'); b.setAttribute('aria-selected','false')});
    btn.classList.add('active'); btn.setAttribute('aria-selected','true');
    const tab = btn.dataset.tab;
    pricePanels.forEach(p=>{
      p.classList.toggle('hidden', p.dataset.panel !== tab);
    });
  }));

  // ===================================================================
  // COUNTDOWN TIMER - CUENTA ATRÁS PARA OFERTAS
  // ===================================================================
  
  function startCountdown() {
    const countdownEls = document.querySelectorAll('.countdown');
    if (countdownEls.length === 0) return;
    
    function getNextEndDate() {
      const now = new Date();
      const endDate = new Date(now.getTime() + (90 * 24 * 60 * 60 * 1000)); // 90 días = 3 meses
      return endDate;
    }
    
    let endDate = getNextEndDate();
    let intervalId;
    
    function update() {
      const now = new Date();
      let diff = endDate - now;
      
      // Si la cuenta atrás termina, reinicia automáticamente
      if (diff <= 0) {
        endDate = getNextEndDate();
        diff = endDate - now;
      }
      
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((diff % (1000 * 60)) / 1000);
      
      countdownEls.forEach(el => {
        const daysEl = el.querySelector('.cd-days');
        const hoursEl = el.querySelector('.cd-hours');
        const minsEl = el.querySelector('.cd-mins');
        const secsEl = el.querySelector('.cd-secs');
        
        if (daysEl) daysEl.textContent = days;
        if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
        if (minsEl) minsEl.textContent = String(mins).padStart(2, '0');
        if (secsEl) secsEl.textContent = String(secs).padStart(2, '0');
      });
    }
    
    update();
    intervalId = setInterval(update, 1000);
  }
  
  startCountdown();

});


// ===== Lightbox del carrusel: pulsar la foto para acercarla / alejarla =====
(function(){
  function init(){
    var modal = document.getElementById('image-modal');
    var img = document.getElementById('image-modal-img');
    if(!modal || !img) return;
    var pane = modal.querySelector('.image-modal-content');
    var drag = null, moved = false;

    function unzoom(){
      modal.classList.remove('is-zoomed', 'is-dragging');
      img.style.width = '';
      pane.scrollLeft = 0; pane.scrollTop = 0;
    }
    function zoomAt(clientX, clientY){
      var r = img.getBoundingClientRect();
      if(!r.width || !img.naturalWidth) return;
      // Tamaño real de la foto dibujada (object-fit: contain puede dejar márgenes dentro de la caja)
      var ratio = img.naturalWidth / img.naturalHeight;
      var dw = Math.min(r.width, r.height * ratio), dh = dw / ratio;
      var left = r.left + (r.width - dw) / 2, top = r.top + (r.height - dh) / 2;
      var rx = Math.min(1, Math.max(0, (clientX - left) / dw)), ry = Math.min(1, Math.max(0, (clientY - top) / dh));
      var w = Math.max(img.naturalWidth, dw * 2.5);
      modal.classList.add('is-zoomed');
      img.style.width = Math.round(w) + 'px';
      var h = w / ratio;
      pane.scrollLeft = rx * w - pane.clientWidth / 2;
      pane.scrollTop = ry * h - pane.clientHeight / 2;
    }

    img.addEventListener('click', function(e){
      e.stopPropagation();
      if(moved){ moved = false; return; }
      if(modal.classList.contains('is-zoomed')) unzoom(); else zoomAt(e.clientX, e.clientY);
    });

    // Arrastrar con el ratón para moverse por la foto ampliada (en móvil se mueve con el dedo)
    img.addEventListener('mousedown', function(e){
      if(!modal.classList.contains('is-zoomed') || e.button !== 0) return;
      e.preventDefault();
      drag = { x: e.clientX, y: e.clientY, l: pane.scrollLeft, t: pane.scrollTop };
      moved = false;
    });
    document.addEventListener('mousemove', function(e){
      if(!drag) return;
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if(Math.abs(dx) + Math.abs(dy) > 5){ moved = true; modal.classList.add('is-dragging'); }
      pane.scrollLeft = drag.l - dx; pane.scrollTop = drag.t - dy;
    });
    document.addEventListener('mouseup', function(){
      if(drag){ drag = null; modal.classList.remove('is-dragging'); }
    });

    // Volver al tamaño normal al cerrar o al cambiar de foto
    new MutationObserver(unzoom).observe(img, { attributes: true, attributeFilter: ['src'] });
    new MutationObserver(function(){ if(modal.hidden) unzoom(); }).observe(modal, { attributes: true, attributeFilter: ['hidden'] });
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();