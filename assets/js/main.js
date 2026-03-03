/* =========================================================
FILE: /assets/js/main.js  (Boxfox1 V3 baseline)
- Sticky header shadow
- Mobile drawer toggle
- Privacy modal (V3)
- WhatsApp from form (btnWhatsForm) + block empty message
========================================================= */

(() => {
  // Helpers
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // =========================
  // Header shadow on scroll
  // =========================
  const header = document.querySelector("[data-cabecera]");
  const setHeaderShadow = () => {
    if (!header) return;
    header.classList.toggle("is-shadow", window.scrollY > 6);
  };
  setHeaderShadow();
  window.addEventListener("scroll", setHeaderShadow, { passive: true });

  // =========================
  // Mobile panel (drawer)
  // =========================
  const navBtn = document.querySelector("[data-navbtn]");
  const panel = document.querySelector("[data-panel]");
  const openPanel = () => {
    if (!navBtn || !panel) return;
    panel.classList.add("is-open");
    panel.setAttribute("aria-hidden", "false");
    navBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  };
  const closePanel = () => {
    if (!navBtn || !panel) return;
    panel.classList.remove("is-open");
    panel.setAttribute("aria-hidden", "true");
    navBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  };
  const togglePanel = () => {
    if (!panel) return;
    panel.classList.contains("is-open") ? closePanel() : openPanel();
  };

  if (navBtn && panel) {
    navBtn.addEventListener("click", togglePanel);

    // Close when clicking any link inside panel
    $$(".panel__link", panel).forEach((a) => {
      a.addEventListener("click", () => closePanel());
    });

    // Close on ESC
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closePanel();
    });
  }

  // =========================
  // Privacy modal (V3)
  // =========================
  const modal = $("#privacyModal");
  const openPrivacyBtns = $$("[data-open-privacy]");
  const closePrivacyBtns = $$("[data-modal-close]");

  const openModal = () => {
    if (!modal) return;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    // focus first close button for accessibility
    const focusTarget = $(".modal__x", modal) || $("[data-modal-close]", modal);
    if (focusTarget) focusTarget.focus();
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  if (modal) {
    openPrivacyBtns.forEach((b) => b.addEventListener("click", openModal));
    closePrivacyBtns.forEach((b) => b.addEventListener("click", closeModal));

    // close on backdrop click (if any element has data-modal-close)
    modal.addEventListener("click", (e) => {
      const t = e.target;
      if (t && t.matches && t.matches("[data-modal-close]")) closeModal();
    });

    // close on ESC
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  // =========================
  // WhatsApp from form (Imprenta) — FIX + block empty
  // Requires:
  //  - <form id="quoteForm"> with fields:
  //    name="name", name="company", name="contact", name="city", name="message"
  //  - <button type="button" id="btnWhatsForm">...</button>
  // =========================
  const waBtn = $("#btnWhatsForm");
  const form = $("#quoteForm");

  if (waBtn && form) {
    waBtn.addEventListener("click", () => {
      const fd = new FormData(form);

      const nombre = (fd.get("name") || "").toString().trim();
      const empresa = (fd.get("company") || "").toString().trim();
      const contacto = (fd.get("contact") || "").toString().trim();
      const ciudad = (fd.get("city") || "").toString().trim();
      const mensaje = (fd.get("message") || "").toString().trim();

      // Block empty message (required for quality)
      if (!mensaje) {
        window.alert("Por favor escribe una descripción para poder cotizar.");
        // Focus textarea if present
        const ta = form.querySelector('textarea[name="message"]');
        if (ta) ta.focus();
        return;
      }

      // Optional origin field (hidden) if you add it
      const origin = (fd.get("origin") || "imprenta.boxfox1.com")
        .toString()
        .trim();

      const txt =
        `Hola Boxfox1, vengo de ${origin} y quiero cotizar material industrial.\n\n` +
        (nombre ? `Nombre: ${nombre}\n` : "") +
        (empresa ? `Empresa: ${empresa}\n` : "") +
        (contacto ? `Contacto: ${contacto}\n` : "") +
        (ciudad ? `Ciudad: ${ciudad}\n` : "") +
        (mensaje ? `\nRequerimiento:\n${mensaje}\n` : "");

      const url = "https://wa.me/524444989198?text=" + encodeURIComponent(txt);
      window.open(url, "_blank", "noopener");
    });
  }
})();
