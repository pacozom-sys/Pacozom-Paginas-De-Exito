// Merchandise Lightbox - Patrón estándar de casas-prefabricadas

(function() {
  'use strict';

  // ===== Funciones Helper =====
  function $(id) {
    return document.getElementById(id);
  }

  function $$(selector) {
    return document.querySelectorAll(selector);
  }

  // ===== Elementos del DOM =====
  const lightboxModal = $('merchandise-lightbox-modal');
  const lightboxImage = $('merchandise-lightbox-image');
  const lightboxClose = $('merchandise-lightbox-close');
  const lightboxPrev = $('merchandise-lightbox-prev');
  const lightboxNext = $('merchandise-lightbox-next');
  const lightboxCurrent = $('merchandise-lightbox-current');
  const lightboxTotal = $('merchandise-lightbox-total');

  // Validar que todos los elementos existan
  if (!lightboxModal || !lightboxImage || !lightboxClose || !lightboxPrev || !lightboxNext) {
    console.error('Lightbox elements not found');
    return;
  }

  // ===== Variables de control =====
  let imagesSrc = [];
  let galleryItems = [];
  let currentImageIndex = 0;

  // ===== Inicialización =====
  function initLightbox() {
    // Recopilar todas las imágenes del lightbox
    galleryItems = Array.from($$('.merchandise-lightbox-trigger'));
    imagesSrc = galleryItems.map(img => img.dataset.full || img.src);
    
    if (imagesSrc.length === 0) {
      console.warn('No merchandise images found');
      return;
    }

    // Actualizar total de imágenes en el contador
    lightboxTotal.textContent = imagesSrc.length;

    // Vincular eventos de galería
    bindGalleryEvents();
  }

  // ===== Vincular eventos de galería =====
  function bindGalleryEvents() {
    galleryItems.forEach((img, idx) => {
      // Hacer la imagen clicable
      img.style.cursor = 'pointer';

      // Evitar duplicar event listeners
      if (!img.dataset.lbBound) {
        img.addEventListener('click', () => openLightbox(idx));
        img.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openLightbox(idx);
          }
        });
        img.dataset.lbBound = '1';
      }
    });
  }

  // ===== Abrir lightbox =====
  function openLightbox(index) {
    currentImageIndex = index;
    lightboxModal.setAttribute('aria-hidden', 'false');
    updateLightboxImage();
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  // ===== Actualizar imagen del lightbox =====
  function updateLightboxImage() {
    if (currentImageIndex < 0 || currentImageIndex >= imagesSrc.length) {
      currentImageIndex = 0;
    }

    lightboxImage.src = imagesSrc[currentImageIndex];
    
    // Alt text
    if (galleryItems[currentImageIndex]) {
      lightboxImage.alt = galleryItems[currentImageIndex].alt || 'Merchandise image';
    }

    // Actualizar contador
    lightboxCurrent.textContent = currentImageIndex + 1;
  }

  // ===== Cerrar lightbox =====
  function closeLightbox() {
    lightboxModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // ===== Navegar a siguiente imagen =====
  function nextImage(e) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    currentImageIndex = (currentImageIndex + 1) % imagesSrc.length;
    updateLightboxImage();
  }

  // ===== Navegar a imagen anterior =====
  function prevImage(e) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    currentImageIndex = (currentImageIndex - 1 + imagesSrc.length) % imagesSrc.length;
    updateLightboxImage();
  }

  // ===== Event listeners =====
  
  // Botón cerrar
  lightboxClose.addEventListener('click', (e) => {
    e.preventDefault();
    closeLightbox();
  });

  // Botones navegación
  lightboxPrev.addEventListener('click', prevImage);
  lightboxNext.addEventListener('click', nextImage);

  // Cerrar con Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightboxModal.getAttribute('aria-hidden') === 'false') {
      closeLightbox();
    }
  });

  // Navegación con flechas
  document.addEventListener('keydown', (e) => {
    if (lightboxModal.getAttribute('aria-hidden') === 'false') {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        nextImage();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevImage();
      }
    }
  });

  // Cerrar al hacer click fuera del modal
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) {
      closeLightbox();
    }
  });

  // Inicializar cuando el DOM esté listo
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLightbox);
  } else {
    initLightbox();
  }

})();
