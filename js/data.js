// ─────────────────────────────────────────────
//  DRIVIP Smart Guide — Data Layer
//  Routes, quiz logic, and recommendation engine
// ─────────────────────────────────────────────

const DRIVIP_ROUTES = [
  {
    id: "panama-city-express",
    name: "Panamá City Express",
    tag: "Ciudad",
    duration: "Medio día",
    description: "Casco Viejo, Biomuseo, Miraflores y el skyline más icónico de Latinoamérica.",
    stops: [
      { name: "Casco Viejo", time: "9:00 AM" },
      { name: "Biomuseo Frank Gehry", time: "11:00 AM" },
      { name: "Esclusas de Miraflores", time: "1:00 PM" },
      { name: "Skyline Punta Paitilla", time: "3:00 PM" }
    ],
    tags: ["ciudad", "cultura"],
    groups: ["solo", "pareja", "grupo"],
    durations: ["1dia", "2-3dias"]
  },
  {
    id: "san-blas-escape",
    name: "San Blas Escape",
    tag: "Playa",
    duration: "1–2 días",
    description: "Archipiélago Kuna Yala: aguas cristalinas, cayos desiertos y artesanía indígena.",
    stops: [
      { name: "Embarcadero Carti", time: "6:00 AM" },
      { name: "Isla Pelícano", time: "9:00 AM" },
      { name: "Isla de los Perros", time: "12:00 PM" },
      { name: "Cayo Coral", time: "3:00 PM" }
    ],
    tags: ["playa", "naturaleza", "aventura"],
    groups: ["pareja", "familia", "grupo"],
    durations: ["2-3dias", "semana"]
  },
  {
    id: "el-valle-nature",
    name: "El Valle de Antón",
    tag: "Naturaleza",
    duration: "Día completo",
    description: "Volcán apagado con mercado artesanal, piscinas termales y senderos de selva tropical.",
    stops: [
      { name: "Mercado Artesanal", time: "8:00 AM" },
      { name: "Piscinas Termales", time: "10:30 AM" },
      { name: "Cascada Chorro El Macho", time: "1:00 PM" },
      { name: "Piedra Pintada (Petroglifos)", time: "3:30 PM" }
    ],
    tags: ["naturaleza", "aventura", "cultura"],
    groups: ["familia", "pareja", "grupo"],
    durations: ["1dia", "2-3dias"]
  },
  {
    id: "colon-gastronomia",
    name: "Panamá Gourmet Tour",
    tag: "Gastronomía",
    duration: "Tarde completa",
    description: "Mercado de Mariscos, Calle Uruguay, y los mejores restaurantes de la capital.",
    stops: [
      { name: "Mercado de Mariscos", time: "12:00 PM" },
      { name: "Barrio Marbella", time: "2:00 PM" },
      { name: "Calle Uruguay", time: "4:00 PM" },
      { name: "Rooftop Bar, Costa del Este", time: "7:00 PM" }
    ],
    tags: ["gastronomia", "ciudad"],
    groups: ["pareja", "grupo", "solo"],
    durations: ["1dia", "2-3dias"]
  },
  {
    id: "darien-adventure",
    name: "Aventura Darién",
    tag: "Aventura",
    duration: "3–5 días",
    description: "Selva del Darién, comunidades indígenas Emberá y el río Chucunaque.",
    stops: [
      { name: "La Palma, Darién", time: "Día 1" },
      { name: "Comunidad Emberá Mogue", time: "Día 2" },
      { name: "Río Chucunaque", time: "Día 3" },
      { name: "Parque Nacional Darién", time: "Día 4" }
    ],
    tags: ["aventura", "naturaleza", "cultura"],
    groups: ["grupo", "pareja"],
    durations: ["semana", "mas"]
  }
];

// ── Recommendation engine ──
function getRecommendations(answers) {
  const { group, interests, duration } = answers;
  
  const scored = DRIVIP_ROUTES.map(route => {
    let score = 0;
    if (route.groups.includes(group)) score += 3;
    if (route.durations.includes(duration)) score += 3;
    interests.forEach(i => { if (route.tags.includes(i)) score += 2; });
    return { ...route, score };
  });

  return scored
    .filter(r => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}

// ── Labels ──
const LABELS = {
  group: {
    solo: "Viajero solo", pareja: "Pareja", familia: "Familia", grupo: "Grupo"
  },
  interests: {
    naturaleza: "Naturaleza", ciudad: "Ciudad", playa: "Playa",
    cultura: "Cultura", gastronomia: "Gastronomía", aventura: "Aventura"
  },
  duration: {
    "1dia": "1 día", "2-3dias": "2–3 días", "semana": "Una semana", "mas": "Más de una semana"
  }
};

window.DRIVIP_ROUTES = DRIVIP_ROUTES;
window.getRecommendations = getRecommendations;
window.LABELS = LABELS;
