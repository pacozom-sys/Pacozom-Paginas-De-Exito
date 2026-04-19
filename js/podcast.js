/* ==========================================
   PODCAST FUNCIONALIDADES - PACOZOM
   ========================================== */

/**
 * Función para compartir episodios del podcast
 * Soporta Web Share API y fallback manual
 */
function compartirEpisodio(episodioId) {
  const episodios = {
    'episodio-1': {
      titulo: 'Episodio 1: Mi Presentación',
      descripcion: 'Conoce quién soy y por qué espero ayudarte con marca personal y branding.',
      url: 'https://open.spotify.com/show/5YdmeQ7OiEYU9Ioc3Ebi8l?si=H-8jAnxdQzi7shEjcjKDMw'
    }
  };

  const episodio = episodios[episodioId];
  
  if (!episodio) return;

  // Verificar si el navegador soporta Web Share API
  if (navigator.share) {
    navigator.share({
      title: `Pacozom - ${episodio.titulo}`,
      text: episodio.descripcion,
      url: episodio.url
    }).catch(err => console.log('Error al compartir:', err));
  } else {
    // Fallback: copiar al portapapeles
    const textoCompartir = `${episodio.titulo}\n${episodio.descripcion}\n${episodio.url}`;
    navigator.clipboard.writeText(textoCompartir).then(() => {
      // Mostrar notificación
      mostrarNotificacionCompartir();
    }).catch(() => {
      // Si falla, abrir menú nativo
      alert(`Comparte este episodio:\n\n${episodio.titulo}\n\n${episodio.url}`);
    });
  }
}

/**
 * Mostrar notificación de "Copiado al portapapeles"
 */
function mostrarNotificacionCompartir() {
  const notif = document.createElement('div');
  notif.textContent = '✓ Enlace copiado al portapapeles';
  notif.style.cssText = `
    position: fixed;
    bottom: 24px;
    left: 50%;
    transform: translateX(-50%);
    background: linear-gradient(135deg, #e3d043, #ffeb99);
    color: #172f3e;
    padding: 12px 24px;
    border-radius: 8px;
    font-weight: 600;
    font-size: 14px;
    z-index: 10000;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
    animation: slideUp 0.4s ease-out;
  `;
  
  document.body.appendChild(notif);
  
  setTimeout(() => {
    notif.style.animation = 'slideDown 0.4s ease-out forwards';
    setTimeout(() => notif.remove(), 400);
  }, 2500);
}

/**
 * Agregar estilos de animación al documento
 */
document.addEventListener('DOMContentLoaded', function() {
  // Verificar si ya existe el estilo de animación
  if (!document.querySelector('style[data-podcast]')) {
    const style = document.createElement('style');
    style.setAttribute('data-podcast', 'true');
    style.textContent = `
      @keyframes slideUp {
        from {
          opacity: 0;
          transform: translateX(-50%) translateY(20px);
        }
        to {
          opacity: 1;
          transform: translateX(-50%) translateY(0);
        }
      }
      
      @keyframes slideDown {
        from {
          opacity: 1;
          transform: translateX(-50%) translateY(0);
        }
        to {
          opacity: 0;
          transform: translateX(-50%) translateY(20px);
        }
      }
    `;
    document.head.appendChild(style);
  }

  // Agregar event listeners a botones de compartir si existen
  const botonesCompartir = document.querySelectorAll('[onclick*="compartirEpisodio"]');
  botonesCompartir.forEach(btn => {
    btn.addEventListener('focus', function() {
      this.style.outline = '3px solid #e3d043';
      this.style.outlineOffset = '2px';
    });
    btn.addEventListener('blur', function() {
      this.style.outline = 'none';
    });
  });
});

// Exportar para uso en módulos
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { compartirEpisodio, mostrarNotificacionCompartir };
}
