// =====================================================================
//  CONFIGURACIÓN - Boda Jerson & Gabriela (estilo Country)
//  Edita aquí todos los datos del evento. El index.html los lee solo.
//  ⚠️ Los valores marcados con "POR CONFIRMAR" son de ejemplo: cámbialos.
// =====================================================================
window.EVENTO = {
  id: "boda-jerson-gabriela",

  novios: {
    novio: "Jerson",
    novia: "Gabriela",
    hashtag: "#JersonYGabriela"
  },

  // Fecha y hora del evento (formato: AAAA-MM-DDTHH:MM, hora local)
  fecha: "2027-04-17T15:00",                  // POR CONFIRMAR
  fechaTexto: {
    diaSemana: "Sábado",
    dia: "17",
    mes: "Abril",
    anio: "2027",
    hora: "3:00 P. M."
  },

  frase: "Dos corazones, un mismo camino. Con la bendición de Dios y de nuestros padres, queremos que seas parte del día en que uniremos nuestras vidas.",

  versiculo: {
    texto: "Y sobre todas estas cosas vestíos de amor, que es el vínculo perfecto.",
    cita: "Colosenses 3:14"
  },

  padres: {
    novio: ["Nombre del Papá", "Nombre de la Mamá"],      // POR CONFIRMAR
    novia: ["Nombre del Papá", "Nombre de la Mamá"]       // POR CONFIRMAR
  },

  ceremonia: {
    lugar: "Rancho / Finca (Nombre)",                     // POR CONFIRMAR
    detalle: "Capilla al aire libre",
    hora: "3:00 P. M.",
    direccion: "Dirección del lugar, Guatemala",
    mapa: "https://www.google.com/maps/search/?api=1&query=Guatemala"
  },

  recepcion: {
    lugar: "Rancho / Finca (Nombre)",                     // POR CONFIRMAR
    detalle: "Granero principal",
    hora: "Después de la ceremonia",
    direccion: "Dirección del lugar, Guatemala",
    mapa: "https://www.google.com/maps/search/?api=1&query=Guatemala"
  },

  itinerario: [
    { hora: "3:00 PM", titulo: "Ceremonia", icono: "fa-church" },
    { hora: "4:30 PM", titulo: "Cóctel de bienvenida", icono: "fa-wine-glass" },
    { hora: "5:30 PM", titulo: "Cena", icono: "fa-utensils" },
    { hora: "7:00 PM", titulo: "Primer baile", icono: "fa-heart" },
    { hora: "7:30 PM", titulo: "¡A bailar country!", icono: "fa-hat-cowboy" }
  ],

  vestimenta: {
    titulo: "Country Chic",
    descripcion: "Botas, sombrero, camisa a cuadros, mezclilla o vestido floral. ¡Ven con tu mejor estilo vaquero!",
    nota: "El color blanco está reservado para la novia.",
    colores: ["#7a2e2e", "#a5532e", "#c9a66b", "#8a9a6b", "#5b3a29"]
  },

  regalos: {
    texto: "Tu presencia es nuestro mejor regalo. Si deseas tener un detalle con nosotros, agradeceremos tu muestra de cariño en la modalidad de sobre.",
    nota: "Habrá un buzón de sobres el día del evento."
  },

  confirmacion: {
    fechaLimite: "1 de abril de 2027",                  // POR CONFIRMAR
    whatsapp: "50239792925"                              // POR CONFIRMAR (número que recibe las confirmaciones)
  },

  musica: "source/cancion.mp3"   // Coloca aquí la canción. Si no existe, el botón de música se oculta.
};
