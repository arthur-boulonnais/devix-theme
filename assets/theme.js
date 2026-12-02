/* DEVIX — JavaScript du thème (vanilla, custom elements, sans dépendance). */

(() => {
  const DEVIX = (window.DEVIX = window.DEVIX || {});
  const routes = window.routes || {};
  const strings = window.themeStrings || {};
  const themeSettings = window.themeSettings || {};
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ------------------------------------------------------------------
     Dialogs : ouverture / fermeture animées (dialog natif = focus piégé,
     Échap, aria-modal). Le focus revient automatiquement au déclencheur.
     ------------------------------------------------------------------ */
  const dialogs = {
    open(dialog, opener) {
      if (!dialog || dialog.open) return;
      dialog._opener = opener || document.activeElement;
      dialog.classList.remove('is-closing');
      dialog.showModal();
      if (opener) opener.setAttribute('aria-expanded', 'true');
    },
    close(dialog) {
      if (!dialog || !dialog.open || dialog.classList.contains('is-closing')) return;
      const finish = () => {
        dialog.classList.remove('is-closing');
        dialog.close();
        const opener = dialog._opener;
        if (opener && opener.hasAttribute('aria-expanded')) opener.setAttribute('aria-expanded', 'false');
        if (opener && document.contains(opener)) opener.focus({ preventScroll: true });
      };
      if (reduceMotion.matches) return finish();
      dialog.classList.add('is-closing');
      dialog.addEventListener('animationend', finish, { once: true });
      setTimeout(() => dialog.open && dialog.classList.contains('is-closing') && finish(), 400);
    },
    bind(dialog) {
      dialog.addEventListener('cancel', (event) => {
        event.preventDefault();
        dialogs.close(dialog);
      });
      // Clic sur le fond (en dehors du contenu)
      dialog.addEventListener('click', (event) => {
        if (event.target === dialog) dialogs.close(dialog);
      });
    },
  };
  DEVIX.dialogs = dialogs;

  /* ------------------------------------------------------------------
     Menu mobile plein écran
     ------------------------------------------------------------------ */
  class MenuDrawer extends HTMLElement {
    connectedCallback() {
      this.dialog = this.querySelector('dialog');
      dialogs.bind(this.dialog);
      this.onOpenClick = (event) => {
        const opener = event.target.closest('[data-menu-open]');
        if (opener) dialogs.open(this.dialog, opener);
      };
      document.addEventListener('click', this.onOpenClick);
      this.querySelectorAll('[data-menu-close]').forEach((btn) =>
        btn.addEventListener('click', () => dialogs.close(this.dialog))
      );
      this.desktop = window.matchMedia('(min-width: 990px)');
      this.onBreakpoint = () => this.desktop.matches && this.dialog.open && this.dialog.close();
      this.desktop.addEventListener('change', this.onBreakpoint);
    }
    disconnectedCallback() {
      document.removeEventListener('click', this.onOpenClick);
      this.desktop.removeEventListener('change', this.onBreakpoint);
    }
  }
  customElements.define('menu-drawer', MenuDrawer);

  /* ------------------------------------------------------------------
     Panier : API Cart AJAX + Section Rendering API
     ------------------------------------------------------------------ */
  const cart = {
    sectionIds() {
      const ids = [...document.querySelectorAll('[data-cart-section]')].map((el) => el.dataset.cartSection);
      return [...new Set(ids)];
    },

    async request(url, body) {
      const sections = cart.sectionIds();
      let init;
      if (body instanceof FormData) {
        body.append('sections', sections.join(','));
        body.append('sections_url', window.location.pathname);
        init = { method: 'POST', headers: { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest' }, body };
      } else {
        init = {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...body, sections: sections.join(','), sections_url: window.location.pathname }),
        };
      }
      cart.setBusy(true);
      try {
        const response = await fetch(url, init);
        const data = await response.json();
        if (!response.ok || data.status) {
          const error = new Error(data.description || data.message || strings.cartError);
          error.data = data;
          throw error;
        }
        if (data.sections) cart.render(data.sections);
        document.dispatchEvent(new CustomEvent('cart:updated', { detail: data }));
        return data;
      } finally {
        cart.setBusy(false);
      }
    },

    add(formData) {
      return cart.request(routes.cart_add_url + '.js', formData);
    },

    change(key, quantity) {
      return cart.request(routes.cart_change_url + '.js', { id: key, quantity });
    },

    setBusy(busy) {
      document.querySelectorAll('[data-cart-section]').forEach((el) => el.setAttribute('aria-busy', String(busy)));
      if (busy) cart.announce(strings.cartUpdating || '');
    },

    announce(message) {
      document.querySelectorAll('[data-cart-status]').forEach((el) => {
        el.textContent = '';
        if (message) requestAnimationFrame(() => (el.textContent = message));
      });
    },

    render(sections) {
      const parser = new DOMParser();
      Object.entries(sections).forEach(([id, html]) => {
        if (!html) return;
        const doc = parser.parseFromString(html, 'text/html');
        const fresh = doc.querySelector(`[data-cart-section="${id}"]`);
        if (!fresh) return;
        document.querySelectorAll(`[data-cart-section="${id}"]`).forEach((el) => el.replaceWith(fresh.cloneNode(true)));
      });
      cart.updateCount();
    },

    updateCount() {
      const source = document.querySelector('[data-cart-count-value]');
      if (!source) return;
      const count = Number(source.dataset.cartCountValue);
      const label = source.dataset.cartCountLabel;
      document.querySelectorAll('[data-cart-count]').forEach((el) => {
        el.textContent = count;
        el.hidden = count === 0;
      });
      document.querySelectorAll('[data-cart-link]').forEach((el) => el.setAttribute('aria-label', label));
    },

    showError(container, message) {
      const target = container && container.closest('[data-cart-section]');
      if (!target) return;
      let box = target.querySelector('[data-cart-error]');
      if (!box) {
        box = document.createElement('p');
        box.className = 'cart__error';
        box.setAttribute('data-cart-error', '');
        box.setAttribute('role', 'alert');
        (target.querySelector('.cart__items') || target).prepend(box);
      }
      box.textContent = message || strings.cartError;
    },
  };
  DEVIX.cart = cart;

  /* Lignes du panier : quantité et « Retirer » */
  class CartItems extends HTMLElement {
    connectedCallback() {
      this.addEventListener('click', (event) => {
        const remove = event.target.closest('[data-remove]');
        const step = event.target.closest('[data-qty-change]');
        if (remove) this.update(remove, 0);
        if (step) {
          const input = step.parentElement.querySelector('[data-qty-input]');
          const next = Math.max(0, Number(input.value) + Number(step.dataset.qtyChange));
          this.update(step, next);
        }
      });
      this.addEventListener('change', (event) => {
        const input = event.target.closest('[data-qty-input]');
        if (!input) return;
        const max = input.max ? Number(input.max) : Infinity;
        this.update(input, Math.min(max, Math.max(0, Number(input.value) || 0)));
      });
    }

    async update(control, quantity) {
      const line = control.closest('[data-line-key]');
      if (!line) return;
      const key = line.dataset.lineKey;
      const focusSelector = control.matches('[data-qty-change="1"]')
        ? '[data-qty-change="1"]'
        : control.matches('[data-qty-change="-1"]')
          ? '[data-qty-change="-1"]'
          : control.matches('[data-qty-input]')
            ? '[data-qty-input]'
            : null;
      const section = this.closest('[data-cart-section]');
      const sectionId = section && section.dataset.cartSection;
      try {
        await cart.change(key, quantity);
        // Restaure le focus sur le contrôle équivalent, sinon sur le premier élément utile
        const freshSection = document.querySelector(`[data-cart-section="${sectionId}"]`);
        if (!freshSection) return;
        const freshLine = freshSection.querySelector(`[data-line-key="${CSS.escape(key)}"]`);
        const target =
          (freshLine && focusSelector && freshLine.querySelector(focusSelector)) ||
          freshSection.querySelector('[data-line-key] a, .cart__empty a, [data-drawer-close]');
        if (target) target.focus({ preventScroll: true });
      } catch (error) {
        cart.showError(this, error.message);
      }
    }
  }
  customElements.define('cart-items', CartItems);

  /* Tiroir panier */
  class CartDrawer extends HTMLElement {
    connectedCallback() {
      this.dialog = this.querySelector('dialog');
      dialogs.bind(this.dialog);
      this.addEventListener('click', (event) => {
        if (event.target.closest('[data-drawer-close]')) dialogs.close(this.dialog);
      });
      this.onCartLink = (event) => {
        const link = event.target.closest('[data-cart-link]');
        if (!link || themeSettings.cartType !== 'drawer') return;
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        const menu = link.closest('dialog');
        if (menu && menu !== this.dialog) dialogs.close(menu);
        this.open(link);
      };
      document.addEventListener('click', this.onCartLink);
      this.onOpenRequest = (event) => this.open(event.detail && event.detail.opener);
      document.addEventListener('cart:open', this.onOpenRequest);
    }
    disconnectedCallback() {
      document.removeEventListener('click', this.onCartLink);
      document.removeEventListener('cart:open', this.onOpenRequest);
    }
    open(opener) {
      dialogs.open(this.dialog, opener);
      const close = this.dialog.querySelector('[data-drawer-close]');
      if (close) close.focus({ preventScroll: true });
    }
  }
  customElements.define('cart-drawer', CartDrawer);

  /* ------------------------------------------------------------------
     Hero logo fixe : fondu de couleur du logo selon la photo au centre de l'écran
     ------------------------------------------------------------------ */
  class HeroStickyLogo extends HTMLElement {
    connectedCallback() {
      const slides = [...this.querySelectorAll('[data-logo-color]')];
      if (reduceMotion.matches) {
        this.querySelectorAll('video[autoplay]').forEach((video) => {
          video.removeAttribute('autoplay');
          video.pause();
        });
      }
      if (!slides.length || !('IntersectionObserver' in window)) return;
      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const colors = { white: '#FFFFFF', black: 'var(--color-text)', accent: 'var(--color-accent)' };
            this.style.setProperty('--logo-color', colors[entry.target.dataset.logoColor] || colors.accent);
          });
        },
        { rootMargin: '-50% 0px -50% 0px', threshold: 0 }
      );
      slides.forEach((slide) => this.observer.observe(slide));

      // Les liens du header suivent la photo qui se trouve juste sous le header
      this.onScroll = () => {
        if (this.ticking) return;
        this.ticking = true;
        requestAnimationFrame(() => {
          this.ticking = false;
          const header = document.querySelector('[data-header]');
          const line = header ? header.getBoundingClientRect().bottom / 2 : 0;
          const current = slides.find((slide) => {
            const r = slide.getBoundingClientRect();
            return r.top <= line && r.bottom > line;
          });
          const white = current && current.dataset.logoColor === 'white';
          this.dataset.headerTone = white ? 'light' : this.dataset.headerToneDefault || 'dark';
        });
      };
      window.addEventListener('scroll', this.onScroll, { passive: true });
      this.onScroll();
    }
    disconnectedCallback() {
      if (this.observer) this.observer.disconnect();
      window.removeEventListener('scroll', this.onScroll);
    }
  }
  customElements.define('hero-sticky-logo', HeroStickyLogo);

  /* ------------------------------------------------------------------
     Défilement horizontal des grilles produits (boutons Précédent / Suivant)
     ------------------------------------------------------------------ */
  const updateCarouselNav = (list) => {
    const section = list.closest('.featured-collection');
    if (!section) return;
    const prev = section.querySelector('[data-carousel-prev]');
    const next = section.querySelector('[data-carousel-next]');
    if (prev) prev.disabled = list.scrollLeft <= 2;
    if (next) next.disabled = list.scrollLeft + list.clientWidth >= list.scrollWidth - 2;
  };
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-carousel-prev], [data-carousel-next]');
    if (!button) return;
    const list = document.getElementById(button.getAttribute('aria-controls'));
    if (!list) return;
    const direction = button.hasAttribute('data-carousel-next') ? 1 : -1;
    list.scrollBy({ left: direction * list.clientWidth * 0.8, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  });
  const initCarousels = () => {
    document.querySelectorAll('.product-grid--carousel').forEach((list) => {
      if (!list._navBound) {
        list.addEventListener('scroll', () => updateCarouselNav(list), { passive: true });
        list._navBound = true;
      }
      updateCarouselNav(list);
    });
  };
  document.addEventListener('DOMContentLoaded', initCarousels);
  document.addEventListener('shopify:section:load', initCarousels);
  window.addEventListener('resize', initCarousels, { passive: true });

  /* ------------------------------------------------------------------
     Sélecteur pays / langue : envoi automatique
     ------------------------------------------------------------------ */
  class LocalizationForm extends HTMLElement {
    connectedCallback() {
      this.addEventListener('change', (event) => {
        if (event.target.matches('select')) this.querySelector('form').submit();
      });
    }
  }
  customElements.define('localization-form', LocalizationForm);

  /* ------------------------------------------------------------------
     Header : filet au scroll + mode transparent sur le hero de l'accueil
     ------------------------------------------------------------------ */
  const initHeader = () => {
    const header = document.querySelector('[data-header]');
    if (!header) return;

    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 2);
    onScroll();
    if (!header._scrollBound) {
      window.addEventListener('scroll', onScroll, { passive: true });
      header._scrollBound = true;
    }

    if (header._heroObserver) header._heroObserver.disconnect();
    const hero = document.querySelector('#MainContent > .shopify-section:first-child [data-header-overlay]');
    if (!hero) {
      header.classList.remove('is-solid');
      return;
    }
    if (!('IntersectionObserver' in window)) {
      header.classList.add('is-solid');
      return;
    }
    const headerHeight = Math.round(header.getBoundingClientRect().height);
    header._heroObserver = new IntersectionObserver(
      ([entry]) => header.classList.toggle('is-solid', !entry.isIntersecting),
      { rootMargin: `-${headerHeight}px 0px 0px 0px`, threshold: 0 }
    );
    header._heroObserver.observe(hero);
  };

  /* ------------------------------------------------------------------
     Fondu à l'apparition : [data-fade] reçoit .is-visible à l'entrée dans l'écran
     ------------------------------------------------------------------ */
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

  const init = () => {
    initHeader();
    initFade();
  };

  /* Lien « Modifier mes préférences cookies » (#preferences-cookies, dans une page ou un menu) :
     rouvre le panneau du bandeau cookies de Shopify. */
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href$="#preferences-cookies"]');
    if (!link || !window.privacyBanner || typeof window.privacyBanner.showPreferences !== 'function') return;
    event.preventDefault();
    window.privacyBanner.showPreferences();
  });

  document.addEventListener('DOMContentLoaded', init);
  document.addEventListener('shopify:section:load', init);
  document.addEventListener('shopify:section:unload', () => setTimeout(initHeader));
  document.addEventListener('shopify:section:reorder', initHeader);
})();
