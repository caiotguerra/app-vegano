export const mockRestaurants = [
  {
    id: 1,
    name: "Green Leaf Culinária",
    cuisine: "Saladas • Saudável",
    rating: 4.8,
    neighborhood: "Botafogo",
    distance: "0.8 km",
    time: "10 min",
    isOpen: true,
    isHighlight: true,
    isNew: false,
    closesAt: "22:00",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1470&auto=format&fit=crop",
    description: "Os melhores pratos saudáveis e orgânicos da região. Ingredientes frescos colhidos diariamente.",
    address: "Rua Voluntários da Pátria, 123 - Botafogo",
    coordinates: { lat: -22.95, lng: -43.18 }
  },
  {
    id: 2,
    name: "Vegano's Pizza",
    cuisine: "Pizza • Italiana",
    rating: 4.9,
    neighborhood: "Copacabana",
    distance: "1.2 km",
    time: "15 min",
    isOpen: true,
    isHighlight: false,
    isNew: true,
    closesAt: "23:30",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1381&auto=format&fit=crop",
    description: "Pizzas artesanais 100% plant-based com queijos de castanha que derretem perfeitamente.",
    address: "Rua Barata Ribeiro, 456 - Copacabana",
    coordinates: { lat: -22.97, lng: -43.19 }
  },
  {
    id: 3,
    name: "Buda Asian Food",
    cuisine: "Asiático • Sushi",
    rating: 4.7,
    neighborhood: "Ipanema",
    distance: "2.5 km",
    time: "25 min",
    isOpen: false,
    isHighlight: true,
    isNew: false,
    closesAt: "15:00",
    image: "https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=1325&auto=format&fit=crop",
    description: "Experiência oriental única com sushis inovadores e bowls nutritivos.",
    address: "Rua Visconde de Pirajá, 789 - Ipanema",
    coordinates: { lat: -22.98, lng: -43.20 }
  },
  {
    id: 4,
    name: "Vegan Burger Club",
    cuisine: "Hambúrguer",
    rating: 4.5,
    neighborhood: "Centro",
    distance: "3.0 km",
    time: "30 min",
    isOpen: true,
    isHighlight: false,
    isNew: false,
    closesAt: "00:00",
    image: "https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?q=80&w=1288&auto=format&fit=crop",
    description: "O melhor hambúrguer do futuro, com sabor e textura inigualáveis.",
    address: "Avenida Rio Branco, 100 - Centro",
    coordinates: { lat: -22.90, lng: -43.17 }
  }
];

export const mockCategories = [
  "Todos",
  "Saladas",
  "Asiático",
  "Pizza",
  "Hambúrguer",
  "Doces",
  "Bebidas"
];

export const mockMenu = [
  {
    category: "Principais",
    items: [
      { id: 101, name: "Salada Buda Bowl", desc: "Quinoa, grão de bico, abacate, mix de folhas e molho tahine.", price: "R$ 38,00", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=200&auto=format&fit=crop" },
      { id: 102, name: "Wrap Falafel", desc: "Falafel assado, homus, pepino e tomate no pão folha.", price: "R$ 32,00", image: "https://images.unsplash.com/photo-1529059997568-3d847b1154f0?q=80&w=200&auto=format&fit=crop" }
    ]
  },
  {
    category: "Sobremesas",
    items: [
      { id: 201, name: "Brownie de Cacau", desc: "Brownie molhadinho feito com biomassa de banana verde.", price: "R$ 18,00", image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?q=80&w=200&auto=format&fit=crop" }
    ]
  }
];

export function calcularDistancia(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
    Math.cos((lat2 * Math.PI) / 180) *
    Math.sin(dLon / 2) *
    Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distKm = R * c;

  if (distKm < 1) {
    return `${Math.round(distKm * 1000)} m`;
  }
  return `${distKm.toFixed(1)} km`;
}

export function calcularTempo(distanciaStr) {
  const metros = distanciaStr.includes('km')
    ? parseFloat(distanciaStr) * 1000
    : parseFloat(distanciaStr);
  const minutos = Math.round(metros / 80);
  return `~${minutos} min`;
}
