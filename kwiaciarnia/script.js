/* ==========================================================
   Magnolia Kwiaciarnia — script.js
   Funkcje strony: menu, filtry, wybór bukietu, podstrona zamówienia,
   przycisk "do góry", lightbox
   ========================================================== */
document.addEventListener('DOMContentLoaded', () => {
  // Rok w stopce
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Menu mobilne
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  if (menuToggle && nav) {
    const setMenu = (open) => {
      nav.classList.toggle('open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.textContent = open ? '×' : '☰';
    };
    menuToggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  }

  // Filtrowanie kategorii w ofercie
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const category = btn.dataset.filter;
      productCards.forEach((card) => {
        const match = category === 'all' || card.dataset.category === category;
        card.style.display = match ? '' : 'none';
      });
    });
  });

  // Wybór kompozycji -> podstrona z zamówieniem i płatnością
  document.querySelectorAll('.select-bouquet').forEach((button) => {
    button.addEventListener('click', () => {
      const card = button.closest('.product-card');
      if (!card) return;
      const params = new URLSearchParams({ bukiet: card.dataset.name, cena: card.dataset.price });
      window.location.href = `zamowienie.html?${params.toString()}`;
    });
  });

  // Podstrona zamówienia: pokaż wybrany bukiet
  const picked = document.getElementById('pickedBouquet');
  if (picked) {
    const q = new URLSearchParams(window.location.search);
    const name = q.get('bukiet');
    const price = q.get('cena');
    if (name) {
      document.getElementById('pickedName').textContent = name;
      document.getElementById('pickedPrice').textContent = price || '';
      const ref = document.querySelectorAll('.pay-ref');
      ref.forEach((el) => (el.textContent = `Magnolia – ${name}`));
      picked.hidden = false;
    }
  }

  // Kopiowanie danych do płatności
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      try { await navigator.clipboard.writeText(text); } catch (e) {
        const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select();
        try { document.execCommand('copy'); } catch (_) {} t.remove();
      }
      const old = btn.textContent;
      btn.textContent = 'Skopiowano ✓';
      setTimeout(() => (btn.textContent = old), 1800);
    });
  });

  // Przycisk "do góry"
  const backTop = document.getElementById('backTop');
  if (backTop) {
    window.addEventListener('scroll', () => backTop.classList.toggle('visible', window.scrollY > 500), { passive: true });
    backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // Lightbox galerii
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.gallery-grid img').forEach((img) => {
    img.addEventListener('click', () => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      if (lightboxCaption) lightboxCaption.textContent = img.alt;
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  };
  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });
});
