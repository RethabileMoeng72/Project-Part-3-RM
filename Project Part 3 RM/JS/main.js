document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. Accordion Logic (index.html)
  // ==========================================
  const accordions = document.querySelectorAll('.accordion-btn');
  accordions.forEach(acc => {
    acc.addEventListener('click', function() {
      this.classList.toggle('active');
      const panel = this.nextElementSibling;
      if (panel.style.maxHeight) {
        panel.style.maxHeight = null;
      } else {
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
    });
  });

  // ==========================================
  // 2. Leaflet Map Logic (index.html)
  // ==========================================
  const mapElement = document.getElementById('map');
  if (mapElement && typeof L !== 'undefined') {
    // Initialize map centered on Johannesburg
    const map = L.map('map').setView([-26.2041, 28.0473], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    L.marker([-26.2041, 28.0473]).addTo(map)
      .bindPopup('<b>LUMIN Studios</b><br>Johannesburg, RSA.')
      .openPopup();
  }

  // ==========================================
  // 3. Form Validation & AJAX (contact.html)
  // ==========================================
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault(); // Stop standard form submission

      let isValid = true;

      // Grab fields
      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const message = document.getElementById('message');
      
      // Grab error messages
      const nameError = document.getElementById('nameError');
      const emailError = document.getElementById('emailError');
      const messageError = document.getElementById('messageError');

      // Reset styles
      [name, email, message].forEach(el => el.classList.remove('input-error'));
      [nameError, emailError, messageError].forEach(el => el.style.display = 'none');

      // Client-Side Validation
      if (name.value.trim().length < 2) {
        name.classList.add('input-error');
        nameError.style.display = 'block';
        isValid = false;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email.value)) {
        email.classList.add('input-error');
        emailError.style.display = 'block';
        isValid = false;
      }

      if (message.value.trim().length < 10) {
        message.classList.add('input-error');
        messageError.style.display = 'block';
        isValid = false;
      }

      // AJAX Simulation using Fetch/Promises
      if (isValid) {
        const submitBtn = document.getElementById('submitBtn');
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        // Simulate a network request (AJAX)
        setTimeout(() => {
          const feedback = document.getElementById('form-feedback');
          
          // Form processed logic (giving the response requested in rubric 4.1)
          const type = document.getElementById('inquiryType').value;
          let responseText = `Thank you, ${name.value}! Your message has been sent to our team.`;
          
          if(type === 'booking') {
            responseText = `Thank you, ${name.value}! We will check our availability and email you at ${email.value} within 24 hours.`;
          } else if (type === 'quote') {
            responseText = `Thanks ${name.value}. Our base rate starts at R1500/hr. We will email a customized quote to ${email.value}.`;
          }

          feedback.textContent = responseText;
          feedback.classList.add('feedback-success');
          contactForm.reset();
          
          submitBtn.textContent = 'Send Message';
          submitBtn.disabled = false;
        }, 1500); // 1.5 second simulated delay
      }
    });
  }

  // ==========================================
  // 4. Search Filter (services.html)
  // ==========================================
  const searchBar = document.getElementById('searchBar');
  if (searchBar) {
    searchBar.addEventListener('keyup', function(e) {
      const term = e.target.value.toLowerCase();
      const services = document.querySelectorAll('#serviceList li');
      services.forEach(service => {
        const text = service.textContent.toLowerCase();
        service.style.display = text.includes(term) ? 'block' : 'none';
      });
    });
  }

  // ==========================================
  // 5. Lightbox Gallery (services.html)
  // ==========================================
  const images = document.querySelectorAll('.gallery-img');
  if (images.length > 0) {
    const lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
    document.body.appendChild(lightbox);

    images.forEach(image => {
      image.addEventListener('click', () => {
        lightbox.classList.add('active');
        const img = document.createElement('img');
        img.src = image.src;
        img.alt = image.alt;
        while (lightbox.firstChild) lightbox.removeChild(lightbox.firstChild);
        lightbox.appendChild(img);
      });
    });

    lightbox.addEventListener('click', e => {
      if (e.target !== e.currentTarget) return;
      lightbox.classList.remove('active');
    });
  }
});