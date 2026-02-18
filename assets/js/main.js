/* assets/js/main.js
   Boxfox1 Imprenta
   - Mobile nav toggle (sin bloquear scroll)
   - Smooth scroll con offset del header sticky
   - WhatsApp desde formulario (mensaje armado)
*/

(() => {
  // Año en footer (si existe)
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // ===== Mobile Nav =====
  const toggle = document.querySelector(".nav-toggle");
  const mobileMenu = document.querySelector(".nav-mobile");

  if (toggle && mobileMenu) {
    const closeMenu = () => {
      mobileMenu.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
    };

    const openMenu = () => {
      mobileMenu.hidden = false;
      toggle.setAttribute("aria-expanded", "true");
    };

    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      if (expanded) closeMenu();
      else openMenu();
    });

    // Cierra al hacer click en un link dentro del menú móvil
    mobileMenu.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => closeMenu());
    });

    // Cierra con ESC
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });

    // Cierra si se cambia a desktop
    window.addEventListener("resize", () => {
      if (window.innerWidth >= 860) closeMenu();
    });

    // Cierra al click fuera
    document.addEventListener("click", (e) => {
      if (mobileMenu.hidden) return;
      const t = e.target;
      if (!(t instanceof Node)) return;
      if (!mobileMenu.contains(t) && !toggle.contains(t)) closeMenu();
    });
  }

  // ===== Smooth Scroll (anchors) =====
  const header = document.querySelector(".site-header");
  const headerOffset = () => (header ? header.offsetHeight + 12 : 80);

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const href = a.getAttribute("href");
      if (!href || href === "#") return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      const top =
        target.getBoundingClientRect().top + window.scrollY - headerOffset();
      window.scrollTo({ top, behavior: "smooth" });
    });
  });

  // ===== WhatsApp desde formulario =====
  const btnWhats = document.getElementById("btnWhatsForm");
  if (btnWhats) {
    btnWhats.addEventListener("click", () => {
      const getVal = (id) => (document.getElementById(id)?.value || "").trim();

      const nombre = getVal("nombre");
      const empresa = getVal("empresa");
      const telefono = getVal("telefono");
      const ciudad = getVal("ciudad");
      // en tu index el textarea es "mensaje"
      const requerimiento = getVal("mensaje");

      // Mínimos para enviar por WA
      if (!nombre || !requerimiento) {
        alert("Completa al menos tu Nombre y el Mensaje (requerimiento).");
        return;
      }

      const lines = [
        "IMPRENTA.boxfox1.com | Solicitud de cotización",
        "",
        `Nombre: ${nombre}`,
        `Empresa: ${empresa || "-"}`,
        `Tel/Whats: ${telefono || "-"}`,
        `Ciudad: ${ciudad || "-"}`,
        "",
        "Mensaje / Requerimiento:",
        requerimiento,
      ];

      const msg = encodeURIComponent(lines.join("\n"));
      const url = `https://wa.me/4444989198?text=${msg}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }
})();
