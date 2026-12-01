/* DEVIX — fiche produit : taille, ajout au panier, carrousel mobile, zoom, recommandations. */

(() => {
  const strings = window.themeStrings || {};
  const DEVIX = window.DEVIX || {};

  const escapeHtml = (value) =>
    String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  /* ------------------------------------------------------------------
     Page produit
     ------------------------------------------------------------------ */
  class ProductPage extends HTMLElement {
    connectedCallback() {
      this.form = this.querySelector('form.product-form');
      if (!this.form) return;
      const json = this.querySelector('[data-product-variants]');
      this.variants = json ? JSON.parse(json.textContent) : [];
      this.idInput = this.form.querySelector('[data-variant-id]');
      this.button = this.form.querySelector('[data-add-button]');
      this.label = this.form.querySelector('[data-add-label]');
      this.error = this.form.querySelector('[data-form-error]');
      this.price = this.querySelector('[data-product-price]');
      this.fieldsets = [...this.form.querySelectorAll('[data-option-position]')];

      this.form.addEventListener('change', (event) => {
        if (event.target.matches('input[type="radio"]')) this.onOptionChange();
      });
      this.form.addEventListener('submit', (event) => this.onSubmit(event));

      const guideLink = this.querySelector('[data-size-guide-link]');
      if (guideLink) {
        guideLink.addEventListener('click', (event) => {
          const target = document.querySelector(guideLink.getAttribute('href'));
          if (!target) return;
          event.preventDefault();
          target.open = true;
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
          target.querySelector('summary').focus({ preventScroll: true });
        });
      }

      this.initLightbox();
      if (this.fieldsets.length) this.refreshAvailability();
    }

    selectedValues() {
      return this.fieldsets.map((fieldset) => {
        const checked = fieldset.querySelector('input:checked');
        return { position: Number(fieldset.dataset.optionPosition), value: checked ? checked.value : null, fieldset };
      });
    }

    findVariant(selection) {
      return this.variants.find((variant) =>
        selection.every((s) => s.value === null || variant.options[s.position - 1] === s.value)
      );
    }

    /* Barre les tailles indisponibles compte tenu des autres options choisies */
    refreshAvailability() {
      const selection = this.selectedValues();
      selection.forEach(({ position, fieldset }) => {
        fieldset.querySelectorAll('input[type="radio"]').forEach((input) => {
          const test = selection.map((s) => (s.position === position ? { ...s, value: input.value } : s));
          const match = this.variants.some(
            (variant) => variant.available && test.every((s) => s.value === null || variant.options[s.position - 1] === s.value)
          );
          input.toggleAttribute('data-unavailable', !match);
          const hint = input.parentElement.querySelector('[data-sold-out-hint]');
          if (hint) hint.hidden = match;
        });
      });
    }

    onOptionChange() {
      this.hideError();
      this.refreshAvailability();
      const selection = this.selectedValues();
      const complete = selection.every((s) => s.value !== null);
      const variant = complete ? this.findVariant(selection) : null;
      this.currentVariant = variant;
      this.idInput.value = variant ? variant.id : '';

      if (!variant) {
        this.setButton(complete ? 'unavailable' : 'add');
        return;
      }
      this.renderPrice(variant);
      this.setButton(variant.available ? 'add' : 'soldout');
      const url = new URL(window.location.href);
      url.searchParams.set('variant', variant.id);
      window.history.replaceState({}, '', url.toString());
    }

    renderPrice(variant) {
      if (!this.price) return;
      let html = `<span class="price"><span class="price__regular">${escapeHtml(variant.price)}</span>`;
      if (variant.compare_at_price) {
        html += `<s class="price__compare"><span class="visually-hidden">${escapeHtml(strings.regularPrice || '')}</span>${escapeHtml(variant.compare_at_price)}</s>`;
      }
      if (!variant.available) html += `<span class="price__sold-out">${escapeHtml(strings.soldOut)}</span>`;
      html += '</span>';
      this.price.innerHTML = html;
    }

    setButton(state) {
      const labels = { add: strings.addToCart, soldout: strings.soldOut, unavailable: strings.unavailable };
      this.label.textContent = labels[state];
      this.button.disabled = state !== 'add';
    }

    showError(message) {
      this.error.textContent = message;
      this.error.hidden = false;
    }

    hideError() {
      if (this.error) this.error.hidden = true;
    }

    async onSubmit(event) {
      // Pas de taille choisie : on guide plutôt que de bloquer
      if (!this.idInput.value) {
        event.preventDefault();
        const missing = this.selectedValues().find((s) => s.value === null);
        if (missing) {
          const legend = missing.fieldset.querySelector('legend span');
          const template = this.dataset.chooseError || '';
          this.showError(template.replace('%option%', legend ? legend.textContent.trim() : ''));
          const first = missing.fieldset.querySelector('input:not([data-unavailable])') || missing.fieldset.querySelector('input');
          missing.fieldset.scrollIntoView({ behavior: 'smooth', block: 'center' });
          if (first) first.focus({ preventScroll: true });
        }
        return;
      }
      if (!DEVIX.cart || window.themeSettings?.cartType !== 'drawer') return; // envoi classique
      event.preventDefault();
      this.hideError();
      this.button.setAttribute('aria-busy', 'true');
      const previous = this.label.textContent;
      this.label.textContent = strings.adding || previous;
      try {
        await DEVIX.cart.add(new FormData(this.form));
        document.dispatchEvent(new CustomEvent('cart:open', { detail: { opener: this.button } }));
        DEVIX.cart.announce(strings.itemAdded);
      } catch (error) {
        this.showError(error.message || strings.cartError);
      } finally {
        this.button.removeAttribute('aria-busy');
        this.label.textContent = previous;
      }
    }

    /* Zoom plein écran : les photos en grand, empilées ; on arrive sur celle cliquée */
    initLightbox() {
      const dialog = this.querySelector('[data-lightbox]');
      if (!dialog || !DEVIX.dialogs) return;
      DEVIX.dialogs.bind(dialog);
      this.querySelectorAll('[data-zoom-index]').forEach((button) => {
        button.addEventListener('click', () => {
          DEVIX.dialogs.open(dialog, button);
          const target = dialog.querySelector(`[data-lightbox-index="${button.dataset.zoomIndex}"]`);
          if (target) requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
          dialog.querySelector('[data-lightbox-close]').focus({ preventScroll: true });
        });
      });
      dialog.querySelector('[data-lightbox-close]').addEventListener('click', () => DEVIX.dialogs.close(dialog));
      // Un clic sur une photo agrandie referme le zoom
      dialog.querySelector('.lightbox__list').addEventListener('click', (event) => {
        if (event.target.tagName === 'IMG') DEVIX.dialogs.close(dialog);
      });
    }
  }
  customElements.define('product-page', ProductPage);

  /* ------------------------------------------------------------------
     Galerie : compteur « 1/5 » du carrousel mobile
     ------------------------------------------------------------------ */
  class MediaGallery extends HTMLElement {
    connectedCallback() {
      this.list = this.querySelector('.gallery__list');
      this.current = this.querySelector('[data-gallery-current]');
      if (!this.list || !this.current || !('IntersectionObserver' in window)) return;
      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) this.current.textContent = entry.target.dataset.index;
          });
        },
        { root: this.list, threshold: 0.6 }
      );
      this.list.querySelectorAll('.gallery__item').forEach((item) => this.observer.observe(item));
    }
    disconnectedCallback() {
      if (this.observer) this.observer.disconnect();
    }
  }
  customElements.define('media-gallery', MediaGallery);

  /* ------------------------------------------------------------------
     « Vous aimerez aussi » : chargées à l'approche (recommandations Shopify)
     ------------------------------------------------------------------ */
  class ProductRecommendations extends HTMLElement {
    connectedCallback() {
      const load = async () => {
        try {
          const response = await fetch(this.dataset.url);
          const html = await response.text();
          const doc = new DOMParser().parseFromString(html, 'text/html');
          const fresh = doc.querySelector('product-recommendations');
          if (fresh && fresh.innerHTML.trim()) {
            this.innerHTML = fresh.innerHTML;
            this.hidden = false;
          }
        } catch (error) {
          /* Recommandations facultatives : on n'affiche rien en cas d'échec */
        }
      };
      if (!('IntersectionObserver' in window)) return load();
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            observer.disconnect();
            load();
          }
        },
        { rootMargin: '0px 0px 600px 0px' }
      );
      observer.observe(this);
    }
  }
  customElements.define('product-recommendations', ProductRecommendations);
})();
