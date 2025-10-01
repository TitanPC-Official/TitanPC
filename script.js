// Create and animate particles
    const createParticles = () => {
      const particlesContainer = document.getElementById('particles');
      const particleCount = 50;
      
      for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random position
        const posX = Math.floor(Math.random() * window.innerWidth);
        const posY = Math.floor(Math.random() * window.innerHeight);
        
        // Random size
        const size = Math.random() * 3;
        
        // Random opacity
        const opacity = Math.random() * 0.5 + 0.2;
        
        // Random animation duration
        const duration = Math.random() * 20 + 10;
        
        // Set styles
        particle.style.left = `${posX}px`;
        particle.style.top = `${posY}px`;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.opacity = opacity;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${Math.random() * 5}s`;
        
        particlesContainer.appendChild(particle);
      }
    };
    
    // Initialize app
    document.addEventListener('DOMContentLoaded', function() {
      createParticles();
      loadSettings();

      // Service buttons click handler
      const serviceButtons = document.querySelectorAll('.service-btn, .gamer-btn');
      serviceButtons.forEach(button => {
        button.addEventListener('click', function() {
          const service = this.getAttribute('data-service');
          const numero = "59893549715";
          const mensaje = `
╔══════════════════════╗
*¡Hola!*
Servicio solicitado: *${service}*
╚══════════════════════╝

Información requerida:
> Precio
> Disponibilidad
> Requisitos

--------------------------------
¡Muchas gracias!
--------------------------------`;
          const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
          window.open(url, "_blank");
        });
      });

      // Gamer carousel logic
      const gamerImages = [
        "Assets/PastaTermica.jpg",
        "Assets/Teclado.jpg",
        "Assets/ComboMouseTeclado.jpg",
        "Assets/Joystick.jpg",
      ];
      let gamerIndex = 0;
      const carouselImg = document.getElementById('carousel-img');
      const leftArrow = document.getElementById('carousel-left');
      const rightArrow = document.getElementById('carousel-right');

      function updateGamerCarousel() {
        carouselImg.src = gamerImages[gamerIndex];
      }

      if (carouselImg && leftArrow && rightArrow) {
        leftArrow.addEventListener('click', function(e) {
          e.stopPropagation();
          gamerIndex = (gamerIndex - 1 + gamerImages.length) % gamerImages.length;
          updateGamerCarousel();
        });
        rightArrow.addEventListener('click', function(e) {
          e.stopPropagation();
          gamerIndex = (gamerIndex + 1) % gamerImages.length;
          updateGamerCarousel();
        });
      }

      // Settings modal
      const settingsBtn = document.getElementById('settings-btn');
      const modal = document.getElementById('settings-modal');
      const modalClose = document.getElementById('modal-close');
      const saveSettingsBtn = document.getElementById('save-settings');

      settingsBtn.addEventListener('click', () => {
        modal.style.display = 'flex';
      });

      modalClose.addEventListener('click', () => {
        modal.style.display = 'none';
      });

      window.addEventListener('click', (e) => {
        if (e.target === modal) {
          modal.style.display = 'none';
        }
      });

      saveSettingsBtn.addEventListener('click', saveSettings);
    });
    
    // Open WhatsApp with pre-filled message
    function openWhatsApp(service) {
      const messages = {
        'Optimización completa de PC': 'Estoy interesado en la Optimización completa de mi PC',
        'Actualización de drivers': 'Estoy interesado en la Actualización de drivers',
        'Mejora de rendimiento (+FPS)': 'Estoy interesado en la Mejora de rendimiento (+FPS)',
        'Instalación de Office': 'Estoy interesado en la Instalación de Office',
        'Asistencia técnica completa': 'Estoy interesado en la Asistencia técnica completa',
        'Otro problema': 'Tengo otro problema y necesito asistencia'
      };
      
      const message = encodeURIComponent(messages[service] || 'Hola, estoy interesado en sus servicios');
      const number = localStorage.getItem('whatsappNumber') || '1234567890';
      
      const whatsappURL = `https://wa.me/${number}?text=${message}`;
      window.open(whatsappURL, '_blank');
    }
    
    // Save settings to localStorage
    function saveSettings() {
      const whatsappNumber = document.getElementById('whatsapp-number').value;
      const emailAddress = document.getElementById('email-address').value;
      const instagramURL = document.getElementById('instagram-url').value;
      
      localStorage.setItem('whatsappNumber', whatsappNumber);
      localStorage.setItem('emailAddress', emailAddress);
      localStorage.setItem('instagramURL', instagramURL);
      
      // Update social links
      updateSocialLinks();
      
      // Close modal
      document.getElementById('settings-modal').style.display = 'none';
      
      // Show confirmation
      alert('Configuración guardada correctamente');
    }
    
    // Load settings from localStorage
    function loadSettings() {
      const whatsappNumber = localStorage.getItem('whatsappNumber');
      const emailAddress = localStorage.getItem('emailAddress');
      const instagramURL = localStorage.getItem('instagramURL');
      
      // Set form values
      if (whatsappNumber) document.getElementById('whatsapp-number').value = whatsappNumber;
      if (emailAddress) document.getElementById('email-address').value = emailAddress;
      if (instagramURL) document.getElementById('instagram-url').value = instagramURL;
      
      // Update social links
      updateSocialLinks();
    }
    
    // Update social media links
    function updateSocialLinks() {
      const whatsappNumber = localStorage.getItem('whatsappNumber');
      const emailAddress = localStorage.getItem('emailAddress');
      const instagramURL = localStorage.getItem('instagramURL');
      
      if (whatsappNumber) {
        document.getElementById('whatsapp-link').href = `https://wa.me/${whatsappNumber}`;
      }
      
      if (emailAddress) {
        document.getElementById('email-link').href = `mailto:${emailAddress}`;
      }
      
      
      if (instagramURL) {
        document.getElementById('instagram-link').href = instagramURL;
      }
    }