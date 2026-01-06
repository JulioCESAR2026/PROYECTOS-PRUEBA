document.addEventListener("DOMContentLoaded", () => {
  // Manejo de carruseles premium
  const carousels = document.querySelectorAll(".carousel-container");

  carousels.forEach(carousel => {
    // Scroll suave con la rueda del mouse para mejorar la UX
    carousel.addEventListener("wheel", (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        carousel.scrollLeft += e.deltaY;
      }
    }, { passive: false });

    // Animación de entrada para las tarjetas cuando el carrusel es visible
    const cards = carousel.querySelectorAll(".burger-card");
    cards.forEach((card, index) => {
      card.style.opacity = "0";
      card.style.transform = "translateY(20px)";
      card.style.transition = `all 0.6s cubic-bezier(0.165, 0.84, 0.44, 1) ${index * 0.1}s`;

      setTimeout(() => {
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
      }, 100);
    });
  });

});
