/* Home page: reveal on scroll, category filter.
 * Kept in a file so the Content-Security-Policy needs no inline-script exception. */
const reveals = document.querySelectorAll('.reveal');
const obs = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 100);
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
reveals.forEach(el => obs.observe(el));

// Category filtering
const filterBtns = document.querySelectorAll('.cat[data-filter]');
const storyCards = document.querySelectorAll('.card[data-cat]');
const storiesSection = document.getElementById('stories');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const f = btn.getAttribute('data-filter');
    filterBtns.forEach(b => b.classList.toggle('is-active', b === btn));
    storyCards.forEach(card => {
      const show = f === 'all' || card.getAttribute('data-cat') === f;
      card.classList.toggle('is-hidden', !show);
    });
    if (storiesSection) {
      storiesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
