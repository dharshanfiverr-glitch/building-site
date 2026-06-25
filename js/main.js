/* ============================================
   BuildMaster Constructions - Main Script
   ============================================ */

'use strict';

// ===== LOADER ====
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
    initHeroParticles();
    initCounters();
    AOS.init({
      duration: 800,
      offset: 100,
      once: true,
      easing: 'ease-out-cubic'
    });
  }, 2200);
});

// ===== MOBILE NAV ====
const hamburger = document.getElementById('navHamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
  });
});

// ===== STICKY NAV ====
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > 80) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Active link
  document.querySelectorAll('.nav-link').forEach(link => {
    const section = document.querySelector(link.getAttribute('href'));
    if (section) {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 150 && rect.bottom >= 150) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });

  lastScroll = currentScroll;
});

// ===== THEME TOGGLE ====
const themeToggle = document.getElementById('themeToggle');

themeToggle.addEventListener('click', () => {
  const html = document.documentElement;
  const currentTheme = html.getAttribute('data-theme');
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  html.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
});

// Load saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
  document.documentElement.setAttribute('data-theme', savedTheme);
}

// ===== HERO PARTICLES ====
function initHeroParticles() {
  const container = document.getElementById('heroParticles');
  const particleCount = 50;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.classList.add('hero-particle');
    particle.style.left = Math.random() * 100 + '%';
    particle.style.width = particle.style.height = (Math.random() * 4 + 2) + 'px';
    particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
    particle.style.animationDelay = (Math.random() * 10) + 's';
    particle.style.opacity = Math.random() * 0.3 + 0.1;
    container.appendChild(particle);
  }
}

// ===== COUNTERS ====
function initCounters() {
  const counters = document.querySelectorAll('.counter-number, .stat-number');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const max = parseInt(target.getAttribute('data-count') || target.getAttribute('data-target'));
        animateCounter(target, max);
        observer.unobserve(target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
  let current = 0;
  const step = Math.ceil(target / 60);
  const interval = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(interval);
    }
    element.textContent = current;
  }, 30);
}

// ===== PROJECT FILTERING ====
const filterBtns = document.querySelectorAll('.filter-btn');
const projectItems = document.querySelectorAll('.project-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    projectItems.forEach(item => {
      const category = item.getAttribute('data-category');
      if (filter === 'all' || category === filter) {
        item.style.display = 'block';
        item.style.animation = 'fadeIn 0.4s ease forwards';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

// ===== PROJECT MODAL ====
const modal = document.getElementById('projectModal');
const modalClose = document.getElementById('projectModalClose');
const modalTitle = document.getElementById('projectModalTitle');
const modalLocation = document.getElementById('projectModalLocation');
const modalDesc = document.getElementById('projectModalDesc');
const modalYear = document.getElementById('projectModalYear');
const modalCategory = document.getElementById('projectModalCategory');

const projectDetails = {
  0: { title: 'Luxury Villa Complex', location: 'Beverly Hills, CA', desc: 'A stunning luxury villa complex featuring 12 custom-designed residences with panoramic views, smart home technology, and sustainable architecture. Each villa boasts premium finishes, private pools, and landscaped gardens.', year: '2024', category: 'Residential' },
  1: { title: 'Skyline Tower', location: 'New York, NY', desc: 'A 45-story commercial skyscraper with state-of-the-art office spaces, retail outlets, and a rooftop observation deck. The tower features energy-efficient systems and LEED Gold certification.', year: '2024', category: 'Commercial' },
  2: { title: 'Mega Industrial Park', location: 'Houston, TX', desc: 'A 500,000 sq. ft. industrial park with advanced manufacturing facilities, warehouse spaces, and logistics center. Built to withstand heavy industrial operations with top-tier safety systems.', year: '2023', category: 'Industrial' },
  3: { title: 'Penthouse Interior', location: 'Miami, FL', desc: 'Luxury penthouse interior design featuring custom millwork, marble flooring, smart lighting systems, and bespoke furniture. A perfect blend of modern aesthetics and functional living.', year: '2024', category: 'Interior' },
  4: { title: 'Grand Hyatt Hotel', location: 'Las Vegas, NV', desc: 'A 5-star hotel with 600 rooms, convention center, spa, and multiple dining venues. The project showcases our expertise in large-scale hospitality construction.', year: '2023', category: 'Commercial' },
  5: { title: 'Eco-Friendly Township', location: 'Portland, OR', desc: 'A sustainable residential township with 200+ homes featuring solar panels, rainwater harvesting, and community green spaces. A model for environmentally conscious living.', year: '2024', category: 'Residential' }
};

projectItems.forEach((item, index) => {
  item.addEventListener('click', () => {
    const details = projectDetails[index] || projectDetails[0];
    modalTitle.textContent = details.title;
    modalLocation.textContent = details.location;
    modalDesc.textContent = details.desc;
    modalYear.textContent = details.year;
    modalCategory.textContent = details.category;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

function closeModal() {
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// ===== TESTIMONIALS CAROUSEL ====
const track = document.getElementById('testimonialTrack');
const prevBtn = document.getElementById('testPrev');
const nextBtn = document.getElementById('testNext');
const dotsContainer = document.getElementById('testDots');
const cards = track.querySelectorAll('.testimonial-card');
let currentIndex = 0;
let autoSlide;

// Create dots
cards.forEach((_, index) => {
  const dot = document.createElement('button');
  dot.classList.add('testimonial-dot');
  if (index === 0) dot.classList.add('active');
  dot.addEventListener('click', () => goToSlide(index));
  dotsContainer.appendChild(dot);
});

function goToSlide(index) {
  currentIndex = index;
  track.style.transform = `translateX(-${currentIndex * 100}%)`;

  document.querySelectorAll('.testimonial-dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentIndex);
  });
}

prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + cards.length) % cards.length;
  goToSlide(currentIndex);
  resetAutoSlide();
});

nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % cards.length;
  goToSlide(currentIndex);
  resetAutoSlide();
});

function startAutoSlide() {
  autoSlide = setInterval(() => {
    currentIndex = (currentIndex + 1) % cards.length;
    goToSlide(currentIndex);
  }, 5000);
}

function resetAutoSlide() {
  clearInterval(autoSlide);
  startAutoSlide();
}

startAutoSlide();

// ===== FAQ ACCORDION ====
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const answer = item.querySelector('.faq-answer');
    const isActive = item.classList.contains('active');

    // Close all
    document.querySelectorAll('.faq-item').forEach(f => {
      f.classList.remove('active');
      f.querySelector('.faq-answer').style.maxHeight = '0';
    });

    if (!isActive) {
      item.classList.add('active');
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  });
});

// ===== COST CALCULATOR ====
const buildingType = document.getElementById('buildingType');
const areaSize = document.getElementById('areaSize');
const areaValue = document.getElementById('areaValue');
const materialQuality = document.getElementById('materialQuality');
const numFloors = document.getElementById('numFloors');
const floorsValue = document.getElementById('floorsValue');
const resultAmount = document.getElementById('resultAmount');

function calculateCost() {
  const type = buildingType.value;
  const area = parseInt(areaSize.value);
  const quality = materialQuality.value;
  const floors = parseInt(numFloors.value);

  // Base rates per sq ft
  const rates = {
    residential: { standard: 120, premium: 180, luxury: 250 },
    commercial: { standard: 150, premium: 220, luxury: 320 },
    industrial: { standard: 100, premium: 160, luxury: 240 }
  };

  const baseRate = rates[type][quality];
  const floorMultiplier = 1 + (floors - 1) * 0.08;
  const total = area * baseRate * floorMultiplier;

  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  });

  resultAmount.textContent = formatter.format(total);

  // Format area
  areaValue.textContent = area.toLocaleString() + ' sq. ft.';
  floorsValue.textContent = floors + (floors === 1 ? ' Floor' : ' Floors');
}

buildingType.addEventListener('change', calculateCost);
areaSize.addEventListener('input', calculateCost);
materialQuality.addEventListener('change', calculateCost);
numFloors.addEventListener('input', calculateCost);

calculateCost();

// ===== CONTACT FORM ====
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const btn = contactForm.querySelector('.btn');
  const originalText = btn.innerHTML;

  btn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin"></i>';
  btn.disabled = true;

  setTimeout(() => {
    btn.innerHTML = 'Message Sent! <i class="fas fa-check"></i>';
    btn.style.background = 'linear-gradient(135deg, #4cc978, #2d9e5a)';

    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.style.background = '';
      btn.disabled = false;
      contactForm.reset();
    }, 3000);
  }, 1500);
});

// ===== NEWSLETTER FORM ====
const newsletterForm = document.getElementById('newsletterForm');

newsletterForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = newsletterForm.querySelector('button');
  const input = newsletterForm.querySelector('input');

  btn.innerHTML = '<i class="fas fa-check"></i>';
  btn.style.background = 'linear-gradient(135deg, #4cc978, #2d9e5a)';

  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-paper-plane"></i>';
    btn.style.background = '';
    input.value = '';
  }, 2000);
});

// ===== BACK TO TOP ====
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.pageYOffset > 500) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== SMOOTH SCROLL FOR ANCHORS ====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== PARALLAX ON MOUSE MOVE ====
const hero = document.querySelector('.hero');
if (hero) {
  hero.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    hero.querySelector('.hero-content').style.transform = `translate(${x}px, ${y}px)`;
  });

  hero.addEventListener('mouseleave', () => {
    hero.querySelector('.hero-content').style.transform = 'translate(0, 0)';
  });
}

// ===== INTERSECTION OBSERVER FOR LIVE TRACKER ====
const trackerBars = document.querySelectorAll('.tracker-progress');
const trackerObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar = entry.target;
      const width = bar.style.width;
      bar.style.width = '0';
      setTimeout(() => { bar.style.width = width; }, 200);
      trackerObserver.unobserve(bar);
    }
  });
}, { threshold: 0.5 });

trackerBars.forEach(bar => trackerObserver.observe(bar));

// ===== KEYBOARD NAVIGATION ====
document.addEventListener('keydown', (e) => {
  // Close mobile menu on Escape
  if (e.key === 'Escape' && navMenu.classList.contains('active')) {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
  }
});

// ===== GALLERY LIGHTBOX ====
const galleryItems = document.querySelectorAll('.gallery-item');

const galleryLightbox = document.createElement('div');
galleryLightbox.classList.add('project-modal');
galleryLightbox.id = 'galleryLightbox';
galleryLightbox.innerHTML = `
  <div class="project-modal-content" style="max-width: 800px;">
    <button class="project-modal-close" id="galleryLightboxClose">
      <i class="fas fa-times"></i>
    </button>
    <div class="project-modal-image" id="galleryLightboxImage" style="height: 400px; font-size: 6rem;">
      <i class="fas fa-building"></i>
    </div>
    <div class="project-modal-details">
      <h3 id="galleryLightboxTitle">Project</h3>
      <p id="galleryLightboxDesc">Beautiful construction project by BuildMaster Constructions.</p>
    </div>
  </div>
`;
document.body.appendChild(galleryLightbox);

const galleryData = [
  { title: 'Commercial Tower', desc: 'A stunning commercial tower with modern glass facade and sustainable features.' },
  { title: 'Luxury Home', desc: 'Premium residential construction with custom architecture and premium finishes.' },
  { title: 'Industrial Plant', desc: 'State-of-the-art industrial facility built to the highest safety standards.' },
  { title: 'Hotel Project', desc: 'Luxury hospitality construction with world-class amenities and design.' },
  { title: 'Warehouse Complex', desc: 'Large-scale warehouse and logistics center with advanced infrastructure.' },
  { title: 'Interior Design', desc: 'Modern interior design showcasing premium materials and contemporary aesthetics.' }
];

galleryItems.forEach((item, index) => {
  item.addEventListener('click', () => {
    const data = galleryData[index] || galleryData[0];
    document.getElementById('galleryLightboxTitle').textContent = data.title;
    document.getElementById('galleryLightboxDesc').textContent = data.desc;
    document.getElementById('galleryLightbox').classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

document.getElementById('galleryLightboxClose').addEventListener('click', () => {
  document.getElementById('galleryLightbox').classList.remove('active');
  document.body.style.overflow = '';
});

galleryLightbox.addEventListener('click', (e) => {
  if (e.target === galleryLightbox) {
    galleryLightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
});

// ===== CONSOLE =====
console.log('%c BuildMaster Constructions ', 'background: #c9a84c; color: #0a1628; font-size: 1.2rem; font-weight: bold; padding: 8px 16px; border-radius: 4px;');
console.log('%c Building the Future with Excellence ', 'color: #c9a84c; font-size: 0.9rem;');