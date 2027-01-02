export type Reel = {
  slug: string;
  client: string;
  sector: string;
  /** vídeo vertical 9:16 */
  video: string;
  /** millor fotograma del vídeo */
  poster: string;
  /** logo en color (public/assets/altitud/clients/color) */
  logo?: string;
  /** fet amb intel·ligència artificial (surt una etiqueta a la targeta) */
  ia?: boolean;
};

const R = "/assets/altitud/reels";

export const reels: Reel[] = [
  { slug: "maisons-du-monde", client: "Maisons du Monde", sector: "Decoració i mobiliari", video: `${R}/maisons-du-monde.mp4`, poster: `${R}/maisons-du-monde.webp`, logo: "maisons-du-monde" },
  { slug: "balanzen", client: "Balanzen", sector: "Nutrició i esport", video: `${R}/balanzen.mp4`, poster: `${R}/balanzen.webp`, logo: "balanzen-b" },
  { slug: "unique-pink-collagen", client: "Unique Pink Collagen", sector: "Meritxell Martí", video: `${R}/unique-pink-collagen.mp4`, poster: `${R}/unique-pink-collagen.webp` },
  { slug: "ciutadans-compromesos", client: "Ciutadans Compromesos", sector: "Partit polític", video: `${R}/ciutadans-compromesos.mp4`, poster: `${R}/ciutadans-compromesos.webp`, logo: "ciutadans-compromesos-cc" },
  { slug: "pedro-martinez", client: "Pedro Martínez", sector: "Tennista", video: `${R}/pedro-martinez.mp4`, poster: `${R}/pedro-martinez.webp` },
  { slug: "el-rato", client: "El Rato Barre House", sector: "Fitness i benestar", video: `${R}/el-rato.mp4`, poster: `${R}/el-rato.webp`, logo: "el-rato" },
  { slug: "albert-llovera", client: "Albert Llovera", sector: "Pilot de ral·lis", video: `${R}/albert-llovera.mp4`, poster: `${R}/albert-llovera.webp`, logo: "albert-llovera-icona" },
  { slug: "advantia", client: "Advantia Assessors", sector: "Formació de Claude", video: `${R}/advantia.mp4`, poster: `${R}/advantia-formadora.webp`, logo: "advantia" },
  { slug: "galaxy-andorra", client: "Galaxy Andorra", sector: "Càmeres i tecnologia", video: `${R}/galaxy-andorra.mp4`, poster: `${R}/galaxy-andorra.webp`, logo: "galaxy-andorra-g", ia: true },
  { slug: "la-llotja", client: "La Llotja", sector: "Restaurant i peixateria", video: `${R}/la-llotja.mp4`, poster: `${R}/la-llotja.webp`, logo: "restaurante-la-llotja" },
  { slug: "ice-car-center", client: "Ice Car Center", sector: "Estudi de detailing", video: `${R}/ice-car-center.mp4`, poster: `${R}/ice-car-center.webp`, logo: "ice-car-center" },
  { slug: "ara", client: "ARA Performance & Recovery", sector: "Rendiment i recuperació", video: `${R}/ara.mp4`, poster: `${R}/ara.webp`, logo: "ara" },
  { slug: "bellacenter", client: "BellaCenter Andorra", sector: "Centre d'estètica", video: `${R}/bellacenter.mp4`, poster: `${R}/bellacenter.webp`, logo: "bellacenter" },
  { slug: "munchies", client: "Munchies", sector: "Food truck", video: `${R}/munchies.mp4`, poster: `${R}/munchies.webp`, logo: "munchies" },
  { slug: "nou-aire", client: "Nou Aire", sector: "Immobiliària", video: `${R}/nou-aire.mp4`, poster: `${R}/nou-aire.webp`, logo: "nou-aire" },
  { slug: "sicoris-gestoria", client: "Sicoris Gestoria", sector: "Gestoria", video: `${R}/sicoris-gestoria.mp4`, poster: `${R}/sicoris-gestoria.webp`, logo: "sicoris-gestoria-s" },
  { slug: "erf-assegurances", client: "ERF Assegurances", sector: "Assegurances", video: `${R}/erf-assegurances.mp4`, poster: `${R}/erf-assegurances.webp`, logo: "erf-assegurances" },
  { slug: "tass-glass", client: "Tass Glass", sector: "Vidres d'automòbil", video: `${R}/tass-glass.mp4`, poster: `${R}/tass-glass.webp`, logo: "tass-glass" },
  { slug: "auro-jardiners", client: "Auró Jardiners", sector: "Jardineria", video: `${R}/auro-jardiners.mp4`, poster: `${R}/auro-jardiners.webp`, logo: "auro-jardiners" },
  { slug: "relaxia", client: "Relaxia", sector: "Descans i matalassos", video: `${R}/relaxia.mp4`, poster: `${R}/relaxia.webp`, logo: "relaxia-r" },
  { slug: "ferreteria-principat", client: "Ferreteria Principat", sector: "Ferreteria", video: `${R}/ferreteria-principat.mp4`, poster: `${R}/ferreteria-principat.webp`, logo: "ferreteria-principat" },
  { slug: "tribeca", client: "Tribeca Andorra", sector: "Cosmètica professional", video: `${R}/tribeca.mp4`, poster: `${R}/tribeca.webp` },
  { slug: "fah", client: "Federació Andorrana d'Handbol", sector: "Esport", video: `${R}/fah.mp4`, poster: `${R}/fah.webp`, logo: "fah-icon" },
  { slug: "magnesi-arquitectes", client: "Magnesi Arquitectes", sector: "Arquitectura", video: `${R}/magnesi-arquitectes.mp4`, poster: `${R}/magnesi-arquitectes.webp`, logo: "magnesi-arquitectes" },
  { slug: "orada", client: "Orada Real Estate", sector: "Immobiliària", video: `${R}/orada-hd.mp4`, poster: `${R}/orada.webp`, logo: "orada-o" },
  { slug: "mobalpa", client: "Mobalpa", sector: "Cuines i interiorisme", video: `${R}/mobalpa.mp4`, poster: `${R}/mobalpa.webp`, logo: "mobalpa" },
  { slug: "brainworks", client: "Brainworks Center", sector: "Salut i benestar", video: `${R}/brainworks.mp4`, poster: `${R}/brainworks.webp`, logo: "brainworks" },
  { slug: "perfect-home", client: "Perfect Home", sector: "Immobiliària", video: `${R}/perfect-home.mp4`, poster: `${R}/perfect-home.webp`, logo: "perfect-home" },
  { slug: "farmacia-guitart", client: "Farmàcia Guitart", sector: "Farmàcia", video: `${R}/farmacia-guitart.mp4`, poster: `${R}/farmacia-guitart.webp`, logo: "farmacia-guitart-g" },
  { slug: "ark-real-estate", client: "ARK Immo Real Estate", sector: "Immobiliària", video: `${R}/ark-real-estate.mp4`, poster: `${R}/ark-real-estate.webp`, logo: "ark-icon" },
  { slug: "el-rollo", client: "Rollo Coffee & Bar", sector: "Cafeteria", video: `${R}/el-rollo.mp4`, poster: `${R}/el-rollo.webp`, logo: "el-rollo" },
  { slug: "hotel-niu", client: "Hotel Niu", sector: "Hotel", video: `${R}/hotel-niu.mp4`, poster: `${R}/hotel-niu.webp`, logo: "hotel-niu" },
  { slug: "maison-carne", client: "Maison Carne", sector: "Restaurant", video: `${R}/maison-carne.mp4`, poster: `${R}/maison-carne.webp`, logo: "maison-carne" },
  { slug: "medic-estetic", client: "Medic Estetic", sector: "Medicina estètica", video: `${R}/medic-estetic.mp4`, poster: `${R}/medic-estetic.webp`, logo: "medic-estetic" },
  { slug: "mca-assessors", client: "MCA Assessors", sector: "Assessoria", video: `${R}/mca-assessors.mp4`, poster: `${R}/mca-assessors.webp`, logo: "mca-assessors" },
  { slug: "princesport", client: "Princiesport", sector: "Gimnàs i salut", video: `${R}/princesport.mp4`, poster: `${R}/princesport.webp`, logo: "princesport-o" },
  { slug: "la-casa", client: "La Casa Gastrobar", sector: "Restaurant", video: `${R}/la-casa.mp4`, poster: `${R}/la-casa.webp`, logo: "la-casa-gastrobar" },
  { slug: "the-fucking-cheesecake", client: "The Fucking Cheesecake", sector: "Pastisseria", video: `${R}/the-fucking-cheesecake.mp4`, poster: `${R}/the-fucking-cheesecake.webp`, logo: "the-fucking-cheesecake" },
];
