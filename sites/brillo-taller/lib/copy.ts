import brief from "@/brief.json";

export type Lang = "es" | "en";

export const tel = "#contact";
export const mapEmbed = `https://maps.google.com/maps?q=${brief.location.lat},${brief.location.lng}&z=11&output=embed`;

const es = {
  skip: "Saltar al contenido",
  nav: "Principal",
  hoursNav: "Horario",
  findNav: "Ubicación",
  call: "Llamar",
  toggle: "EN",
  toggleLabel: "EN, switch to English",
  heroLine: "Lavado de coches en Madrid.",
  heroBody: "Acércate con tu coche a la calle de Ejemplo, o llámanos antes de venir.",
  directions: "Cómo llegar",
  bandTitle: "De tu calle a la nuestra",
  bandHint: "Sigue bajando",
  panels: [
    { title: "Lavado de coches", body: "Ese es nuestro oficio y ese es el motivo para venir a vernos." },
    { title: "En el centro", body: "Estamos en el centro de Madrid. Guarda la ubicación y ven cuando te encaje." },
    { title: "Ejemplo, 17", body: "Busca el número 17 de la calle de Ejemplo." },
    { title: "Antes, una llamada", body: "¿Tienes una duda sobre tu coche? Pregúntanos por teléfono." },
  ],
  ratingTitle: "La aguja marca alto",
  ratingLabel: "Valoración de ejemplo",
  reviews: "reseñas de ejemplo",
  ratingNote: "Cifra de ejemplo para esta demo.",
  of: "de 5",
  hoursTitle: "Horario de apertura",
  hoursBody: "De lunes a sábado abrimos a las 9:00. El domingo, cerrado.",
  closed: "Cerrado",
  today: "Hoy",
  days: ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"],
  findTitle: "Encuéntranos",
  mapTitle: "Mapa con la ubicación de Brillo Taller",
  openMap: "Abrir en Google Maps",
  contactTitle: "Llama y ven",
  contactBody: "Un toque en el número y hablamos.",
  footer: "Lavado de coches en Madrid",
  top: "Volver arriba",
};

export type Copy = typeof es;

const en: Copy = {
  skip: "Skip to content",
  nav: "Main",
  hoursNav: "Hours",
  findNav: "Find us",
  call: "Call",
  toggle: "ES",
  toggleLabel: "ES, cambiar a español",
  heroLine: "A car wash in Madrid.",
  heroBody: "Bring your car round to Calle de Ejemplo, or give us a call before you set off.",
  directions: "Get directions",
  bandTitle: "From your street to ours",
  bandHint: "Keep scrolling",
  panels: [
    { title: "Car wash", body: "That is our trade, and that is the reason to drop by." },
    { title: "In the centre", body: "We are in the centre of Madrid. Save the location and come when it suits you." },
    { title: "Ejemplo, 17", body: "Look for number 17 on Calle de Ejemplo." },
    { title: "Call ahead", body: "Got a question about your car? Ask us over the phone." },
  ],
  ratingTitle: "The needle reads high",
  ratingLabel: "Sample rating",
  reviews: "sample reviews",
  ratingNote: "Sample figure for this demo.",
  of: "out of 5",
  hoursTitle: "Opening hours",
  hoursBody: "Monday to Saturday we open at 9 AM. Closed on Sunday.",
  closed: "Closed",
  today: "Today",
  days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  findTitle: "Find us",
  mapTitle: "Map showing the location of Brillo Taller",
  openMap: "Open in Google Maps",
  contactTitle: "Call, then roll in",
  contactBody: "Tap the number and talk to us.",
  footer: "Car wash in Madrid",
  top: "Back to top",
};

export const copy: Record<Lang, Copy> = { es, en };
