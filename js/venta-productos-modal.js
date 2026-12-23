/* ========================================
   MODAL DE VENTA DE PRODUCTOS
   Lógica para abrir/cerrar y envío de datos
   ======================================== */

(function() {
  'use strict';

  // Elementos del DOM
  const backdrop = document.getElementById('venta-modal-backdrop');
  const container = document.getElementById('venta-modal-container');
  const closeBtn = document.getElementById('venta-modal-close');
  const openBtns = document.querySelectorAll('[data-open-venta-modal]');
  const form = document.getElementById('venta-form');
  const photoUpload = document.getElementById('venta-photo-upload');
  const photoInput = document.getElementById('venta-photo-input');
  const photoPreview = document.getElementById('venta-photo-preview');
  const contactBtns = document.querySelectorAll('[data-venta-method]');

  // Estado para almacenar fotos
  let uploadedFiles = [];

  // Abrir modal
  function openModal() {
    backdrop.classList.remove('venta-modal-hidden');
    container.classList.remove('venta-modal-hidden');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  // Cerrar modal
  function closeModal() {
    backdrop.classList.add('venta-modal-hidden');
    container.classList.add('venta-modal-hidden');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    // Limpiar formulario
    form.reset();
    uploadedFiles = [];
    photoPreview.innerHTML = '';
  }

  // Event listeners para abrir modal
  openBtns.forEach(btn => {
    btn.addEventListener('click', openModal);
  });

  // Event listeners para cerrar modal
  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });

  // Tecla ESC para cerrar
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !container.classList.contains('venta-modal-hidden')) {
      closeModal();
    }
  });

  // Upload de fotos - click
  photoUpload.addEventListener('click', () => {
    photoInput.click();
  });

  // Upload de fotos - drag and drop
  photoUpload.addEventListener('dragover', (e) => {
    e.preventDefault();
    photoUpload.style.borderColor = '#e3d043';
    photoUpload.style.background = 'rgba(227, 208, 67, 0.15)';
  });

  photoUpload.addEventListener('dragleave', () => {
    photoUpload.style.borderColor = 'rgba(227, 208, 67, 0.4)';
    photoUpload.style.background = 'rgba(227, 208, 67, 0.02)';
  });

  photoUpload.addEventListener('drop', (e) => {
    e.preventDefault();
    photoUpload.style.borderColor = 'rgba(227, 208, 67, 0.4)';
    photoUpload.style.background = 'rgba(227, 208, 67, 0.02)';
    handleFiles(e.dataTransfer.files);
  });

  // Cambio en input de archivo
  photoInput.addEventListener('change', (e) => {
    handleFiles(e.target.files);
  });

  // Manejar archivos
  function handleFiles(files) {
    const maxFiles = 5;
    const totalFiles = uploadedFiles.length + files.length;

    if (totalFiles > maxFiles) {
      alert(`Máximo ${maxFiles} fotos. Ya tienes ${uploadedFiles.length}.`);
      return;
    }

    Array.from(files).forEach((file) => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          uploadedFiles.push({
            name: file.name,
            data: e.target.result
          });
          renderPhotoPreview();
        };
        reader.readAsDataURL(file);
      }
    });
  }

  // Renderizar preview de fotos
  function renderPhotoPreview() {
    photoPreview.innerHTML = uploadedFiles.map((file, idx) => `
      <div style="position: relative;">
        <img src="${file.data}" alt="Foto ${idx + 1}">
        <button type="button" class="photo-remove-btn" data-idx="${idx}" 
                style="position: absolute; top: -8px; right: -8px; background: #e3d043; color: #172f3e; border: none; width: 24px; height: 24px; border-radius: 50%; cursor: pointer; font-weight: bold; padding: 0;">×</button>
      </div>
    `).join('');

    // Listeners para botones de eliminar
    document.querySelectorAll('.photo-remove-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const idx = parseInt(btn.getAttribute('data-idx'));
        uploadedFiles.splice(idx, 1);
        renderPhotoPreview();
      });
    });
  }

  // Enviar por WhatsApp
  function sendViaWhatsApp() {
    if (!validateForm()) return;
    const description = document.getElementById('venta-description').value.trim();
    const price = document.getElementById('venta-price').value.trim();
    const contact = document.getElementById('venta-contact').value.trim();

    let message = `Hola, quiero vender lo siguiente:\n\n`;
    message += `📝 ${description}\n`;
    message += `💵 Precio: ${parseFloat(price).toFixed(2).replace('.', ',')} €\n`;
    if (contact) message += `📞 ${contact}\n`;
    message += `\n¿Puedes ayudarme a venderlo?\n\n`;
    message += `(He compartido ${uploadedFiles.length} foto${uploadedFiles.length !== 1 ? 's' : ''})`;

    const whatsappNumber = '34632367168'; // Tu número sin +
    const encodedMsg = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMsg}`;

    window.open(whatsappUrl, '_blank');
    closeModal();
  }

  // Enviar por Email
  function sendViaEmail() {
    if (!validateForm()) return;
    const description = document.getElementById('venta-description').value.trim();
    const price = document.getElementById('venta-price').value.trim();
    const contact = document.getElementById('venta-contact').value.trim();

    let emailBody = `Hola Paco,\n\n`;
    emailBody += `Tengo algo que quiero vender:\n\n`;
    emailBody += `📝 Descripción: ${description}\n`;
    emailBody += `💵 Precio solicitado: ${parseFloat(price).toFixed(2).replace('.', ',')} €\n`;
    if (contact) emailBody += `📞 Mi contacto: ${contact}\n`;
    emailBody += `📸 He adjuntado ${uploadedFiles.length} foto${uploadedFiles.length !== 1 ? 's' : ''}\n\n`;
    emailBody += `Por favor, ayúdame a venderlo.\n\nGracias,`;

    const emailSubject = encodeURIComponent('Tengo un producto para vender - Pacozom');
    const encodedBody = encodeURIComponent(emailBody);
    const emailUrl = `mailto:pacozom@hotmail.com?subject=${emailSubject}&body=${encodedBody}`;

    window.location.href = emailUrl;
    closeModal();
  }

  // Enviar por Telegram
  function sendViaTelegram() {
    if (!validateForm()) return;
    const description = document.getElementById('venta-description').value.trim();
    const price = document.getElementById('venta-price').value.trim();
    const contact = document.getElementById('venta-contact').value.trim();

    let message = `Hola, quiero vender lo siguiente:\n\n`;
    message += `📝 ${description}\n`;
    message += `💵 Precio: ${parseFloat(price).toFixed(2).replace('.', ',')} €\n`;
    if (contact) message += `📞 ${contact}\n`;
    message += `\n¿Puedes ayudarme a venderlo?\n\n`;
    message += `(He compartido ${uploadedFiles.length} foto${uploadedFiles.length !== 1 ? 's' : ''})`;

    // Chat directo con Paco (@Pacozom). "pacozom_ventas" no existía.
    // Telegram no deja el texto escrito: lo copiamos para que el cliente lo pegue.
    try { if (navigator.clipboard) navigator.clipboard.writeText(message).catch(function () {}); } catch (e) {}
    const telegramUrl = 'https://t.me/Pacozom';

    window.open(telegramUrl, '_blank');
    closeModal();
  }

  // Event listeners para botones de contacto
  contactBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const method = btn.getAttribute('data-venta-method');

      if (method === 'whatsapp') {
        sendViaWhatsApp();
      } else if (method === 'email') {
        sendViaEmail();
      } else if (method === 'telegram') {
        sendViaTelegram();
      }
    });
  });

  // Validación común (precio mínimo)
  function validateForm() {
    const description = document.getElementById('venta-description').value.trim();
    const priceEl = document.getElementById('venta-price');
    const price = priceEl.value.trim();
    const minPrice = Number(priceEl.getAttribute('min')) || 200;

    if (!description) {
      alert('Por favor completa la descripción del producto o bien.');
      return false;
    }
    if (!price) {
      alert('Por favor indica el precio que pides.');
      return false;
    }
    const priceNum = parseFloat(price);
    if (isNaN(priceNum) || priceNum < minPrice) {
      alert(`Gracias por pensar en mí 😊 Ayudo con ventas a partir de ${minPrice.toFixed(0)} €. Si lo tuyo vale menos, puedes juntar varias cosas en un lote y poner aquí el precio total.`);
      return false;
    }
    return true;
  }

  // Hover effect en botones de contacto
  contactBtns.forEach(btn => {
    btn.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-4px)';
    });
    btn.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
  });

})();
