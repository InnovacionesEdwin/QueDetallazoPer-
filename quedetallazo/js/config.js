/* =========================================================
   CONFIGURACIÓN GENERAL
   Cambia aquí los datos del negocio. Todo el sitio los usa.
   ========================================================= */
window.CONFIG = {
  brand: "Qué Detallazo Perú",

  // Número en formato internacional: 51 (Perú) + número, sin espacios ni "+"
  whatsapp: "51987690016",
  phoneLabel: "987 690 016",

  // Mensaje base que aparece al abrir WhatsApp
  whatsappMessage: "¡Hola Qué Detallazo! 🎁 Quiero hacer un pedido.",

  instagram: "https://www.instagram.com/quedetallazoperu",

  // Cuenta regresiva de la sección final (cámbiala para cada campaña)
  // Formato: "AAAA-MM-DDTHH:MM:SS-05:00" (hora de Lima)
  campaign: {
    label: "🎄 Faltan para Navidad",
    date: "2026-12-25T00:00:00-05:00",
  },

  // Mensajes que pasan en la barra superior
  announcements: [
    "🎄 Pedidos de Navidad abiertos · separa tu fecha",
    "🚚 Delivery a domicilio",
    "💌 Tarjeta con tu mensaje incluida",
    "✨ Detalles 100% personalizados",
  ],

  // Palabras que rotan en el título principal: "El regalo perfecto para ..."
  rotatingWords: ["tu amor", "mamá", "tu mejor amiga", "papá", "tu equipo", "ti"],

  // Segundos antes de mostrar el globito del botón de WhatsApp
  waBubbleDelay: 6,
};
