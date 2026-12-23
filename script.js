const menuButton = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');
const navWrap = document.querySelector('.nav-wrap');

menuButton?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

navLinks?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

// Replace this with your YouTube vlog URL.
const youtubeUrl = 'https://www.youtube.com/watch?v=rvqHZ3QPOJs';
const youtubeLinks = [document.querySelector('#youtube-link'), document.querySelector('#youtube-card')];
youtubeLinks.forEach((link) => link?.setAttribute('href', youtubeUrl));

window.addEventListener('scroll', () => {
  navWrap?.classList.toggle('scrolled', window.scrollY > 80);
}, { passive: true });

window.addEventListener('load', () => {
  document.querySelectorAll('.hero .reveal').forEach((element) => {
    requestAnimationFrame(() => element.classList.add('visible'));
  });
});

const dayTabs = document.querySelectorAll('.day-tab');
const dayPanels = document.querySelectorAll('.itinerary-panel');

dayTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    dayTabs.forEach((item) => {
      item.classList.remove('active');
      item.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');

    dayPanels.forEach((panel) => {
      const isActive = panel.id === tab.dataset.day;
      panel.hidden = !isActive;
      panel.classList.toggle('active', isActive);
    });
  });
});

const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox?.querySelector('img');
const lightboxClose = lightbox?.querySelector('.lightbox-close');
const lightboxPrev = lightbox?.querySelector('.lightbox-prev');
const lightboxNext = lightbox?.querySelector('.lightbox-next');
const lightboxCounter = lightbox?.querySelector('.lightbox-counter');
let galleryPhotos = [];
let currentPhoto = 0;

function showPhoto(index) {
  if (!lightboxImage || !galleryPhotos.length) return;
  currentPhoto = (index + galleryPhotos.length) % galleryPhotos.length;
  const photo = galleryPhotos[currentPhoto];
  lightboxImage.src = photo.src;
  lightboxImage.alt = photo.alt || 'Expanded portfolio image';
  if (lightboxCounter) lightboxCounter.textContent = `${currentPhoto + 1} / ${galleryPhotos.length}`;
}

function openGallery(button) {
  if (!lightbox) return;
  const images = button.dataset.gallery?.split('|').map((src) => src.trim()).filter(Boolean) || [];
  galleryPhotos = images.length
    ? images.map((src) => ({ src, alt: button.querySelector('img')?.alt || 'Journal photo' }))
    : [{ src: button.querySelector('img')?.src, alt: button.querySelector('img')?.alt }];
  showPhoto(0);
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
  lightboxClose?.focus();
}

function openLightbox(image) {
  galleryPhotos = [{ src: image.src, alt: image.alt }];
  showPhoto(0);
  lightbox?.classList.add('open');
  document.body.style.overflow = 'hidden';
  lightboxClose?.focus();
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

document.querySelectorAll('.journal-image').forEach((button) => {
  button.addEventListener('click', () => openGallery(button));
});

document.querySelectorAll('.mosaic figure img').forEach((image) => {
  image.addEventListener('click', () => openLightbox(image));
});
lightboxPrev?.addEventListener('click', () => showPhoto(currentPhoto - 1));
lightboxNext?.addEventListener('click', () => showPhoto(currentPhoto + 1));
lightboxClose?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowLeft') showPhoto(currentPhoto - 1);
  if (event.key === 'ArrowRight') showPhoto(currentPhoto + 1);
});

const guideLinks = [...document.querySelectorAll('.section-guide a')];
const guideSections = guideLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

const guideObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    guideLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
    });
  });
}, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
guideSections.forEach((section) => guideObserver.observe(section));

document.querySelectorAll('.certificate-frame').forEach((frame) => {
  frame.setAttribute('role', 'button');
  frame.setAttribute('tabindex', '0');
  frame.setAttribute('aria-label', 'Preview Michelle Capitan\'s Cebu Educational Tour certificate');
  const preview = () => {
    const certificateImage = frame.querySelector('.certificate-image');
    if (certificateImage) openLightbox(certificateImage);
  };
  frame.addEventListener('click', preview);
  frame.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      preview();
    }
  });
});

const photoReel = document.querySelector('.photo-reel');
const reelPrev = document.querySelector('.reel-prev');
const reelNext = document.querySelector('.reel-next');

if (photoReel) {
  const scrollReel = (direction) => {
    photoReel.scrollBy({ left: direction * Math.min(330, photoReel.clientWidth * 0.72), behavior: 'smooth' });
  };
  reelPrev?.addEventListener('click', () => scrollReel(-1));
  reelNext?.addEventListener('click', () => scrollReel(1));

  photoReel.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') scrollReel(-1);
    if (event.key === 'ArrowRight') scrollReel(1);
  });

  let isDragging = false;
  let startX = 0;
  let startScroll = 0;
  photoReel.addEventListener('pointerdown', (event) => {
    isDragging = true;
    startX = event.clientX;
    startScroll = photoReel.scrollLeft;
    photoReel.classList.add('dragging');
    photoReel.setPointerCapture(event.pointerId);
  });
  photoReel.addEventListener('pointermove', (event) => {
    if (!isDragging) return;
    photoReel.scrollLeft = startScroll - (event.clientX - startX);
  });
  photoReel.addEventListener('pointerup', () => {
    isDragging = false;
    photoReel.classList.remove('dragging');
  });
}

document.querySelectorAll('.reel-card').forEach((card) => {
  card.style.cursor = 'zoom-in';
  card.addEventListener('click', () => {
    const image = card.querySelector('img');
    if (image) openLightbox(image);
  });
});

const journalSlides = [...document.querySelectorAll('.journal-slide')];
const journalDots = [...document.querySelectorAll('.journal-dot')];
const journalPrev = document.querySelector('.journal-prev');
const journalNext = document.querySelector('.journal-next');
const journalCarousel = document.querySelector('.journal-carousel');
let currentJournalSlide = 0;

function showJournalSlide(index) {
  if (!journalSlides.length) return;
  currentJournalSlide = (index + journalSlides.length) % journalSlides.length;
  journalSlides.forEach((slide, slideIndex) => slide.classList.toggle('active', slideIndex === currentJournalSlide));
  journalDots.forEach((dot, dotIndex) => dot.classList.toggle('active', dotIndex === currentJournalSlide));
}

journalPrev?.addEventListener('click', () => showJournalSlide(currentJournalSlide - 1));
journalNext?.addEventListener('click', () => showJournalSlide(currentJournalSlide + 1));
journalDots.forEach((dot) => dot.addEventListener('click', () => showJournalSlide(Number(dot.dataset.slide))));

journalCarousel?.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') showJournalSlide(currentJournalSlide - 1);
  if (event.key === 'ArrowRight') showJournalSlide(currentJournalSlide + 1);
});

let journalTouchStart = 0;
journalCarousel?.addEventListener('pointerdown', (event) => {
  journalTouchStart = event.clientX;
});
journalCarousel?.addEventListener('pointerup', (event) => {
  const distance = event.clientX - journalTouchStart;
  if (Math.abs(distance) > 55) showJournalSlide(currentJournalSlide + (distance < 0 ? 1 : -1));
});

document.querySelectorAll('.collage-card').forEach((card) => {
  card.addEventListener('click', () => {
    const collage = card.closest('.journal-collage');
    const cards = [...(collage?.querySelectorAll('.collage-card') || [])];
    galleryPhotos = cards.map((item) => {
      const image = item.querySelector('img');
      return { src: image.src.replace(/w=700/, 'w=1400'), alt: image.alt };
    });
    const selectedIndex = cards.indexOf(card);
    showPhoto(selectedIndex);
    lightbox?.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});
