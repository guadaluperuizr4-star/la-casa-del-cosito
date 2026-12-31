export const catalogProducts = [
  {
    slug: "coche-acrobatico-rc-4x4",
    name: "Coche Acrobático RC 4×4 con luces RGB y efecto de humo",
    provider: "ELE-GATE",
    sku: "JUG.JC021.VERDE",
    color: "Verde",
    priceMXN: 849,
    category: "Familia",
    subcategory: "Juguetes",
    visibleInStore: false,
    description:
      "Coche acrobático a control remoto 4×4 con luces RGB y efecto de humo.",
    cardImageSrc: "/images/coche-rc/JUG.JC021.AZUL_01-600x600.jpg!webp",
    images: [
      {
        src: "/images/coche-rc/JUG.JC021.VERDE_05-600x600.jpg!webp",
        alt: "Coche Acrobático RC 4×4 verde",
        color: "Verde",
        width: 600,
        height: 600,
      },
      {
        src: "/images/coche-rc/JUG.JC021.AZUL_01-600x600.jpg!webp",
        alt: "Coche Acrobático RC 4×4 azul, fotografía 1",
        color: "Azul",
        width: 600,
        height: 600,
      },
      {
        src: "/images/coche-rc/JUG.JC021.AZUL_02-100x100.jpg!webp",
        alt: "Coche Acrobático RC 4×4 azul, fotografía 2",
        color: "Azul",
        width: 100,
        height: 100,
      },
      {
        src: "/images/coche-rc/JUG.JC021.AZUL_06-600x600.jpg!webp",
        alt: "Coche Acrobático RC 4×4 azul, fotografía 3",
        color: "Azul",
        width: 600,
        height: 600,
      },
    ],
    checkoutUrl: null,
    availability: "Sujeta a confirmación antes de cada venta",
  },
] as const;

export type CatalogProduct = (typeof catalogProducts)[number];
