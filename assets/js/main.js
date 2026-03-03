  // =========================
  // WhatsApp desde formulario (Imprenta)
  // =========================
  const waBtn = document.getElementById("btnWhatsForm");
  const form = document.getElementById("quoteForm");
  if (waBtn && form) {
    waBtn.addEventListener("click", () => {
      const fd = new FormData(form);
      const nombre = (fd.get("nombre") || "").toString().trim();
      const empresa = (fd.get("empresa") || "").toString().trim();
      const telefono = (fd.get("telefono") || "").toString().trim();
      const ciudad = (fd.get("ciudad") || "").toString().trim();
      const mensaje = (fd.get("mensaje") || "").toString().trim();

      const txt =
        "Hola Boxfox1, vengo de imprenta.boxfox1.com y quiero cotizar material industrial.\n\n" +
        (nombre ? `Nombre: ${nombre}\n` : "") +
        (empresa ? `Empresa: ${empresa}\n` : "") +
        (telefono ? `Teléfono: ${telefono}\n` : "") +
        (ciudad ? `Ciudad: ${ciudad}\n` : "") +
        (mensaje ? `\nRequerimiento:\n${mensaje}\n` : "");

      const url = "https://wa.me/524444989198?text=" + encodeURIComponent(txt);
      window.open(url, "_blank", "noopener");
    });
  }