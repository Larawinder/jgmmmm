/* ══════════════════════════════════════════════
   JGM CONSTRUÇÕES — main.js
   [EDITAR: número real do WhatsApp]
══════════════════════════════════════════════ */

const WHATSAPP = '5541999999999'; // [EDITAR: número real com DDI+DDD sem espaços]

/* ── URL do WhatsApp ─────────────────────────── */
function waURL(msg) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
}

/* ── Wire todos os botões WhatsApp ──────────── */
function initWhatsApp() {
  document.querySelectorAll('.js-whatsapp').forEach(el => {
    const msg = el.dataset.msg || 'Olá! Gostaria de um orçamento da JGM Construções.';
    el.href = waURL(msg);
    el.target = '_blank';
    el.rel = 'noopener noreferrer';
  });
}

/* ══════════════════════════════════════════════
   HEADER: scroll + hambúrguer
══════════════════════════════════════════════ */
function initHeader() {
  const header    = document.getElementById('header');
  const hamburger = document.getElementById('hamburger');
  const nav       = document.getElementById('mainNav');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  hamburger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
}

/* ══════════════════════════════════════════════
   SCROLL REVEAL
══════════════════════════════════════════════ */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  els.forEach(el => observer.observe(el));
}

/* ══════════════════════════════════════════════
   CONTADOR ANIMADO
══════════════════════════════════════════════ */
function initCounters() {
  const counters = document.querySelectorAll('.stat-item__number');
  if (!counters.length) return;

  const easeOut = t => 1 - Math.pow(1 - t, 3);
  const DURATION = 1800;

  function animateCounter(el) {
    const rawTarget = el.dataset.target;
    const target    = parseInt(rawTarget, 10);
    if (isNaN(target)) return; // [EDITAR] placeholder não animado

    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const start  = performance.now();

    function step(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / DURATION, 1);
      const value    = Math.round(easeOut(progress) * target);
      el.textContent = prefix + value + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

/* ══════════════════════════════════════════════
   LIGHTBOX
══════════════════════════════════════════════ */
function initLightbox() {
  const lightbox  = document.getElementById('lightbox');
  const img       = document.getElementById('lightboxImg');
  const caption   = document.getElementById('lightboxCaption');
  const backdrop  = document.getElementById('lightboxBackdrop');
  const btnClose  = document.getElementById('lightboxClose');
  const btnPrev   = document.getElementById('lightboxPrev');
  const btnNext   = document.getElementById('lightboxNext');
  const items     = Array.from(document.querySelectorAll('.galeria__item'));

  if (!lightbox || !items.length) return;

  let current = 0;

  function open(index) {
    current = index;
    const item = items[current];
    img.src       = item.dataset.src;
    img.alt       = item.querySelector('img').alt;
    caption.textContent = item.dataset.caption || '';
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    btnClose.focus();
  }

  function close() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    img.src = '';
  }

  function prev() { open((current - 1 + items.length) % items.length); }
  function next() { open((current + 1) % items.length); }

  items.forEach((item, i) => {
    item.addEventListener('click', () => open(i));
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');
    item.setAttribute('aria-label', `Ampliar foto: ${item.dataset.caption || i + 1}`);
    item.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i); }
    });
  });

  btnClose.addEventListener('click', close);
  backdrop.addEventListener('click', close);
  btnPrev.addEventListener('click', prev);
  btnNext.addEventListener('click', next);

  document.addEventListener('keydown', e => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape')     close();
    if (e.key === 'ArrowLeft')  prev();
    if (e.key === 'ArrowRight') next();
  });
}

/* ══════════════════════════════════════════════
   BOTÃO FLUTUANTE WHATSAPP
══════════════════════════════════════════════ */
function initWaFloat() {
  const btn = document.getElementById('waFloat');
  if (!btn) return;

  let shown = false;
  window.addEventListener('scroll', () => {
    const shouldShow = window.scrollY > 300;
    if (shouldShow !== shown) {
      shown = shouldShow;
      btn.classList.toggle('visible', shown);
    }
  }, { passive: true });
}

/* ══════════════════════════════════════════════
   SCROLL SUAVE NAS ÂNCORAS
══════════════════════════════════════════════ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const id = link.getAttribute('href').slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const header = document.getElementById('header');
      const offset = header ? header.offsetHeight : 0;
      const top    = target.getBoundingClientRect().top + window.scrollY - offset - 8;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ══════════════════════════════════════════════
   ANO NO FOOTER
══════════════════════════════════════════════ */
function initYear() {
  const el = document.getElementById('footerYear');
  if (el) el.textContent = new Date().getFullYear();
}

/* ══════════════════════════════════════════════
   POPUP TRABALHE CONOSCO
══════════════════════════════════════════════ */
function initTrabalheConosco() {
  const btnOpen        = document.getElementById('btnOpenTrabalhe');
  const linkFooter     = document.getElementById('footerTrabalheLink');
  const popup          = document.getElementById('trabalhePopup');
  const btnClose       = document.getElementById('btnCloseTrabalhe');
  const btnSuccessClose = document.getElementById('btnSuccessClose');
  const form           = document.getElementById('trabalheForm');
  const formWrapper    = document.getElementById('trabalheFormWrapper');
  const successWrapper = document.getElementById('trabalheSuccess');
  
  const fileInput      = document.getElementById('trabCurriculo');
  const fileContainer  = document.getElementById('fileUploadContainer');
  const fileFilename   = document.getElementById('fileUploadFilename');
  
  const btnSubmit        = document.getElementById('btnSubmitTrabalhe');
  const btnSubmitText    = document.getElementById('btnSubmitTrabalheText');
  const btnSubmitSpinner = document.getElementById('btnSubmitTrabalheSpinner');

  if (!popup) return;

  function openPopup(e) {
    if (e) e.preventDefault();
    
    // Reset form and view states
    if (form) form.reset();
    if (fileFilename) fileFilename.textContent = 'Nenhum arquivo selecionado';
    if (formWrapper) formWrapper.hidden = false;
    if (successWrapper) successWrapper.hidden = true;

    // Show popup
    popup.hidden = false;
    // Short delay to allow browser to register hidden=false before opacity transition
    setTimeout(() => {
      popup.classList.add('open');
      popup.setAttribute('aria-hidden', 'false');
      document.body.classList.add('trabalhe-open');
      
      // Focus back button for accessibility
      if (btnClose) btnClose.focus();
    }, 10);
  }

  function closePopup() {
    popup.classList.remove('open');
    popup.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('trabalhe-open');
    
    // Wait for transition before hiding the element entirely
    setTimeout(() => {
      popup.hidden = true;
      // Focus back on the button that opened it
      if (btnOpen) btnOpen.focus();
    }, 400);
  }

  // Event listeners for opening
  if (btnOpen) btnOpen.addEventListener('click', openPopup);
  if (linkFooter) linkFooter.addEventListener('click', openPopup);

  // Event listeners for closing
  if (btnClose) btnClose.addEventListener('click', closePopup);
  if (btnSuccessClose) btnSuccessClose.addEventListener('click', closePopup);

  // Close with ESC key
  document.addEventListener('keydown', (e) => {
    if (!popup.hidden && e.key === 'Escape') {
      closePopup();
    }
  });

  // Drag and Drop styling and File input label updater
  if (fileInput) {
    fileInput.addEventListener('change', () => {
      if (fileInput.files.length > 0) {
        fileFilename.textContent = fileInput.files[0].name;
      } else {
        fileFilename.textContent = 'Nenhum arquivo selecionado';
      }
    });
  }

  if (fileContainer && fileInput) {
    ['dragenter', 'dragover'].forEach(eventName => {
      fileContainer.addEventListener(eventName, (e) => {
        e.preventDefault();
        fileContainer.classList.add('dragover');
      }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
      fileContainer.addEventListener(eventName, (e) => {
        e.preventDefault();
        fileContainer.classList.remove('dragover');
      }, false);
    });

    fileContainer.addEventListener('drop', (e) => {
      const dt = e.dataTransfer;
      const files = dt.files;
      if (files.length > 0) {
        fileInput.files = files;
        // Trigger change event to update filename
        fileInput.dispatchEvent(new Event('change'));
      }
    }, false);
  }

  // Form submission via AJAX Formspree
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Set button to loading state
      if (btnSubmit) btnSubmit.disabled = true;
      if (btnSubmitSpinner) btnSubmitSpinner.hidden = false;
      if (btnSubmitText) btnSubmitText.textContent = 'Enviando...';

      const data = new FormData(form);
      
      fetch(form.action, {
        method: form.method,
        body: data,
        headers: {
          'Accept': 'application/json'
        }
      })
      .then(response => {
        if (response.ok) {
          // Success
          if (formWrapper) formWrapper.hidden = true;
          if (successWrapper) successWrapper.hidden = false;
          form.reset();
          if (fileFilename) fileFilename.textContent = 'Nenhum arquivo selecionado';
          
          // Focus success card or success button for screen readers
          if (btnSuccessClose) btnSuccessClose.focus();
        } else {
          // Response error
          response.json().then(data => {
            if (data && Object.hasOwn(data, 'errors')) {
              alert(data.errors.map(error => error.message).join(", "));
            } else {
              alert("Ops! Ocorreu um erro ao enviar seu currículo. Verifique se o tamanho do arquivo não excede o limite e tente novamente.");
            }
          }).catch(() => {
            alert("Ops! Ocorreu um erro ao processar o envio. Tente novamente mais tarde.");
          });
        }
      })
      .catch(error => {
        // Network error
        alert("Erro de rede! Verifique sua conexão com a internet e tente novamente.");
      })
      .finally(() => {
        // Restore button state
        if (btnSubmit) btnSubmit.disabled = false;
        if (btnSubmitSpinner) btnSubmitSpinner.hidden = true;
        if (btnSubmitText) btnSubmitText.textContent = 'Enviar Candidatura';
      });
    });
  }
}

/* ══════════════════════════════════════════════
   INIT
══════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  initWhatsApp();
  initHeader();
  initScrollReveal();
  initCounters();
  initLightbox();
  initWaFloat();
  initSmoothScroll();
  initYear();
  initTrabalheConosco();
});
