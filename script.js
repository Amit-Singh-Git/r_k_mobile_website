document.documentElement.classList.add('js');

const header = document.querySelector('header');

if (header) {
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

const waForm = document.getElementById('wa-form');
const waInput = document.getElementById('wa-input');

if (waForm && waInput) {
  const defaultMsg =
    'Hello R K Mobile, I want to ask about a phone and available offers.';

  waForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = waInput.value.trim() || defaultMsg;
    const url = `https://wa.me/918210550830?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    waInput.value = '';
  });
}

const revealEls = document.querySelectorAll('[data-reveal]');

if (revealEls.length) {
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, io) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
}
