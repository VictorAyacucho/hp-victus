// Revelado de tarjetas al hacer scroll mediante IntersectionObserver
document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.card.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // pequeño retraso escalonado según la posición de la tarjeta
        const delay = entry.target.dataset.index ? entry.target.dataset.index * 80 : 0;
        setTimeout(() => {
          entry.target.classList.add('reveal--visible');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  cards.forEach((card, i) => {
    card.dataset.index = i;
    observer.observe(card);
  });

  // Efecto de inclinación 3D suave al mover el mouse sobre cada tarjeta
  const frames = document.querySelectorAll('.card__frame');

  frames.forEach((frame) => {
    frame.addEventListener('mousemove', (e) => {
      const rect = frame.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      const rotateX = (-y * 6).toFixed(2);
      const rotateY = (x * 6).toFixed(2);

      frame.style.transform = `translateY(-6px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    frame.addEventListener('mouseleave', () => {
      frame.style.transform = '';
    });
  });

  // ===== LIGHTBOX =====
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const galleryImages = document.querySelectorAll('.card__frame img');

  function openLightbox(src, alt) {
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightbox.classList.add('lightbox--open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('lightbox--open');
    document.body.style.overflow = '';
  }

  galleryImages.forEach((img) => {
    img.parentElement.style.cursor = 'zoom-in';
    img.parentElement.addEventListener('click', () => {
      openLightbox(img.src, img.alt);
    });
  });

  // Cierra al hacer clic fuera de la imagen (en el fondo oscuro)
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Cierra con la tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('lightbox--open')) {
      closeLightbox();
    }
  });
});