/* DEVIX — JavaScript du thème (vanilla, custom elements). */

(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* Fondu à l'apparition : [data-fade] reçoit .is-visible quand il entre dans l'écran. */
  const initFade = () => {
    const items = document.querySelectorAll('[data-fade]:not(.is-visible)');
    if (!document.body.classList.contains('has-animations') || reduceMotion.matches || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px' }
    );
    items.forEach((el) => observer.observe(el));
  };

  document.addEventListener('DOMContentLoaded', initFade);
  document.addEventListener('shopify:section:load', initFade);
})();
