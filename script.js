const links = document.querySelectorAll('a[href^="#"]');
links.forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const target = entry.target;
    if (entry.isIntersecting) {
      target.classList.add('fade-in');
      target.classList.remove('blurred');
    } else {
      target.classList.add('blurred');
    }
  });
}, { threshold: 0.15 });

const animatedElements = document.querySelectorAll('.hero-content, section, .service-card, .skill-chip');
animatedElements.forEach(el => {
  el.classList.add('blurred');
  observer.observe(el);
});

const modal = document.getElementById('video-modal');
const modalVideo = document.getElementById('modal-video');
const closeButton = document.getElementById('modal-close');
const portfolioItems = document.querySelectorAll('.portfolio-item');
const previewVideos = document.querySelectorAll('.portfolio-item .preview-video');

const updateModalSource = (item) => {
  const videoId = item.dataset.videoId;
  if (!videoId) return;
  const embedUrl = `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&autoplay=1&playsinline=1`;
  modalVideo.src = embedUrl;
};

const previewObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const video = entry.target;
    if (entry.isIntersecting) {
      video.play().catch(() => {});
    } else {
      video.pause();
      video.currentTime = 0;
    }
  });
}, { threshold: 0.45 });

previewVideos.forEach(video => {
  previewObserver.observe(video);
});

portfolioItems.forEach(item => {
  item.addEventListener('click', () => {
    previewVideos.forEach(video => video.pause());
    updateModalSource(item);
    modal.style.display = 'flex';
  });
});

const closeModal = () => {
  modal.style.display = 'none';
  modalVideo.src = '';
  previewVideos.forEach(video => {
    if (video.getBoundingClientRect().top >= 0 && video.getBoundingClientRect().bottom <= window.innerHeight) {
      video.play().catch(() => {});
    }
  });
};

closeButton.addEventListener('click', closeModal);
modal.addEventListener('click', event => {
  if (event.target === modal) closeModal();
});
