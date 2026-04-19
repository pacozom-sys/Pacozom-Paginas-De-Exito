// JS ligero para galería de vídeos, lightbox, presupuesto y formulario
+(function(){
  'use strict';

  // Helpers
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));

  // ========== VIDEO MODAL ==========
  const videoTiles = $$('.prefab-video');
  const videoModal = $('#video-modal');
  const videoModalContent = $('#video-modal-content');
  const videoModalClose = $('#video-modal-close');

  function openVideo(videoId){
    videoModal.setAttribute('aria-hidden','false');
    const src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
    videoModalContent.innerHTML = `<iframe src="${src}" title="Video demo" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    document.body.style.overflow = 'hidden';
    videoModalClose.focus();
  }

  function closeVideo(){
    videoModal.setAttribute('aria-hidden','true');
    videoModalContent.innerHTML = '';
    document.body.style.overflow = '';
  }

  videoTiles.forEach(tile => {
    tile.addEventListener('click', ()=> openVideo(tile.dataset.videoId));
    tile.addEventListener('keydown', (e)=>{ if(e.key==='Enter' || e.key===' ') { e.preventDefault(); openVideo(tile.dataset.videoId); } });
  });

  videoModalClose && videoModalClose.addEventListener('click', closeVideo);
  videoModal.addEventListener('click', (e)=>{ if(e.target === videoModal) closeVideo(); });
  document.addEventListener('keydown', (e)=>{ if(e.key==='Escape' && videoModal.getAttribute('aria-hidden')==='false') closeVideo(); });

  // ========== LIGHTBOX MODAL ==========
  let galleryItems = [];
  const lightboxModal = $('#lightbox-modal');
  const lightboxImage = $('#lightbox-image');
  const lightboxClose = $('#lightbox-close');
  const lightboxPrev = $('#lightbox-prev');
  const lightboxNext = $('#lightbox-next');
  const lightboxCurrent = $('#lightbox-current');
  const lightboxTotal = $('#lightbox-total');
  let currentImageIndex = 0;
  let imagesSrc = [];

  function initLightbox(){
    // gather only visible images (from panels not hidden)
    galleryItems = Array.from(document.querySelectorAll('.prefab-panel:not([hidden]) .prefab-gallery__item img'));
    imagesSrc = galleryItems.map(img => img.src);
    lightboxTotal.textContent = imagesSrc.length;
    bindGalleryEvents();
  }

  function bindGalleryEvents(){
    galleryItems.forEach((img, idx) => {
      img.style.cursor = 'pointer';
      if (!img.dataset.lbBound) {
        img.addEventListener('click', () => openLightbox(idx));
        img.dataset.lbBound = '1';
      }
    });
  }

  // Move images from Planos to Casas automatically, keeping the first Plano image as copy in both
  function promotePlanosImages(){
    const planosGrid = document.querySelector('#panel-planos .prefab-gallery__grid');
    const casasGrid = document.querySelector('#panel-casas .prefab-gallery__grid');
    if(!planosGrid || !casasGrid) return;
    // Ensure all images in planos and casas have no overlays (keep them clean)
    Array.from(planosGrid.querySelectorAll('.prefab-gallery__item')).forEach(fig=>{
      const ov = fig.querySelector('.image-action'); if(ov) ov.remove();
    });
    Array.from(casasGrid.querySelectorAll('.prefab-gallery__item')).forEach(fig=>{
      const ov = fig.querySelector('.image-action'); if(ov) ov.remove();
    });
    initLightbox();
  }

  function openLightbox(index){
    currentImageIndex = index;
    lightboxModal.setAttribute('aria-hidden','false');
    updateLightboxImage();
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  function updateLightboxImage(){
    lightboxImage.src = imagesSrc[currentImageIndex];
    lightboxImage.alt = galleryItems[currentImageIndex].alt;
    lightboxCurrent.textContent = currentImageIndex + 1;
  }

  function closeLightbox(){
    lightboxModal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  }

  function nextImage(){
    currentImageIndex = (currentImageIndex + 1) % imagesSrc.length;
    updateLightboxImage();
  }

  function prevImage(){
    currentImageIndex = (currentImageIndex - 1 + imagesSrc.length) % imagesSrc.length;
    updateLightboxImage();
  }

  // Tabs for gallery: show/hide panels and re-init lightbox
  const tabs = Array.from(document.querySelectorAll('.prefab-tab'));
  const panels = Array.from(document.querySelectorAll('.prefab-panel'));
  if (tabs.length && panels.length) {
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.tab;
        tabs.forEach(t => {
          t.classList.toggle('prefab-tab--active', t === tab);
          t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
        });
        panels.forEach(p => {
          const isTarget = p.id === `panel-${target}`;
          p.hidden = !isTarget;
          p.setAttribute('aria-hidden', !isTarget);
        });
        initLightbox();
      });
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          const idx = tabs.indexOf(tab);
          const next = e.key === 'ArrowRight' ? (idx + 1) % tabs.length : (idx - 1 + tabs.length) % tabs.length;
          tabs[next].focus();
        }
      });
    });
  }

  // Initialize lightbox for the initially visible panel
  // First, promote images from planos to casas per user request, then init
  promotePlanosImages();
  initLightbox();

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxNext.addEventListener('click', nextImage);
  lightboxPrev.addEventListener('click', prevImage);
  lightboxModal.addEventListener('click', (e)=>{ if(e.target === lightboxModal) closeLightbox(); });

  document.addEventListener('keydown', (e)=>{
    if(lightboxModal.getAttribute('aria-hidden')==='false'){
      if(e.key==='Escape') closeLightbox();
      if(e.key==='ArrowRight') nextImage();
      if(e.key==='ArrowLeft') prevImage();
    }
  });

  // ========== PRESUPUESTO MODAL ==========
  const presupuestoBtn = $('#presupuesto-btn');
  const presupuestoBtnFinal = $('#presupuesto-btn-final');
  const presupuestoBackdrop = $('#presupuesto-modal-backdrop');
  const presupuestoContainer = $('#presupuesto-modal-container');
  const presupuestoClose = $('#presupuesto-modal-close');
  const presupuestoTipo = $('#presupuesto-tipo');
  const presupuestoNombre = $('#presupuesto-nombre');
  const presupuestoEmail = $('#presupuesto-email');
  const presupuestoMensaje = $('#presupuesto-mensaje');
  const presupuestoCharCount = $('#presupuesto-char-count');
  const presupuestoValidationMsg = $('#presupuesto-validation-msg');
  const presupuestoOptionBtns = $$('.presupuesto-option-btn');

  // Contacto
  const whatsapp = '632367168';
  const email = 'pacozom@hotmail.com';
  const telegram = 'https://t.me/+73RwEETHmWkyNzI0';

  function openPresupuestoModal(){
    presupuestoBackdrop.classList.remove('presupuesto-modal-hidden');
    presupuestoBackdrop.classList.add('presupuesto-modal-visible');
    presupuestoContainer.classList.remove('presupuesto-modal-hidden');
    presupuestoContainer.classList.add('presupuesto-modal-visible');
    presupuestoBackdrop.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
    presupuestoTipo.focus();
  }

  function closePresupuestoModal(){
    presupuestoBackdrop.classList.add('presupuesto-modal-hidden');
    presupuestoBackdrop.classList.remove('presupuesto-modal-visible');
    presupuestoContainer.classList.add('presupuesto-modal-hidden');
    presupuestoContainer.classList.remove('presupuesto-modal-visible');
    presupuestoBackdrop.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  }

  function showValidation(msg, isError=true){
    presupuestoValidationMsg.textContent = msg;
    presupuestoValidationMsg.classList.toggle('error', isError);
    presupuestoValidationMsg.classList.toggle('success', !isError);
  }

  function getPresupuestoData(){
    return {
      tipo: presupuestoTipo.value,
      nombre: presupuestoNombre.value.trim(),
      email: presupuestoEmail.value.trim(),
      mensaje: presupuestoMensaje.value.trim()
    };
  }

  function validatePresupuesto(){
    const data = getPresupuestoData();
    if(!data.tipo || !data.nombre || !data.email){
      showValidation('Por favor completa tipo de casa, nombre y email.', true);
      return false;
    }
    return data;
  }

  presupuestoBtn.addEventListener('click', openPresupuestoModal);
  presupuestoBtnFinal.addEventListener('click', openPresupuestoModal);
  presupuestoClose.addEventListener('click', closePresupuestoModal);
  presupuestoBackdrop.addEventListener('click', closePresupuestoModal);

  presupuestoMensaje.addEventListener('input', ()=> presupuestoCharCount.textContent = presupuestoMensaje.value.length);

  presupuestoOptionBtns.forEach(btn => {
    btn.addEventListener('click', ()=>{
      const data = validatePresupuesto();
      if(!data) return;

      const method = btn.dataset.presupuestoMethod;
      let url = '';

      if(method === 'whatsapp'){
        const budgetQuestion = data.mensaje ? '\n(¿Cuál es su presupuesto aproximado?)' : '\n¿Cuál es su presupuesto aproximado?';
        const msg = `Hola Paco, me interesa presupuesto para: ${data.tipo}\nNombre: ${data.nombre}\nEmail: ${data.email}${data.mensaje ? '\nDetalles: ' + data.mensaje : ''}${budgetQuestion}`;
        url = `https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`;
      } else if(method === 'email'){
        const subject = `Presupuesto - ${data.tipo}`;
        const budgetQuestion = data.mensaje ? '\n(¿Cuál es su presupuesto aproximado?)' : '\n¿Cuál es su presupuesto aproximado?';
        const body = `Hola Paco,\n\nMe interesa presupuesto para: ${data.tipo}\n\nDatos:\nNombre: ${data.nombre}\nEmail: ${data.email}\n${data.mensaje ? 'Detalles: ' + data.mensaje : ''}${budgetQuestion}`;
        url = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      } else if(method === 'telegram'){
        const budgetQuestion = data.mensaje ? '\n(¿Cuál es su presupuesto aproximado?)' : '\n¿Cuál es su presupuesto aproximado?';
        const msg = `Hola Paco, me interesa presupuesto para: ${data.tipo}\nNombre: ${data.nombre}\nEmail: ${data.email}${data.mensaje ? '\nDetalles: ' + data.mensaje : ''}${budgetQuestion}`;
        url = `${telegram}?text=${encodeURIComponent(msg)}`;
      }

      window.open(url, '_blank', 'noopener,noreferrer');
      showValidation('✓ Abriendo opción de contacto...', false);
      setTimeout(closePresupuestoModal, 800);
    });
  });

  document.addEventListener('keydown', (e)=>{ if(e.key==='Escape') closePresupuestoModal(); });

})();
