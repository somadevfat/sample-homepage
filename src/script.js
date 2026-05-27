/* ==========================================================================
   MS Management Co., Ltd. - Interactive Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // --- 1. Header Scroll Effect ---
  const header = document.getElementById('site-header');
  const scrollThreshold = 50;

  const handleScroll = () => {
    if (window.scrollY > scrollThreshold) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);
  // Initial check in case page starts scrolled
  handleScroll();


  // --- 2. Mobile Menu Toggle ---
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  const toggleMenu = () => {
    const isActive = menuToggle.classList.toggle('active');
    mobileNav.classList.toggle('active');
    
    // Prevent background scrolling when menu is open
    if (isActive) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  const closeMenu = () => {
    menuToggle.classList.remove('active');
    mobileNav.classList.remove('active');
    document.body.style.overflow = '';
  };

  menuToggle.addEventListener('click', toggleMenu);

  // Close menu when clicking a link
  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  
  // --- 4. Smooth Fade-in Animations on Scroll (Intersection Observer) ---
  const sections = document.querySelectorAll('section');
  
  const sectionObserverOptions = {
    root: null,
    threshold: 0.1, // Trigger when 10% of the section is visible
    rootMargin: '0px 0px -50px 0px'
  };

  const sectionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Only animate once
      }
    });
  }, sectionObserverOptions);

  sections.forEach(section => {
    // Add base class for fade-in animations
    section.classList.add('fade-in-section');
    sectionObserver.observe(section);
  });
});

// Add extra base style to handle Intersection Observer animation in CSS dynamically
const styleSheet = document.createElement("style");
styleSheet.textContent = `
  .fade-in-section {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
  }
  .fade-in-section.visible {
    opacity: 1;
    transform: translateY(0);
  }
`;
document.head.appendChild(styleSheet);
