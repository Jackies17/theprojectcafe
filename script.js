// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
hamburger.addEventListener('click', () => {
  const navLinks = document.querySelector('.nav-links');
  navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
  navLinks.style.flexDirection = 'column';
  navLinks.style.position = 'absolute';
  navLinks.style.top = '70px';
  navLinks.style.left = '0';
  navLinks.style.right = '0';
  navLinks.style.background = 'rgba(10,10,15,0.98)';
  navLinks.style.padding = '1.5rem 2rem';
  navLinks.style.gap = '1rem';
  navLinks.style.backdropFilter = 'blur(20px)';
});

// ===== 3D CARD MOUSE TILT =====
const card3d = document.getElementById('card3d');
if (card3d) {
  const cardWrap = card3d.parentElement;
  cardWrap.addEventListener('mousemove', (e) => {
    const rect = cardWrap.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rotateX = (-y / rect.height) * 20;
    const rotateY = (x / rect.width) * 20;
    card3d.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });
  cardWrap.addEventListener('mouseleave', () => {
    card3d.style.transform = 'rotateX(0deg) rotateY(0deg)';
    card3d.style.transition = 'transform 0.5s ease';
  });
  cardWrap.addEventListener('mouseenter', () => {
    card3d.style.transition = 'transform 0.1s ease';
  });
}

// ===== MENU TABS =====
const tabBtns = document.querySelectorAll('.tab-btn');
const menuCards = document.querySelectorAll('.menu-card');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const tab = btn.dataset.tab;
    menuCards.forEach(card => {
      if (tab === 'all' || card.dataset.category === tab) {
        card.classList.remove('hidden');
        card.style.animation = 'fadeInCard 0.4s ease forwards';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ===== SCROLL FADE IN =====
const fadeEls = document.querySelectorAll(
  '.about-grid, .menu-card, .exp-card, .gallery-item, .review-card, .contact-grid, .exp-feat'
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

fadeEls.forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

// ===== EMAILJS SETUP =====
// ─────────────────────────────────────────────────────────────────
//  HOW TO ACTIVATE EMAIL SENDING:
//  1. Go to https://www.emailjs.com and create a free account
//  2. Add an Email Service (Gmail, Outlook, etc.) → copy the Service ID
//  3. Create an Email Template using the variables below → copy Template ID
//  4. Go to Account → API Keys → copy your Public Key
//  5. Replace the three placeholder strings below with your real IDs
//
//  Template variables to use in your EmailJS template:
//    {{to_email}}   – guest's email address
//    {{to_name}}    – guest's name
//    {{res_date}}   – reservation date
//    {{res_guests}} – number of guests
//    {{res_phone}}  – phone number
//    {{res_notes}}  – special requests
// ─────────────────────────────────────────────────────────────────
const EMAILJS_PUBLIC_KEY  = 'HVcX1OkKb0-Krl7_-';
const EMAILJS_SERVICE_ID  = 'service_1c9vnnq';
const EMAILJS_TEMPLATE_ID = 'template_cbt6ovj';

(function () {
  if (typeof emailjs !== 'undefined') {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }
})();

// ===== RESERVATION FORM =====
const reserveForm = document.getElementById('reserveForm');
if (reserveForm) {
  reserveForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name    = document.getElementById('guestName').value.trim();
    const email   = document.getElementById('guestEmail').value.trim();
    const phone   = document.getElementById('guestPhone').value.trim();
    const date    = document.getElementById('resDate').value;
    const guests  = document.getElementById('resGuests').value;
    const notes   = document.getElementById('resNotes').value.trim();

    const btn     = document.getElementById('submitBtn');
    const btnText = document.getElementById('btnText');
    const spinner = document.getElementById('btnSpinner');
    const msgBox  = document.getElementById('formMsg');

    // Basic validation
    if (!name || !email || !phone || !date) {
      showFormMsg('Please fill in all required fields.', 'error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showFormMsg('Please enter a valid email address.', 'error');
      return;
    }

    // Loading state
    btn.disabled = true;
    btnText.textContent = 'Sending…';
    spinner.style.display = 'inline-block';
    msgBox.style.display = 'none';

    const templateParams = {
      to_name:    name,
      to_email:   email,
      res_date:   formatDate(date),
      res_guests: guests || 'Not specified',
      res_phone:  phone,
      res_notes:  notes || 'None',
    };

    try {
      if (EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY') {
        // Demo mode — simulate sending
        await new Promise(r => setTimeout(r, 1200));
        onSuccess(name, email);
      } else {
        await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams);
        onSuccess(name, email);
      }
    } catch (err) {
      console.error('EmailJS error:', err);
      showFormMsg('Something went wrong. Please call us at 063598 87607.', 'error');
      btn.disabled = false;
      btnText.textContent = 'Confirm Reservation';
      spinner.style.display = 'none';
    }
  });
}

function onSuccess(name, email) {
  const btn     = document.getElementById('submitBtn');
  const btnText = document.getElementById('btnText');
  const spinner = document.getElementById('btnSpinner');

  spinner.style.display = 'none';
  btnText.textContent = '✅ Reservation Confirmed!';
  btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
  btn.disabled = false;

  const isDemo = EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY';
  showFormMsg(
    isDemo
      ? `🎉 Thank you, ${name}! (Demo mode — add your EmailJS keys to send a real email to ${email})`
      : `🎉 Thank you, ${name}! A confirmation has been sent to ${email}.`,
    'success'
  );

  setTimeout(() => {
    document.getElementById('reserveForm').reset();
    btnText.textContent = 'Confirm Reservation';
    btn.style.background = '';
    document.getElementById('formMsg').style.display = 'none';
  }, 5000);
}

function showFormMsg(text, type) {
  const box = document.getElementById('formMsg');
  box.textContent = text;
  box.className = 'form-message ' + type;
  box.style.display = 'block';
}

function formatDate(dateStr) {
  if (!dateStr) return dateStr;
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== PARALLAX HERO SHAPES =====
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const shapes = document.querySelectorAll('.shape');
  shapes.forEach((shape, i) => {
    const speed = 0.1 + i * 0.05;
    shape.style.transform = `translateY(${scrollY * speed}px)`;
  });
});

// ===== CSS ANIMATION FOR MENU CARDS =====
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInCard {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);
