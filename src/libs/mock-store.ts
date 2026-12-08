import type { $Enums } from "@prisma/client";

export interface MockProduct {
  id: string;
  title: string;
  price: number;
  originalPrice?: number;
  brand: string;
  rating: number;
  delivery: "standard" | "pickup";
  sizes?: string[];
  spotlight?: boolean;
  images: string;
  inventory: number;
  description: string;
  category: $Enums.Category;
  subCategory: string;
  tags: string[];
  sellerId: string;
  collectionIds: string[];
  seller: {
    id: string;
    name: string;
    image: string | null;
    payment: { stripeAccountId: string | null; detailsSubmitted: boolean | null } | null;
  };
  created_at: Date;
  updated_at: Date;
}

const SELLERS = {
  stride: {
    id: "seller-stride-lab",
    name: "Stride Lab Studio",
    image: null,
    payment: { stripeAccountId: null, detailsSubmitted: false },
  },
  apex: {
    id: "seller-apex-athletics",
    name: "Apex Athletics",
    image: null,
    payment: { stripeAccountId: null, detailsSubmitted: false },
  },
  mono: {
    id: "seller-mono-gear",
    name: "Mono Gear Co.",
    image: null,
    payment: { stripeAccountId: null, detailsSubmitted: false },
  },
};

export const SEED_PRODUCTS: MockProduct[] = [
  {
    id: "prod-nike-ice-runner",
    title: "Lightweight White Nike Air Runner",
    price: 210,
    brand: "Nike",
    rating: 4.9,
    delivery: "standard",
    images: JSON.stringify([
      {
        id: "img-1",
        name: "sneaker_white_iceblue",
        url: "/images/sneaker_white_iceblue_1796684212140.jpg",
      },
    ]),
    inventory: 18,
    description:
      "Breathable engineered mesh upper with responsive foam cushioning and ice-blue outsole pods built for daily road miles and clean everyday wear.",
    category: "SHOES",
    subCategory: "sneakers",
    tags: ["featured", "NEW", "Top item"],
    sellerId: SELLERS.stride.id,
    collectionIds: ["col-essentials"],
    seller: SELLERS.stride,
    created_at: new Date("2026-11-18T10:00:00Z"),
    updated_at: new Date("2026-11-18T10:00:00Z"),
  },
  {
    id: "prod-smart-watch-wh22",
    title: "Smart Watch WH22-6 Fitness Edition",
    price: 345,
    originalPrice: 410,
    brand: "Xiaomi",
    rating: 4.8,
    delivery: "standard",
    images: JSON.stringify([
      {
        id: "img-2",
        name: "watch_sport_silver",
        url: "/images/watch_sport_silver_1796684211898.jpg",
      },
    ]),
    inventory: 12,
    description:
      "Titanium-bezel multisport smartwatch with dual-band GPS, heart-rate telemetry, 10-day battery life, and fluoroelastomer strap.",
    category: "ACCESSORIES",
    subCategory: "watches",
    tags: ["featured", "Top item", "NEW"],
    sellerId: SELLERS.mono.id,
    collectionIds: ["col-essentials"],
    seller: SELLERS.mono,
    created_at: new Date("2026-11-16T10:00:00Z"),
    updated_at: new Date("2026-11-16T10:00:00Z"),
  },
  {
    id: "prod-therma-hoodie",
    title: "Nike White Therma-Fit Pullover Hoodie",
    price: 155,
    brand: "Nike",
    rating: 4.9,
    delivery: "pickup",
    spotlight: true,
    images: JSON.stringify([
      {
        id: "img-3",
        name: "hoodie_indigo_editorial",
        url: "/images/hoodie_indigo_editorial_1796684211983.jpg",
      },
    ]),
    inventory: 24,
    description:
      "Heavyweight thermal fleece pullover engineered to lock in warmth without bulk, featuring articulated shoulders and minimalist tonal embroidery.",
    category: "CLOTHING",
    subCategory: "tops",
    tags: ["featured", "NEW", "best seller"],
    sellerId: SELLERS.apex.id,
    collectionIds: ["col-training"],
    seller: SELLERS.apex,
    created_at: new Date("2026-11-15T10:00:00Z"),
    updated_at: new Date("2026-11-15T10:00:00Z"),
  },
  {
    id: "prod-retro-cobalt-high",
    title: "Court Retro High Cobalt Leather",
    price: 185,
    originalPrice: 225,
    brand: "New Balance",
    rating: 4.7,
    delivery: "standard",
    images: JSON.stringify([
      {
        id: "img-4",
        name: "sneaker_retro_cobalt",
        url: "/images/sneaker_retro_cobalt_1796684214742.jpg",
      },
    ]),
    inventory: 9,
    description:
      "Full-grain tumbled leather upper in slate gray and cobalt blue over a stitched cupsole with vintage court DNA.",
    category: "SHOES",
    subCategory: "sneakers",
    tags: ["featured", "NEW"],
    sellerId: SELLERS.stride.id,
    collectionIds: ["col-court"],
    seller: SELLERS.stride,
    created_at: new Date("2026-11-14T10:00:00Z"),
    updated_at: new Date("2026-11-14T10:00:00Z"),
  },
  {
    id: "prod-storm-shell-jacket",
    title: "Apex 3L Technical Storm Shell Jacket",
    price: 268,
    originalPrice: 320,
    brand: "Columbia",
    rating: 4.6,
    delivery: "standard",
    images: JSON.stringify([
      {
        id: "img-5",
        name: "jacket_tech_slate",
        url: "/images/jacket_tech_slate_1796684213466.jpg",
      },
    ]),
    inventory: 14,
    description:
      "Seam-sealed 3-layer waterproof shell with storm-flap chest pockets, matte aqua-guard zippers, and packable storm hood.",
    category: "CLOTHING",
    subCategory: "jackets",
    tags: ["featured", "Top item"],
    sellerId: SELLERS.apex.id,
    collectionIds: ["col-training"],
    seller: SELLERS.apex,
    created_at: new Date("2026-11-12T10:00:00Z"),
    updated_at: new Date("2026-11-12T10:00:00Z"),
  },
  {
    id: "prod-mono-sling-kit",
    title: "Ballistic Crossbody Sling & Polarized Shades",
    price: 128,
    brand: "Adidas",
    rating: 4.5,
    delivery: "pickup",
    images: JSON.stringify([
      {
        id: "img-6",
        name: "sling_bag_shades",
        url: "/images/sling_bag_shades_1796684212862.jpg",
      },
    ]),
    inventory: 30,
    description:
      "Weather-resistant Cordura nylon everyday sling with magnetic Fidlock buckle, paired with lightweight polarized matte frames.",
    category: "ACCESSORIES",
    subCategory: "sunglasses",
    tags: ["NEW", "popular"],
    sellerId: SELLERS.mono.id,
    collectionIds: ["col-essentials"],
    seller: SELLERS.mono,
    created_at: new Date("2026-11-10T10:00:00Z"),
    updated_at: new Date("2026-11-10T10:00:00Z"),
  },
];

export const SEED_COLLECTIONS = [
  {
    id: "col-essentials",
    name: "Everyday Studio Essentials",
    sellerId: SELLERS.stride.id,
    productIds: [
      "prod-nike-ice-runner",
      "prod-smart-watch-wh22",
      "prod-mono-sling-kit",
    ],
    products: [SEED_PRODUCTS[0], SEED_PRODUCTS[1], SEED_PRODUCTS[5]],
    created_at: new Date("2026-11-01T10:00:00Z"),
    updated_at: new Date("2026-11-01T10:00:00Z"),
  },
  {
    id: "col-training",
    name: "Performance & Outerwear",
    sellerId: SELLERS.apex.id,
    productIds: ["prod-therma-hoodie", "prod-storm-shell-jacket"],
    products: [SEED_PRODUCTS[2], SEED_PRODUCTS[4]],
    created_at: new Date("2026-11-02T10:00:00Z"),
    updated_at: new Date("2026-11-02T10:00:00Z"),
  },
  {
    id: "col-court",
    name: "Court Heritage Drops",
    sellerId: SELLERS.stride.id,
    productIds: ["prod-retro-cobalt-high", "prod-nike-ice-runner"],
    products: [SEED_PRODUCTS[3], SEED_PRODUCTS[0]],
    created_at: new Date("2026-11-03T10:00:00Z"),
    updated_at: new Date("2026-11-03T10:00:00Z"),
  },
];

export const SEED_REVIEWS = [
  {
    id: "rev-1",
    productId: "prod-nike-ice-runner",
    userId: "user-demo-1",
    rating: 5,
    comment: "Super clean finish and feels weightless on 5k runs.",
    user: { name: "Jordan Vance", image: null },
    created_at: new Date("2026-11-19T10:00:00Z"),
    updated_at: new Date("2026-11-19T10:00:00Z"),
  },
  {
    id: "rev-2",
    productId: "prod-therma-hoodie",
    userId: "user-demo-2",
    rating: 5,
    comment: "Heavyweight drape and warm fleece lining—instant favorite.",
    user: { name: "Maya Lin", image: null },
    created_at: new Date("2026-11-17T10:00:00Z"),
    updated_at: new Date("2026-11-17T10:00:00Z"),
  },
  {
    id: "rev-3",
    productId: "prod-smart-watch-wh22",
    userId: "user-demo-3",
    rating: 5,
    comment: "Sharp OLED display and accurate pace tracking.",
    user: { name: "Devon Brooks", image: null },
    created_at: new Date("2026-11-16T10:00:00Z"),
    updated_at: new Date("2026-11-16T10:00:00Z"),
  },
];
