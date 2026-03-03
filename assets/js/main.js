// =========================
// WhatsApp desde formulario (Imprenta) — FIX NOMBRES
// =========================
const waBtn = document.getElementById("btnWhatsForm");
const form = document.getElementById("quoteForm");

if (waBtn && form) {
  waBtn.addEventListener("click", () => {
    const fd = new FormData(form);

    const nombre = (fd.get("name") || "").toString().trim();
    const empresa = (fd.get("company") || "").toString().trim();
    const contacto = (fd.get("contact") || "").toString().trim();
    const ciudad = (fd.get("city") || "").toString().trim();
    const mensaje = (fd.get("message") || "").toString().trim();

    const txt =
      "Hola Boxfox1, vengo de imprenta.boxfox1.com y quiero cotizar material industrial.\n\n" +
      (nombre ? `Nombre: ${nombre}\n` : "") +
      (empresa ? `Empresa: ${empresa}\n` : "") +
      (contacto ? `Contacto: ${contacto}\n` : "") +
      (ciudad ? `Ciudad: ${ciudad}\n` : "") +
      (mensaje ? `\nRequerimiento:\n${mensaje}\n` : "");

    const url = "https://wa.me/524444989198?text=" + encodeURIComponent(txt);
    window.open(url, "_blank", "noopener");
  });
}