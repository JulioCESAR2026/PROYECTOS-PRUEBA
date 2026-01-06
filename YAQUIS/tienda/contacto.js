document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".contact-form");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    if (!nombre || !email || !mensaje) {
      return;
    }

    // Animación de éxito
    const btn = form.querySelector("button");
    const originalText = btn.innerText;

    btn.innerText = "¡Enviado con éxito!";
    btn.style.background = "#4caf50";
    btn.disabled = true;

    setTimeout(() => {
      alert("¡Gracias por tu mensaje, " + nombre + "! Nos pondremos en contacto pronto.");
      btn.innerText = originalText;
      btn.style.background = "";
      btn.disabled = false;
      form.reset();
    }, 1000);
  });
});