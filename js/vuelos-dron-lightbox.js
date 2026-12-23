// Vuelos con Dron Lightbox - Patrón estándar para galería ampliable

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
  const lightboxModal = $('vuelos-dron-lightbox-modal');
  const lightboxImage = $('vuelos-dron-lightbox-image');
  const lightboxClose = $('vuelos-dron-lightbox-close');
  const lightboxPrev = $('vuelos-dron-lightbox-prev');
  const lightboxNext = $('vuelos-dron-lightbox-next');
  const lightboxCurrent = $('vuelos-dron-lightbox-current');
  const lightboxTotal = $('vuelos-dron-lightbox-total');

  // Validar que todos los elementos existan
  if (!lightboxModal || !lightboxImage || !lightboxClose || !lightboxPrev || !lightboxNext) {
    console.error('Lightbox elements not found in vuelos-dron.html');
    return;
  }

  // ===== Variables de control =====
  let imagesSrc = [];
  let galleryItems = [];
  let allItems = [];
  let currentImageIndex = 0;

  // Si la foto tiene data-full (versión grande), el visor usa esa; si no, la misma de la miniatura.
  function useItems(items) {
    galleryItems = items;
    imagesSrc = galleryItems.map(img => img.getAttribute('data-full') || img.src);
    lightboxTotal.textContent = imagesSrc.length;
  }

  // ===== Inicialización =====
  function initLightbox() {
    // Recopilar todas las imágenes del lightbox
    allItems = Array.from($$('.vuelos-dron-lightbox-trigger'));
    useItems(allItems);

    if (imagesSrc.length === 0) {
      console.warn('No drone gallery images found');
      return;
    }

    // Vincular eventos de galería
    bindGalleryEvents();
  }

  // ===== Vincular eventos de galería =====
  function bindGalleryEvents() {
    allItems.forEach((img, idx) => {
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

  // ===== Zoom: muestra la foto a tamaño real con scroll =====
  const lightboxZoom = $('vuelos-dron-lightbox-zoom');
  const lightboxInner = lightboxModal.querySelector('.lightbox-modal__inner');
  function setZoom(on) {
    lightboxModal.classList.toggle('is-zoomed', on);
    if (lightboxZoom) {
      lightboxZoom.setAttribute('aria-pressed', on ? 'true' : 'false');
      lightboxZoom.textContent = on ? '➖ Alejar' : '➕ Acercar';
    }
    if (lightboxInner) {
      if (on) {
        // Centrar la vista en la foto ampliada
        requestAnimationFrame(() => {
          lightboxInner.scrollLeft = (lightboxInner.scrollWidth - lightboxInner.clientWidth) / 2;
          lightboxInner.scrollTop = (lightboxInner.scrollHeight - lightboxInner.clientHeight) / 2;
        });
      } else {
        lightboxInner.scrollTop = 0;
        lightboxInner.scrollLeft = 0;
      }
    }
  }
  function toggleZoom(e) {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    setZoom(!lightboxModal.classList.contains('is-zoomed'));
  }
  if (lightboxZoom) lightboxZoom.addEventListener('click', toggleZoom);
  lightboxImage.addEventListener('click', toggleZoom);

  // ===== Abrir lightbox =====
  function openLightbox(index) {
    setZoom(false);
    // data-lb-group: el visor solo recorre las fotos del mismo grupo (p. ej. un producto). Sin grupo, recorre todas.
    const item = allItems[index];
    const group = item && item.getAttribute('data-lb-group');
    if (group) {
      useItems(allItems.filter(img => img.getAttribute('data-lb-group') === group));
      currentImageIndex = galleryItems.indexOf(item);
    } else {
      useItems(allItems);
      currentImageIndex = index;
    }
    lightboxModal.setAttribute('aria-hidden', 'false');
    updateLightboxImage();
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  // ===== Actualizar imagen del lightbox =====
  function updateLightboxImage() {
    setZoom(false);
    if (currentImageIndex < 0 || currentImageIndex >= imagesSrc.length) {
      currentImageIndex = 0;
    }

    lightboxImage.src = imagesSrc[currentImageIndex];
    
    // Alt text
    if (galleryItems[currentImageIndex]) {
      lightboxImage.alt = galleryItems[currentImageIndex].alt || 'Drone image';
    }

    // Actualizar contador
    lightboxCurrent.textContent = currentImageIndex + 1;
  }

  // ===== Cerrar lightbox =====
  function closeLightbox() {
    setZoom(false);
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
