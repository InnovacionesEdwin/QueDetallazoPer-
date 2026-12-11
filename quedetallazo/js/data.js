/* =========================================================
   CONTENIDO DEL SITIO
   Para agregar productos, ocasiones o preguntas, solo añade
   un objeto nuevo a la lista correspondiente.
   ========================================================= */
window.DATA = {
  // Menú principal (id = id de la sección en index.html)
  nav: [
    { id: "inicio", label: "Inicio" },
    { id: "catalogo", label: "Catálogo" },
    { id: "ocasiones", label: "Ocasiones" },
    { id: "como-pedir", label: "Cómo pedir" },
    { id: "galeria", label: "Galería" },
    { id: "faq", label: "Dudas" },
  ],

  perks: [
    { icon: "🚚", title: "Delivery a domicilio", text: "Llevamos la sorpresa hasta la puerta." },
    { icon: "🎨", title: "Personalizado", text: "Nombres, fotos, colores y frases." },
    { icon: "🤲", title: "Hecho a mano", text: "Cada detalle se arma con cariño." },
    { icon: "⏰", title: "Puntualidad", text: "Llegamos a la hora que elijas." },
  ],

  // Categorías del filtro del catálogo
  categories: [
    { id: "todos", label: "Todos" },
    { id: "desayunos", label: "☕ Desayunos" },
    { id: "flores", label: "💐 Flores" },
    { id: "boxes", label: "🎁 Boxes" },
    { id: "personalizados", label: "✨ Personalizados" },
  ],

  /* Productos
     - image: ruta opcional, por ejemplo "img/desayuno-clasico.jpg".
       Si no hay imagen se muestra un fondo con emoji.
     - price: texto libre ("S/ 89", "Desde S/ 60"). Déjalo vacío para "Consultar".
     - badge: etiqueta opcional ("Más pedido", "Nuevo"). */
  products: [
    { name: "Desayuno sorpresa clásico", category: "desayunos", emoji: "☕", price: "", badge: "Más pedido", text: "Sándwich, jugo, frutas, dulces y tarjeta personalizada.", image: "" },
    { name: "Desayuno con globos", category: "desayunos", emoji: "🎈", price: "", badge: "", text: "Desayuno completo con globos metálicos y tu mensaje.", image: "" },
    { name: "Ramo de rosas", category: "flores", emoji: "🌹", price: "", badge: "", text: "Rosas frescas envueltas con lazo y tarjeta.", image: "" },
    { name: "Box de flores y chocolates", category: "flores", emoji: "💐", price: "", badge: "Favorito", text: "Caja con flores, chocolates y un detalle extra.", image: "" },
    { name: "Box dulce", category: "boxes", emoji: "🍫", price: "", badge: "", text: "Chocolates, golosinas y snacks en caja decorada.", image: "" },
    { name: "Box con peluche", category: "boxes", emoji: "🧸", price: "", badge: "", text: "Peluche, dulces y globo para alguien especial.", image: "" },
    { name: "Taza personalizada", category: "personalizados", emoji: "☕", price: "", badge: "", text: "Con foto, nombre o frase que tú elijas.", image: "" },
    { name: "Cuadro con fotos", category: "personalizados", emoji: "🖼️", price: "", badge: "Nuevo", text: "Recuerdo con tus fotos favoritas y una dedicatoria.", image: "" },
  ],

  occasions: [
    { icon: "🎂", label: "Cumpleaños" },
    { icon: "❤️", label: "Aniversario" },
    { icon: "💌", label: "San Valentín" },
    { icon: "🌷", label: "Día de la Madre" },
    { icon: "👔", label: "Día del Padre" },
    { icon: "🎓", label: "Graduación" },
    { icon: "🎄", label: "Navidad" },
    { icon: "🌟", label: "Porque sí" },
  ],

  steps: [
    { icon: "🛍️", title: "Elige tu detalle", text: "Revisa el catálogo o cuéntanos tu idea y la hacemos realidad." },
    { icon: "💬", title: "Escríbenos", text: "Envíanos por WhatsApp la fecha, la dirección y el mensaje de la tarjeta." },
    { icon: "🎁", title: "¡Sorpresa entregada!", text: "Preparamos todo y lo llevamos justo a tiempo." },
  ],

  /* Galería: cambia "image" por tus fotos (ej. "img/foto1.jpg").
     size: "big" | "wide" | "" */
  gallery: [
    { label: "Desayunos que enamoran", size: "big", gradient: "linear-gradient(135deg,#7a1f3d,#c9963b)", image: "" },
    { label: "Flores", size: "", gradient: "linear-gradient(135deg,#e88aa0,#f2c4ce)", image: "" },
    { label: "Globos", size: "", gradient: "linear-gradient(135deg,#c9963b,#f0d49b)", image: "" },
    { label: "Boxes personalizados", size: "wide", gradient: "linear-gradient(135deg,#56122a,#b23a5f)", image: "" },
    { label: "Chocolates", size: "", gradient: "linear-gradient(135deg,#b23a5f,#e88aa0)", image: "" },
    { label: "Peluches", size: "", gradient: "linear-gradient(135deg,#d9a25a,#f6dfc4)", image: "" },
    { label: "Sorpresas a domicilio", size: "wide", gradient: "linear-gradient(135deg,#7a1f3d,#e88aa0)", image: "" },
  ],

  // Ajusta estas respuestas a cómo trabaja tu negocio
  faq: [
    { q: "¿Con cuánta anticipación debo pedir?", a: "Te recomendamos escribirnos con 24 a 48 horas de anticipación. En fechas especiales, mientras antes mejor." },
    { q: "¿Hacen delivery?", a: "Sí. Escríbenos con la dirección y te confirmamos cobertura y costo de envío." },
    { q: "¿Puedo personalizar mi pedido?", a: "¡Claro! Puedes añadir nombres, fotos, colores, globos o un mensaje especial." },
    { q: "¿Qué métodos de pago aceptan?", a: "Escríbenos por WhatsApp y te indicamos los medios de pago disponibles." },
  ],
};
