import { ProductOffer, GameOffer, CourseOffer, Coupon, PriceAlert, UserProfile, AppStatistics } from "./src/types";

export const initialProducts: (ProductOffer | GameOffer | CourseOffer)[] = [
  // 1. Tech & Electronics (subCategory: tech)
  {
    id: "tech-1",
    title: "Smartphone Samsung Galaxy S24 Ultra (256GB)",
    category: "Tecnología y electrónica",
    subCategory: "tech",
    description: "La joya de la corona de Samsung. Con pantalla QHD+ AMOLED 120Hz, procesador Snapdragon 8 Gen 3, marco de titanio y cámara de 200MP. Increíbles funciones con Inteligencia Artificial Galaxy AI.",
    imageUrl: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=600&q=80",
    rating: 4.8,
    reviewCount: 1420,
    originalPrice: 1459.00,
    currentPrice: 1129.00,
    discountPercentage: 22,
    tags: ["samsung", "galaxy", "android", "movil", "ia", "premium"],
    stores: [
      { storeName: "Amazon", price: 1129.00, url: "https://amazon.es", shippingTimeDays: 1, shippingCost: 0, rating: 4.9, stock: true },
      { storeName: "PcComponentes", price: 1149.00, url: "https://pccomponentes.com", shippingTimeDays: 2, shippingCost: 3.99, rating: 4.8, stock: true },
      { storeName: "MediaMarkt", price: 1199.00, url: "https://mediamarkt.es", shippingTimeDays: 3, shippingCost: 0, rating: 4.5, stock: true },
      { storeName: "El Corte Inglés", price: 1299.00, url: "https://elcorteingles.es", shippingTimeDays: 4, shippingCost: 5.90, rating: 4.7, stock: true }
    ],
    priceHistory: [
      { date: "Ene 2026", price: 1459 },
      { date: "Feb 2026", price: 1399 },
      { date: "Mar 2026", price: 1349 },
      { date: "Abr 2026", price: 1249 },
      { date: "May 2026", price: 1199 },
      { date: "Jun 2026", price: 1129 }
    ]
  },
  {
    id: "tech-2",
    title: "Auriculares Inalámbricos Sony WH-1000XM5",
    category: "Tecnología y electrónica",
    subCategory: "tech",
    description: "Auriculares inalámbricos con cancelación de ruido de primer nivel. Procesador V1 integrado, 8 micrófonos para cancelación automática de ruido y llamadas nítidas. Autonomía de 30 horas y carga ultra rápida.",
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
    rating: 4.7,
    reviewCount: 3840,
    originalPrice: 449.00,
    currentPrice: 299.00,
    discountPercentage: 33,
    tags: ["sony", "auriculares", "noise-cancelling", "bluetooth", "audio", "viaje"],
    stores: [
      { storeName: "PcComponentes", price: 299.00, url: "https://pccomponentes.com", shippingTimeDays: 1, shippingCost: 0, rating: 4.8, stock: true },
      { storeName: "Amazon", price: 304.99, url: "https://amazon.es", shippingTimeDays: 1, shippingCost: 0, rating: 4.9, stock: true },
      { storeName: "MediaMarkt", price: 310.00, url: "https://mediamarkt.es", shippingTimeDays: 2, shippingCost: 1.99, rating: 4.5, stock: true },
      { storeName: "FNAC", price: 349.00, url: "https://fnac.es", shippingTimeDays: 3, shippingCost: 2.99, rating: 4.4, stock: true }
    ],
    priceHistory: [
      { date: "Ene 2026", price: 399 },
      { date: "Feb 2026", price: 379 },
      { date: "Mar 2026", price: 349 },
      { date: "Abr 2026", price: 319 },
      { date: "May 2026", price: 299 },
      { date: "Jun 2026", price: 299 }
    ]
  },

  // 2. Electrodomésticos (subCategory: appliances)
  {
    id: "app-1",
    title: "Freidora de Aire Inteligente Cosori Dual Blaze (6.4L)",
    category: "Electrodomésticos",
    subCategory: "appliances",
    description: "Freidora sin aceite con capacidad de 6.4L ideal para familias. Cuenta con doble resistencia superior e inferior, lo que evita tener que remover los alimentos. Conexión Wi-Fi y recetario en español mediante App móvil.",
    imageUrl: "https://images.unsplash.com/photo-1621972750749-0fbb1abb7736?auto=format&fit=crop&w=600&q=80",
    rating: 4.9,
    reviewCount: 12590,
    originalPrice: 189.99,
    currentPrice: 139.00,
    discountPercentage: 26,
    tags: ["cosori", "airfryer", "freidora", "cocina", "hogar", "saludable"],
    stores: [
      { storeName: "Amazon", price: 139.00, url: "https://amazon.es", shippingTimeDays: 1, shippingCost: 0, rating: 4.9, stock: true },
      { storeName: "MediaMarkt", price: 145.00, url: "https://mediamarkt.es", shippingTimeDays: 2, shippingCost: 0, rating: 4.5, stock: true },
      { storeName: "El Corte Inglés", price: 159.00, url: "https://elcorteingles.es", shippingTimeDays: 3, shippingCost: 5.90, rating: 4.7, stock: true }
    ],
    priceHistory: [
      { date: "Ene 2026", price: 189.99 },
      { date: "Feb 2026", price: 179.99 },
      { date: "Mar 2026", price: 159.00 },
      { date: "Abr 2026", price: 139.00 },
      { date: "May 2026", price: 149.00 },
      { date: "Jun 2026", price: 139.00 }
    ]
  },
  {
    id: "app-2",
    title: "Robot Aspirador Roborock Q Revo",
    category: "Electrodomésticos",
    subCategory: "appliances",
    description: "Robot aspirador y friegasuelos con base de autovaciado inteligente, lavado de mopa con agua caliente y secado con aire caliente. Potencia de succión de 5500Pa y navegación láser LiDAR de alta precisión para evitar obstáculos.",
    imageUrl: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=600&q=80",
    rating: 4.6,
    reviewCount: 950,
    originalPrice: 849.00,
    currentPrice: 629.00,
    discountPercentage: 25,
    tags: ["roborock", "aspiradora", "robot", "friegasuelos", "inteligente", "limpieza"],
    stores: [
      { storeName: "Amazon", price: 629.00, url: "https://amazon.es", shippingTimeDays: 1, shippingCost: 0, rating: 4.9, stock: true },
      { storeName: "PcComponentes", price: 639.00, url: "https://pccomponentes.com", shippingTimeDays: 2, shippingCost: 0, rating: 4.8, stock: true },
      { storeName: "MediaMarkt", price: 699.00, url: "https://mediamarkt.es", shippingTimeDays: 3, shippingCost: 0, rating: 4.5, stock: true }
    ],
    priceHistory: [
      { date: "Ene 2026", price: 849 },
      { date: "Feb 2026", price: 799 },
      { date: "Mar 2026", price: 749 },
      { date: "Abr 2026", price: 699 },
      { date: "May 2026", price: 649 },
      { date: "Jun 2026", price: 629 }
    ]
  },

  // 3. Muebles y hogar (subCategory: furniture)
  {
    id: "fur-1",
    title: "Silla de Oficina Ergonómica Sihoo M57",
    category: "Muebles y decoración para el hogar",
    subCategory: "furniture",
    description: "Silla de escritorio profesional con malla transpirable, soporte lumbar ajustable bidimensional, reposabrazos 3D, reposacabezas y reclinación mecánica. Diseñada para mantener una posición saludable durante largas jornadas.",
    imageUrl: "https://images.unsplash.com/photo-1505797149-43b0069ec26b?auto=format&fit=crop&w=600&q=80",
    rating: 4.5,
    reviewCount: 3120,
    originalPrice: 289.00,
    currentPrice: 199.00,
    discountPercentage: 31,
    tags: ["silla", "ergonomica", "oficina", "escritorio", "mueble", "teletrabajo"],
    stores: [
      { storeName: "Amazon", price: 199.00, url: "https://amazon.es", shippingTimeDays: 2, shippingCost: 0, rating: 4.9, stock: true },
      { storeName: "KaveHome", price: 219.00, url: "https://kavehome.com", shippingTimeDays: 5, shippingCost: 6.99, rating: 4.6, stock: true },
      { storeName: "IKEA", price: 249.00, url: "https://ikea.es", shippingTimeDays: 7, shippingCost: 9.99, rating: 4.7, stock: false }
    ],
    priceHistory: [
      { date: "Ene 2026", price: 289 },
      { date: "Feb 2026", price: 269 },
      { date: "Mar 2026", price: 249 },
      { date: "Abr 2026", price: 199 },
      { date: "May 2026", price: 219 },
      { date: "Jun 2026", price: 199 }
    ]
  },
  {
    id: "fur-2",
    title: "Sofá Modular de 3 Plazas con Chaiselongue Nórdico",
    category: "Muebles y decoración para el hogar",
    subCategory: "furniture",
    description: "Sofá escandinavo tapizado en tela gris claro de alta resistencia antimanchas. Estructura de pino macizo y patas de madera de haya natural. Cómodo, reversible y fácil de limpiar.",
    imageUrl: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80",
    rating: 4.4,
    reviewCount: 420,
    originalPrice: 899.00,
    currentPrice: 549.00,
    discountPercentage: 38,
    tags: ["sofa", "chaiselongue", "salon", "nordico", "mueble", "decoracion"],
    stores: [
      { storeName: "KaveHome", price: 549.00, url: "https://kavehome.com", shippingTimeDays: 4, shippingCost: 19.99, rating: 4.6, stock: true },
      { storeName: "Maisons du Monde", price: 599.00, url: "https://maisonsdumonde.com", shippingTimeDays: 10, shippingCost: 29.99, rating: 4.3, stock: true },
      { storeName: "El Corte Inglés", price: 699.00, url: "https://elcorteingles.es", shippingTimeDays: 8, shippingCost: 35.00, rating: 4.7, stock: true }
    ],
    priceHistory: [
      { date: "Ene 2026", price: 899 },
      { date: "Feb 2026", price: 799 },
      { date: "Mar 2026", price: 699 },
      { date: "Abr 2026", price: 649 },
      { date: "May 2026", price: 549 },
      { date: "Jun 2026", price: 549 }
    ]
  },

  // 4. Videojuegos (subCategory: games)
  {
    id: "game-1",
    title: "Elden Ring: Shadow of the Erdtree Edition",
    category: "Juegos de PC, PlayStation, Xbox, Nintendo y móviles al mejor precio",
    subCategory: "games",
    description: "La edición definitiva que incluye el multipremiado juego elogiado por la crítica Elden Ring y su colosal expansión Shadow of the Erdtree. Explora las Tierras Sombrías repletas de nuevos jefes, mazmorras y equipo.",
    imageUrl: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=600&q=80",
    rating: 4.9,
    reviewCount: 8900,
    originalPrice: 79.99,
    currentPrice: 47.95,
    discountPercentage: 40,
    tags: ["elden ring", "rpg", "fromsoftware", "accion", "goty", "rebajas"],
    platforms: ["PC", "Steam", "PlayStation", "Xbox"],
    developer: "FromSoftware",
    releaseYear: 2024,
    stores: [
      { storeName: "Steam (Digital)", price: 47.95, url: "https://steampowered.com", shippingTimeDays: 0, shippingCost: 0, rating: 4.9, stock: true },
      { storeName: "Instant Gaming", price: 39.99, url: "https://instant-gaming.com", shippingTimeDays: 0, shippingCost: 0, rating: 4.7, stock: true },
      { storeName: "PlayStation Store", price: 49.99, url: "https://store.playstation.com", shippingTimeDays: 0, shippingCost: 0, rating: 4.8, stock: true },
      { storeName: "XBOX Store", price: 54.99, url: "https://xbox.com", shippingTimeDays: 0, shippingCost: 0, rating: 4.6, stock: true }
    ],
    priceHistory: [
      { date: "Ene 2026", price: 79.99 },
      { date: "Feb 2026", price: 69.99 },
      { date: "Mar 2026", price: 59.99 },
      { date: "Abr 2026", price: 47.95 },
      { date: "May 2026", price: 47.95 },
      { date: "Jun 2026", price: 47.95 }
    ]
  } as GameOffer,
  {
    id: "game-2",
    title: "The Legend of Zelda: Tears of the Kingdom (Nintendo Switch)",
    category: "Juegos de PC, PlayStation, Xbox, Nintendo y móviles al mejor precio",
    subCategory: "games",
    description: "Acompaña a Link en su aventura más libre e imaginativa. Surca los cielos y explora el subsuelo de un Hyrule transformado. Fabrica tus propios vehículos, armas y artilugios ingeniosos con las nuevas habilidades de la mano de Link.",
    imageUrl: "https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=600&q=80",
    rating: 4.9,
    reviewCount: 15400,
    originalPrice: 69.99,
    currentPrice: 49.90,
    discountPercentage: 28,
    tags: ["zelda", "nintendo", "switch", "link", "aventura", "goty"],
    platforms: ["Nintendo"],
    developer: "Nintendo",
    releaseYear: 2023,
    stores: [
      { storeName: "Carrefour", price: 49.90, url: "https://carrefour.es", shippingTimeDays: 2, shippingCost: 2.99, rating: 4.4, stock: true },
      { storeName: "Amazon", price: 52.95, url: "https://amazon.es", shippingTimeDays: 1, shippingCost: 0, rating: 4.9, stock: true },
      { storeName: "Nintendo eShop", price: 69.99, url: "https://nintendo.es", shippingTimeDays: 0, shippingCost: 0, rating: 4.8, stock: true },
      { storeName: "GAME", price: 59.99, url: "https://game.es", shippingTimeDays: 2, shippingCost: 3.50, rating: 4.1, stock: true }
    ],
    priceHistory: [
      { date: "Ene 2026", price: 62.99 },
      { date: "Feb 2026", price: 59.99 },
      { date: "Mar 2026", price: 54.90 },
      { date: "Abr 2026", price: 49.90 },
      { date: "May 2026", price: 49.90 },
      { date: "Jun 2026", price: 49.90 }
    ]
  } as GameOffer,

  // 5. Cursos (subCategory: courses)
  {
    id: "course-1",
    title: "Master en React 19: Hooks, Next.js, Redux y Context API",
    category: "Cursos online gratuitos y de pago",
    subCategory: "courses",
    description: "Conviértete en desarrollador Frontend experto. Desde lo absoluto básico de JavaScript, TypeScript, JSX, Hooks personalizados, enrutamiento, hasta despliegue profesional e integraciones de Server Actions con NextJS 15.",
    imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80",
    rating: 4.8,
    reviewCount: 450,
    originalPrice: 129.99,
    currentPrice: 12.99,
    discountPercentage: 90,
    tags: ["react", "frontend", "nextjs", "typescript", "programacion", "fullstack"],
    platform: "Udemy",
    isFree: false,
    hasCertificate: true,
    durationHours: 42,
    language: "Español",
    stores: [
      { storeName: "Udemy Promo", price: 12.99, url: "https://udemy.com", shippingTimeDays: 0, shippingCost: 0, rating: 4.8, stock: true }
    ],
    priceHistory: [
      { date: "Ene 2026", price: 129.99 },
      { date: "Feb 2026", price: 14.99 },
      { date: "Mar 2026", price: 129.99 },
      { date: "Abr 2026", price: 12.99 },
      { date: "May 2026", price: 129.99 },
      { date: "Jun 2026", price: 12.99 }
    ]
  } as CourseOffer,
  {
    id: "course-2",
    title: "Introduction to Generative AI with Large Language Models",
    category: "Cursos online gratuitos y de pago",
    subCategory: "courses",
    description: "Aprende los fundamentos de la Inteligencia Artificial generativa, cómo funcionan los transformadores y los LLMs (como Gemini, Claude o GPT), técnicas avanzadas de prompt engineering y cómo integrarlos vía SDK en producción.",
    imageUrl: "https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=600&q=80",
    rating: 4.9,
    reviewCount: 1680,
    originalPrice: 0.00,
    currentPrice: 0.00,
    discountPercentage: 100,
    tags: ["ia", "ai", "generativa", "gemini", "gratis", "google"],
    platform: "Google Cloud",
    isFree: true,
    hasCertificate: true,
    durationHours: 8,
    language: "English",
    stores: [
      { storeName: "Google Skillshop", price: 0.00, url: "https://skillshop.exceedlms.com", shippingTimeDays: 0, shippingCost: 0, rating: 5.0, stock: true }
    ],
    priceHistory: [
      { date: "Ene 2026", price: 0 },
      { date: "Feb 2026", price: 0 },
      { date: "Mar 2026", price: 0 },
      { date: "Abr 2026", price: 0 },
      { date: "May 2026", price: 0 },
      { date: "Jun 2026", price: 0 }
    ]
  } as CourseOffer,

  // 6. Moda (subCategory: fashion)
  {
    id: "fash-1",
    title: "Zapatillas Deportivas Nike Air Max Pulse",
    category: "Moda y ropa",
    subCategory: "fashion",
    description: "Las Air Max Pulse se inspiran en la escena musical de Londres para dar un toque underground a la icónica línea Air Max. Su mediasuela revestida de tela y los detalles sellados al vacío conservan un aspecto deportivo, moderno y fresco.",
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
    rating: 4.6,
    reviewCount: 520,
    originalPrice: 159.99,
    currentPrice: 95.95,
    discountPercentage: 40,
    tags: ["nike", "zapatillas", "deporte", "calzado", "moda", "rebajas"],
    stores: [
      { storeName: "Nike Oficial", price: 95.95, url: "https://nike.com/es", shippingTimeDays: 3, shippingCost: 0, rating: 4.8, stock: true },
      { storeName: "Zalando", price: 109.00, url: "https://zalando.es", shippingTimeDays: 4, shippingCost: 0, rating: 4.5, stock: true },
      { storeName: "Foot Locker", price: 119.99, url: "https://footlocker.es", shippingTimeDays: 2, shippingCost: 4.90, rating: 4.4, stock: true }
    ],
    priceHistory: [
      { date: "Ene 2026", price: 159.99 },
      { date: "Feb 2026", price: 139.00 },
      { date: "Mar 2026", price: 129.00 },
      { date: "Abr 2026", price: 109.00 },
      { date: "May 2026", price: 95.95 },
      { date: "Jun 2026", price: 95.95 }
    ]
  },

  // 7. Viajes y Hoteles (subCategory: travel)
  {
    id: "trav-1",
    title: "Vuelos de Ida y Vuelta Madrid - París (Fin de Semana)",
    category: "Viajes y hoteles",
    subCategory: "travel",
    description: "Vuelo directo con maleta de cabina incluida. Disfruta de una escapada romántica o de diversión en la mágica Ciudad de la Luz con horarios optimizados de viernes por la tarde a domingo por la noche.",
    imageUrl: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80",
    rating: 4.3,
    reviewCount: 310,
    originalPrice: 189.00,
    currentPrice: 84.00,
    discountPercentage: 55,
    tags: ["paris", "vuelo", "escapada", "vacaciones", "viaje", "barato"],
    stores: [
      { storeName: "Skyscanner Promo", price: 84.00, url: "https://skyscanner.es", shippingTimeDays: 0, shippingCost: 0, rating: 4.7, stock: true },
      { storeName: "Iberia Express", price: 99.00, url: "https://iberia.com", shippingTimeDays: 0, shippingCost: 0, rating: 4.5, stock: true },
      { storeName: "Ryanair", price: 89.00, url: "https://ryanair.com", shippingTimeDays: 0, shippingCost: 0, rating: 3.8, stock: true }
    ],
    priceHistory: [
      { date: "Ene 2026", price: 189 },
      { date: "Feb 2026", price: 159 },
      { date: "Mar 2026", price: 120 },
      { date: "Abr 2026", price: 99 },
      { date: "May 2026", price: 84 },
      { date: "Jun 2026", price: 84 }
    ]
  }
];

export const initialCoupons: Coupon[] = [
  {
    id: "coup-1",
    code: "AMAZON20",
    storeName: "Amazon",
    description: "20€ de descuento en compras de más de 80€ en la categoría de Electrónica y Tecnología.",
    discountValue: "20€",
    successRate: 94,
    expiryDate: "2026-08-30",
    verified: true,
    clicks: 1450,
    category: "Tecnología y electrónica"
  },
  {
    id: "coup-2",
    code: "PCCHOLLO15",
    storeName: "PcComponentes",
    description: "15% de descuento directo en toda la web en componentes y periféricos de marca propia (Tempest, Alurin).",
    discountValue: "15%",
    successRate: 88,
    expiryDate: "2026-07-15",
    verified: true,
    clicks: 820,
    category: "Tecnología y electrónica"
  },
  {
    id: "coup-3",
    code: "COSORISUMMER",
    storeName: "Amazon",
    description: "Cupón especial del 10% adicional aplicable a la compra de freidoras airfryer marca Cosori.",
    discountValue: "10%",
    successRate: 98,
    expiryDate: "2026-07-31",
    verified: true,
    clicks: 440,
    category: "Electrodomésticos"
  },
  {
    id: "coup-4",
    code: "STEAMFREEJUEGO",
    storeName: "Steam (Digital)",
    description: "Código promocional para un juego Indie aleatorio gratis al comprar cualquier DLC de más de 10€.",
    discountValue: "Juego Gratis",
    successRate: 25,
    expiryDate: "2026-06-25",
    verified: false,
    clicks: 2010,
    category: "Juegos de PC, PlayStation, Xbox, Nintendo y móviles al mejor precio"
  },
  {
    id: "coup-5",
    code: "KAVEHOGARES",
    storeName: "KaveHome",
    description: "Descuento directo de 50€ para compras superiores a 500€ en muebles de salón y decoración nórdica.",
    discountValue: "50€",
    successRate: 91,
    expiryDate: "2026-08-15",
    verified: true,
    clicks: 290,
    category: "Muebles y decoración para el hogar"
  },
  {
    id: "coup-6",
    code: "UDEMYREACT90",
    storeName: "Udemy Promo",
    description: "Consigue el Máster en React 19 y desarrollo Frontend a precio mínimo histórico garantizado de 12.99€.",
    discountValue: "90%",
    successRate: 99,
    expiryDate: "2026-06-30",
    verified: true,
    clicks: 3410,
    category: "Cursos online gratuitos y de pago"
  },
  {
    id: "coup-7",
    code: "NIKEOFF30",
    storeName: "Nike Oficial",
    description: "30% adicional aplicable a productos de la sección de outlet de Nike utilizando este código en cesta.",
    discountValue: "30%",
    successRate: 72,
    expiryDate: "2026-07-10",
    verified: true,
    clicks: 1890,
    category: "Moda y ropa"
  }
];

export const initialAlerts: PriceAlert[] = [
  {
    id: "alert-1",
    userEmail: "gammekhabouch@gmail.com",
    targetType: "product",
    targetId: "tech-1",
    targetTitle: "Smartphone Samsung Galaxy S24 Ultra (256GB)",
    targetImage: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=600&q=80",
    thresholdPrice: 1150.00,
    isActive: true,
    createdAt: "2026-06-01T10:00:00Z",
    triggeredAt: "2026-06-12T15:20:00Z" // Triggered because price went to 1129.00
  },
  {
    id: "alert-2",
    userEmail: "gammekhabouch@gmail.com",
    targetType: "game",
    targetId: "game-1",
    targetTitle: "Elden Ring: Shadow of the Erdtree Edition",
    targetImage: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=600&q=80",
    thresholdPrice: 45.00,
    isActive: true,
    createdAt: "2026-06-10T12:00:00Z"
  }
];

export const initialStats: AppStatistics = {
  activeUsers: 8430,
  totalSearchCalls: 45920,
  totalClicksOnOffers: 14210,
  totalCouponsClaimed: 8930,
  salesGeneratedEuro: 124350
};

export const defaultUser: UserProfile = {
  name: "Gamme Khabouch",
  email: "gammekhabouch@gmail.com",
  interests: ["Tecnología y electrónica", "Juegos de PC, PlayStation, Xbox, Nintendo y móviles al mejor precio", "Cursos online gratuitos y de pago"],
  role: "admin", // Standard user is admin so we can see all panes in the demo
  favorites: ["tech-1", "game-1", "course-2"],
  searchHistory: [
    { query: "samsung galaxy s24", timestamp: "2026-06-15T09:30:00Z" },
    { query: "elden ring dlc", timestamp: "2026-06-14T18:15:00Z" },
    { query: "cursos IA gratis", timestamp: "2026-06-12T11:40:00Z" }
  ],
  stats: {
    totalAlerts: 2,
    totalFavorites: 3,
    savedMoneyEuro: 236.45,
    level: "Cazador de Chollos Legendario"
  }
};
