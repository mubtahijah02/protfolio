// Portfolio Interactive JavaScript

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all interactive features
  initScrollProgress();
  initSmoothScroll();
  initNavHighlight();
  initMobileMenu();
  initScrollReveal();
  initCardTilt();
  initBackToTop();
  initTypingEffect();
  initHeaderScroll();
});

// Scroll Progress Indicator
function initScrollProgress() {
  const progressBar = document.querySelector('.scroll-progress');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = scrollTop / docHeight;
    progressBar.style.transform = `scaleX(${scrollPercent})`;
  });
}

// Smooth Scroll for Navigation Links
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        // Close mobile menu if open
        document.querySelector('.nav')?.classList.remove('open');
        document.querySelector('.menu-toggle')?.classList.remove('active');
        
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// Navigation Active State on Scroll
function initNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav a');

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -80% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${entry.target.id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));
}

// Mobile Menu Toggle
function initMobileMenu() {
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');

  if (!menuToggle || !nav) return;

  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    nav.classList.toggle('open');
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!menuToggle.contains(e.target) && !nav.contains(e.target)) {
      menuToggle.classList.remove('active');
      nav.classList.remove('open');
    }
  });
}

// Scroll Reveal Animation
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -100px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => observer.observe(el));
}

// Card Tilt Effect
function initCardTilt() {
  const cards = document.querySelectorAll('.card.glow, .project-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
  });
}

// Back to Top Button
function initBackToTop() {
  const backToTop = document.querySelector('.back-to-top');
  if (!backToTop) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// Typing Effect for Hero Subtitle
function initTypingEffect() {
  const subtitleSpan = document.querySelector('.hero-content h1 span');
  if (!subtitleSpan) return;

  const text = subtitleSpan.textContent;
  subtitleSpan.textContent = '';
  subtitleSpan.style.minHeight = '1.5em';

  // Create cursor element
  const cursor = document.createElement('span');
  cursor.className = 'typing-cursor';
  subtitleSpan.appendChild(cursor);

  let charIndex = 0;
  const typingSpeed = 80;

  function type() {
    if (charIndex < text.length) {
      const textNode = document.createTextNode(text.charAt(charIndex));
      subtitleSpan.insertBefore(textNode, cursor);
      charIndex++;
      setTimeout(type, typingSpeed);
    } else {
      // Keep cursor blinking for a while then remove
      setTimeout(() => {
        cursor.style.display = 'none';
      }, 3000);
    }
  }

  // Start typing after a short delay
  setTimeout(type, 800);
}

// Header Background Change on Scroll
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

// Parallax Effect for Orbs (subtle)
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const orbs = document.querySelectorAll('.orb');
  
  orbs.forEach((orb, index) => {
    const speed = 0.05 + (index * 0.02);
    orb.style.transform = `translateY(${scrollY * speed}px)`;
  });
});
