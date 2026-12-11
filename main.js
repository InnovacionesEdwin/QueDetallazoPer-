/* =========================================================
   MAIN: punto de entrada. Primero dibuja el contenido,
   luego activa las interacciones.
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  Render.all();

  UI.header();
  UI.navIndicator();
  UI.mobileMenu();
  UI.filters();
  UI.rotator();
  UI.particles("#particles", 20);
  UI.faq();
  UI.countdown();
  UI.whatsappFloat();
  UI.tilt();
  UI.reveal();
});
