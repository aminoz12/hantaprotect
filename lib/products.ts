export interface Product {
  id: string;
  name: string;
  href: string;
  price: number;
  originalPrice?: number;
  image: string;
  hoverImage?: string;
  images?: string[];
  rating: number;
  reviews: number;
  badges?: string[];
  description?: string;
  features?: string[];
}

export const products: Product[] = [
  {
    id: "masque-chirurgical",
    name: "Masque Chirurgical Type IIR HantaShield - Pack de 20",
    href: "/masque-chirurgical-type-2r",
    price: 9.90,
    originalPrice: 17.90,
    image: "/images/11.png",
    hoverImage: "/images/22.png",
    images: [
      "/images/11.png",
      "/images/22.png",
      "/images/33.png",
      "/images/44.png",
      "/images/55.png"
    ],
    rating: 4.8,
    reviews: 124,
    badges: ["Best Seller", "-45%"],
    description: "Le bouclier quotidien certifié. Nos masques chirurgicaux de Type IIR offrent une filtration bactérienne supérieure à 99% et une résistance accrue aux projections de fluides. Conçus pour allier haute protection et respirabilité optimale.",
    features: [
      "Efficacité de Filtration Bactérienne (EFB) ≥ 99%",
      "Certification EN 14683:2019 Type IIR",
      "Résistant aux projections (Splash Resistant)",
      "Triple couche en polypropylène haute qualité",
      "Barrette nasale ajustable pour une étanchéité parfaite"
    ]
  },
  {
    id: "masque-ffp2",
    name: "Masque FFP2 Haute Performance HantaShield - Pack de 20",
    href: "/masque-ffp2",
    price: 19.90,
    originalPrice: 29.90,
    image: "/images/0.png",
    hoverImage: "/images/01.png",
    images: [
      "/images/0.png",
      "/images/1.png",
      "/images/2.png",
      "/images/3.png",
      "/images/4.png",
      "/images/6.png"
    ],
    rating: 4.9,
    reviews: 86,
    badges: ["Haute Protection", "-33%"],
    description: "La protection respiratoire ultime. Certifié CE, ce masque FFP2 assure une filtration des particules fines supérieure à 99%. Sa structure en 5 couches et sa forme 3D ergonomique garantissent une sécurité maximale dans les environnements à risque.",
    features: [
      "Filtration des particules (PFE) ≥ 99%",
      "Certification CE (Organisme Notifié 2163)",
      "Conforme à la norme EN 149:2001+A1:2009",
      "5 couches de protection haute technologie",
      "Emballage individuel scellé pour une hygiène totale"
    ]
  }
];

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id);
}
