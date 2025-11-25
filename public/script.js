// DOM Elements
const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
const primaryNav = document.getElementById('primary-navigation');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
const galleryItems = document.querySelectorAll('.gallery-item');
const modal = document.getElementById('image-modal');
const modalImage = document.getElementById('modal-image');
const modalCaption = document.getElementById('modal-caption');
const closeModal = document.querySelector('.close-modal');
const prevButton = document.querySelector('.modal-nav.prev');
const nextButton = document.querySelector('.modal-nav.next');
const header = document.querySelector('.header');
const backToTopButton = document.createElement('button');
const hero360Container = document.querySelector('[data-hero-360]');
const hero360Image = hero360Container ? hero360Container.querySelector('.hero-image') : null;

// Current image index for gallery navigation
let currentImageIndex = 0;

// 360 hero viewer state (start from the logo-on-lid view)
const heroFrames = [
  '/assets/ecovera-box-logo.jpg',
  '/assets/ecovera-box-open.jpg',
  '/assets/ecovera-box-closed.jpg'
];
let heroFrameIndex = 0;
let heroAutoRotateInterval = null;
let heroIsUserInteracting = false;

// Mobile Navigation Toggle
function toggleMobileMenu() {
  const isExpanded = mobileNavToggle.getAttribute('aria-expanded') === 'true';
  mobileNavToggle.setAttribute('aria-expanded', !isExpanded);
  primaryNav.setAttribute('aria-hidden', isExpanded);
  
  // Toggle body scroll lock when menu is open
  document.body.style.overflow = isExpanded ? '' : 'hidden';
  
  // Add animation class to menu items
  if (!isExpanded) {
    navLinks.forEach((link, index) => {
      link.style.animation = `fadeIn 0.3s ease-out ${index * 0.1}s forwards`;
      link.style.opacity = '0';
    });
  }
}

// Close mobile menu when a nav link is clicked
function closeMobileMenu() {
  mobileNavToggle.setAttribute('aria-expanded', 'false');
  primaryNav.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

// Handle form submission
async function handleSubmit(event) {
  event.preventDefault();
  
  // Get form data
  const formData = new FormData(contactForm);
  const data = Object.fromEntries(formData);
  
  // Simple client-side validation
  if (!data.name || !data.email || !data.message) {
    showFormStatus('Please fill in all required fields', 'error');
    return;
  }
  
  // Email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    showFormStatus('Please enter a valid email address', 'error');
    return;
  }
  
  // Disable submit button and show loading state
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const originalButtonText = submitButton.textContent;
  submitButton.disabled = true;
  submitButton.innerHTML = '<span class="spinner"></span> Sending...';
  
  try {
    // Send form data to server
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    
    const result = await response.json();
    
    if (response.ok) {
      // Show success message
      showFormStatus(result.message || 'Thank you for your message! We will get back to you soon.', 'success');
      // Reset form
      contactForm.reset();
    } else {
      // Show error message
      showFormStatus(result.message || 'Something went wrong. Please try again later.', 'error');
    }
  } catch (error) {
    console.error('Error:', error);
    showFormStatus('An error occurred. Please try again later.', 'error');
  } finally {
    // Re-enable submit button
    submitButton.disabled = false;
    submitButton.textContent = originalButtonText;
  }
}

// Show form status message
function showFormStatus(message, type) {
  formStatus.textContent = message;
  formStatus.className = 'form-status';
  formStatus.classList.add(type);
  formStatus.style.display = 'block';
  
  // Scroll to status message
  formStatus.scrollIntoView({ behavior: 'smooth', block: 'center' });
  
  // Hide message after 5 seconds
  setTimeout(() => {
    formStatus.style.opacity = '0';
    setTimeout(() => {
      formStatus.style.display = 'none';
      formStatus.style.opacity = '1';
    }, 300);
  }, 5000);
}

// Open modal with clicked image
function openModal(index) {
  currentImageIndex = index;
  const item = galleryItems[index];
  const img = item.querySelector('img');
  
  modalImage.src = img.src;
  modalImage.alt = img.alt;
  modalCaption.textContent = item.getAttribute('aria-label') || img.alt;
  
  // Set modal to be visible
  modal.classList.add('is-visible');
  document.body.style.overflow = 'hidden';
  
  // Focus on modal for keyboard navigation
  modal.focus();
  
  // Update navigation buttons
  updateModalNavButtons();
}

// Close modal
function closeModalHandler() {
  modal.classList.remove('is-visible');
  document.body.style.overflow = '';
  
  // Return focus to the gallery item that was clicked
  if (galleryItems[currentImageIndex]) {
    galleryItems[currentImageIndex].focus();
  }
}

// Navigate to previous image
function prevImage() {
  currentImageIndex = (currentImageIndex - 1 + galleryItems.length) % galleryItems.length;
  updateModalImage();
}

// Navigate to next image
function nextImage() {
  currentImageIndex = (currentImageIndex + 1) % galleryItems.length;
  updateModalImage();
}

// Update modal image and caption
function updateModalImage() {
  const item = galleryItems[currentImageIndex];
  const img = item.querySelector('img');
  
  // Fade out current image
  modalImage.style.opacity = '0';
  
  // After fade out, update image and fade in
  setTimeout(() => {
    modalImage.src = img.src;
    modalImage.alt = img.alt;
    modalCaption.textContent = item.getAttribute('aria-label') || img.alt;
    modalImage.style.opacity = '1';
  }, 200);
  
  // Update navigation buttons
  updateModalNavButtons();
}

// Update modal navigation buttons state
function updateModalNavButtons() {
  // Show/hide previous button
  if (currentImageIndex === 0) {
    prevButton.setAttribute('disabled', 'true');
    prevButton.setAttribute('aria-hidden', 'true');
  } else {
    prevButton.removeAttribute('disabled');
    prevButton.setAttribute('aria-hidden', 'false');
  }
  
  // Show/hide next button
  if (currentImageIndex === galleryItems.length - 1) {
    nextButton.setAttribute('disabled', 'true');
    nextButton.setAttribute('aria-hidden', 'true');
  } else {
    nextButton.removeAttribute('disabled');
    nextButton.setAttribute('aria-hidden', 'false');
  }
}

// Handle keyboard navigation in modal
function handleKeyDown(event) {
  if (!modal.classList.contains('is-visible')) return;
  
  switch (event.key) {
    case 'Escape':
      closeModalHandler();
      break;
    case 'ArrowLeft':
      prevImage();
      break;
    case 'ArrowRight':
      nextImage();
      break;
    case 'Tab':
      // Trap focus inside modal
      const focusableElements = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      
      if (event.shiftKey) {
        if (document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
      break;
  }
}

// Handle click outside modal to close
function handleOutsideClick(event) {
  if (event.target === modal) {
    closeModalHandler();
  }
}

// ===== HERO 360 VIEWER =====

function setHeroFrame(index) {
  if (!hero360Image) return;
  const total = heroFrames.length;
  const nextIndex = ((index % total) + total) % total;
  heroFrameIndex = nextIndex;
  hero360Image.src = heroFrames[nextIndex];
  hero360Image.setAttribute('data-frame-index', String(nextIndex));
}

function handleHeroPointerMove(event) {
  if (!hero360Container || !hero360Image) return;
  heroIsUserInteracting = true;

  const rect = hero360Container.getBoundingClientRect();
  const clientX = event.touches && event.touches.length ? event.touches[0].clientX : event.clientX;
  const relativeX = Math.min(Math.max(clientX - rect.left, 0), rect.width);
  const ratio = relativeX / rect.width;
  const frame = Math.floor(ratio * heroFrames.length);
  setHeroFrame(frame);
}

function startHeroAutoRotate() {
  if (!hero360Image || heroAutoRotateInterval) return;
  heroAutoRotateInterval = window.setInterval(() => {
    if (heroIsUserInteracting) return;
    setHeroFrame(heroFrameIndex + 1);
  }, 900);
}

function stopHeroAutoRotate() {
  if (heroAutoRotateInterval) {
    window.clearInterval(heroAutoRotateInterval);
    heroAutoRotateInterval = null;
  }
}

function initHero360() {
  if (!hero360Container || !hero360Image) return;

  // Ensure starting frame is the second uploaded image (open box)
  setHeroFrame(0);

  hero360Container.addEventListener('mousemove', handleHeroPointerMove);
  hero360Container.addEventListener('touchmove', handleHeroPointerMove, { passive: true });

  hero360Container.addEventListener('mouseenter', () => {
    heroIsUserInteracting = false;
    startHeroAutoRotate();
  });

  hero360Container.addEventListener('mouseleave', () => {
    heroIsUserInteracting = false;
  });

  // Start gentle autoplay once images have likely loaded
  startHeroAutoRotate();
}

// Add header shadow on scroll
function handleScroll() {
  if (window.scrollY > 10) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  
  // Show/hide back to top button
  if (window.scrollY > 300) {
    backToTopButton.classList.add('show');
  } else {
    backToTopButton.classList.remove('show');
  }
}

// Scroll to top function
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      // Close mobile menu if open
      closeMobileMenu();
      
      // Calculate header height for offset
      const headerHeight = document.querySelector('.header').offsetHeight;
      const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
      
      // Update URL without jumping
      if (history.pushState) {
        history.pushState(null, null, targetId);
      } else {
        window.location.hash = targetId;
      }
    }
  });
});

// Create and style back to top button
function createBackToTopButton() {
  backToTopButton.innerHTML = `
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M18 15l-6-6-6 6"/>
    </svg>
  `;
  
  backToTopButton.setAttribute('aria-label', 'Back to top');
  backToTopButton.className = 'back-to-top';
  
  // Style the button
  const style = document.createElement('style');
  style.textContent = `
    .back-to-top {
      position: fixed;
      bottom: 2rem;
      right: 2rem;
      width: 3rem;
      height: 3rem;
      background-color: var(--primary-color);
      color: white;
      border: none;
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
      cursor: pointer;
      opacity: 0;
      visibility: hidden;
      transition: all 0.3s ease;
      box-shadow: var(--shadow-md);
      z-index: 99;
    }
    
    .back-to-top:hover {
      background-color: var(--primary-dark);
      transform: translateY(-3px);
    }
    
    .back-to-top.show {
      opacity: 1;
      visibility: visible;
    }
    
    .back-to-top svg {
      width: 1.5rem;
      height: 1.5rem;
    }
  `;
  
  document.head.appendChild(style);
  document.body.appendChild(backToTopButton);
  
  // Add click event
  backToTopButton.addEventListener('click', scrollToTop);
}

// Initialize animations on scroll
function initAnimations() {
  const animateElements = document.querySelectorAll('.animate-on-scroll');
  
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fade-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  animateElements.forEach(element => {
    observer.observe(element);
  });
}

// Initialize the application
function init() {
  // Mobile navigation
  if (mobileNavToggle) {
    mobileNavToggle.addEventListener('click', toggleMobileMenu);
  }
  
  // Close mobile menu when clicking on a nav link
  navLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });
  
  // Contact form
  if (contactForm) {
    contactForm.addEventListener('submit', handleSubmit);
  }
  
  // Gallery modal
  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => openModal(index));
    
    // Add keyboard support for gallery items
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(index);
      }
    });
  });
  
  // Modal events
  if (closeModal) closeModal.addEventListener('click', closeModalHandler);
  if (prevButton) prevButton.addEventListener('click', prevImage);
  if (nextButton) nextButton.addEventListener('click', nextImage);
  
  // Keyboard navigation
  document.addEventListener('keydown', handleKeyDown);
  
  // Close modal when clicking outside
  modal.addEventListener('click', handleOutsideClick);
  
  // Header scroll effect
  window.addEventListener('scroll', handleScroll);
  
  // Initialize scroll position
  handleScroll();
  
  // Create back to top button
  createBackToTopButton();
  
  // Initialize animations
  if (window.IntersectionObserver) {
    initAnimations();
  }
  
  // Add animation classes to elements
  document.querySelectorAll('section').forEach((section, index) => {
    section.classList.add('animate-on-scroll');
  });
  
  // Add loading="lazy" to images below the fold
  const images = document.querySelectorAll('img[loading="lazy"]');
  if ('loading' in HTMLImageElement.prototype) {
    // Browser supports loading="lazy"
    images.forEach(img => {
      img.loading = 'lazy';
    });
  } else {
    // Fallback for browsers that don't support loading="lazy"
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          observer.unobserve(img);
        }
      });
    });
    
    images.forEach(img => {
      if (img.hasAttribute('data-src')) {
        imageObserver.observe(img);
      }
    });
  }

  // Initialize hero 360 viewer
  initHero360();
}

// Initialize the app when the DOM is fully loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Service Worker Registration
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').then(registration => {
      console.log('ServiceWorker registration successful');
    }).catch(err => {
      console.log('ServiceWorker registration failed: ', err);
    });
  });
}
