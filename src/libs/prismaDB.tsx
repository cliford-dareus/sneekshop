import { PrismaClient } from "@prisma/client";
import {
  SEED_PRODUCTS,
  SEED_COLLECTIONS,
  SEED_REVIEWS,
  type MockProduct,
} from "./mock-store";

interface CartRecord {
  id: string;
  items: string;
  clientstripesecret: string | null;
  checkoutsessionId: string | null;
  paymentIntentId: string | null;
  created_at: Date;
  updated_at: Date;
}

const globalForStore = globalThis as unknown as {
  __mockProducts?: MockProduct[];
  __mockCarts?: Map<string, CartRecord>;
  __mockWishlist?: Array<{ id: string; userId: string; productId: string; created_at: Date }>;
  __mockReviews?: typeof SEED_REVIEWS;
  __mockOrders?: Array<Record<string, unknown>>;
  __mockUsers?: Array<Record<string, unknown>>;
};

function getMockState() {
  if (!globalForStore.__mockProducts) {
    globalForStore.__mockProducts = [...SEED_PRODUCTS];
  }
  if (!globalForStore.__mockCarts) {
    globalForStore.__mockCarts = new Map<string, CartRecord>();
  }
  if (!globalForStore.__mockWishlist) {
    globalForStore.__mockWishlist = [];
  }
  if (!globalForStore.__mockReviews) {
    globalForStore.__mockReviews = [...SEED_REVIEWS];
  }
  if (!globalForStore.__mockOrders) {
    globalForStore.__mockOrders = [];
  }
  if (!globalForStore.__mockUsers) {
    globalForStore.__mockUsers = [];
  }
  return {
    products: globalForStore.__mockProducts,
    carts: globalForStore.__mockCarts,
    wishlist: globalForStore.__mockWishlist,
    reviews: globalForStore.__mockReviews,
    orders: globalForStore.__mockOrders,
    users: globalForStore.__mockUsers,
  };
}

function filterProducts(
  list: MockProduct[],
  where?: Record<string, unknown>
): MockProduct[] {
  if (!where) return list;

  let result = list;

  const andClause = (where.AND as Record<string, unknown> | undefined) ?? where;

  if (andClause.category) {
    result = result.filter((p) => p.category === andClause.category);
  }
  if (andClause.subCategory) {
    result = result.filter(
      (p) =>
        p.subCategory.toLowerCase() ===
        String(andClause.subCategory).toLowerCase()
    );
  }
  if (andClause.sellerId) {
    result = result.filter((p) => p.sellerId === andClause.sellerId);
  }
  if (andClause.title) {
    result = result.filter((p) => p.title === andClause.title);
  }
  if (andClause.id) {
    if (typeof andClause.id === "string") {
      result = result.filter((p) => p.id === andClause.id);
    } else if (
      typeof andClause.id === "object" &&
      andClause.id !== null &&
      "in" in andClause.id
    ) {
      const ids = (andClause.id as { in: string[] }).in;
      result = result.filter((p) => ids.includes(p.id));
    }
  }
  if (
    andClause.price &&
    typeof andClause.price === "object" &&
    andClause.price !== null
  ) {
    const { gte, lte } = andClause.price as { gte?: number; lte?: number };
    if (typeof gte === "number" && !Number.isNaN(gte)) {
      result = result.filter((p) => p.price >= gte);
    }
    if (typeof lte === "number" && !Number.isNaN(lte)) {
      result = result.filter((p) => p.price <= lte);
    }
  }
  if (Array.isArray(where.OR)) {
    const queries = where.OR as Array<Record<string, unknown>>;
    result = result.filter((p) =>
      queries.some((cond) => {
        if (cond.title && typeof cond.title === "object" && "contains" in cond.title) {
          const q = String((cond.title as { contains: string }).contains).toLowerCase();
          return p.title.toLowerCase().includes(q);
        }
        if (cond.description && typeof cond.description === "object" && "contains" in cond.description) {
          const q = String((cond.description as { contains: string }).contains).toLowerCase();
          return p.description.toLowerCase().includes(q);
        }
        if (cond.subCategory && typeof cond.subCategory === "object" && "contains" in cond.subCategory) {
          const q = String((cond.subCategory as { contains: string }).contains).toLowerCase();
          return p.subCategory.toLowerCase().includes(q);
        }
        if (cond.tags && typeof cond.tags === "object" && "hasSome" in cond.tags) {
          const tags = (cond.tags as { hasSome: string[] }).hasSome.map((t) =>
            t.toLowerCase()
          );
          return p.tags.some((t) => tags.includes(t.toLowerCase()));
        }
        return false;
      })
    );
  }

  return result;
}

const createMockPrisma = (): PrismaClient => {
  const models: Record<string, Record<string, (...args: unknown[]) => Promise<unknown>>> = {
    product: {
      findMany: async (args?: unknown) => {
        const opts = (args as Record<string, unknown>) ?? {};
        const state = getMockState();
        let list = filterProducts(state.products, opts.where as Record<string, unknown>);
        const orderBy = opts.orderBy as Record<string, string> | undefined;
        if (orderBy) {
          const [key, dir] = Object.entries(orderBy)[0] ?? [];
          if (key === "price") {
            list = [...list].sort((a, b) =>
              dir === "asc" ? a.price - b.price : b.price - a.price
            );
          } else if (key === "title") {
            list = [...list].sort((a, b) =>
              dir === "asc"
                ? a.title.localeCompare(b.title)
                : b.title.localeCompare(a.title)
            );
          }
        }
        const skip = typeof opts.skip === "number" ? opts.skip : 0;
        const take = typeof opts.take === "number" ? opts.take : list.length;
        return list.slice(skip, skip + take);
      },
      findUnique: async (args?: unknown) => {
        const opts = (args as { where?: { id?: string } }) ?? {};
        const state = getMockState();
        return state.products.find((p) => p.id === opts.where?.id) ?? null;
      },
      findFirst: async (args?: unknown) => {
        const opts = (args as { where?: Record<string, unknown> }) ?? {};
        const state = getMockState();
        return filterProducts(state.products, opts.where)[0] ?? null;
      },
      count: async (args?: unknown) => {
        const opts = (args as { where?: Record<string, unknown> }) ?? {};
        const state = getMockState();
        return filterProducts(state.products, opts.where).length;
      },
      create: async (args?: unknown) => {
        const opts = (args as { data?: Partial<MockProduct> }) ?? {};
        const state = getMockState();
        const created: MockProduct = {
          id: `prod-${Date.now()}`,
          title: opts.data?.title ?? "Untitled Product",
          price: Number(opts.data?.price ?? 0),
          brand: "Sneekshop",
          rating: 5,
          delivery: "standard",
          images: (opts.data?.images as string) ?? "[]",
          inventory: Number(opts.data?.inventory ?? 10),
          description: opts.data?.description ?? "",
          category: opts.data?.category ?? "CLOTHING",
          subCategory: opts.data?.subCategory ?? "tops",
          tags: opts.data?.tags ?? ["NEW"],
          sizes: opts.data?.sizes ?? [],
          sellerId: opts.data?.sellerId ?? "seller-stride-lab",
          collectionIds: [],
          seller: {
            id: opts.data?.sellerId ?? "seller-stride-lab",
            name: "Independent Store",
            image: null,
            payment: { stripeAccountId: null, detailsSubmitted: false },
          },
          created_at: new Date(),
          updated_at: new Date(),
        };
        state.products.unshift(created);
        return created;
      },
      update: async (args?: unknown) => {
        const opts = (args as { where?: { id?: string }; data?: Partial<MockProduct> }) ?? {};
        return { id: opts.where?.id ?? "mock-id", ...(opts.data ?? {}) };
      },
      delete: async () => ({}),
    },
    collection: {
      findMany: async (args?: unknown) => {
        const opts = (args as { where?: { sellerId?: string }; skip?: number; take?: number }) ?? {};
        let cols = SEED_COLLECTIONS;
        if (opts.where?.sellerId) {
          cols = cols.filter((c) => c.sellerId === opts.where?.sellerId);
        }
        const skip = typeof opts.skip === "number" ? opts.skip : 0;
        const take = typeof opts.take === "number" ? opts.take : cols.length;
        return cols.slice(skip, skip + take);
      },
      findUnique: async (args?: unknown) => {
        const opts = (args as { where?: { id?: string; name?: string } }) ?? {};
        return (
          SEED_COLLECTIONS.find(
            (c) =>
              (opts.where?.id && c.id === opts.where.id) ||
              (opts.where?.name && c.name === opts.where.name)
          ) ?? null
        );
      },
      count: async () => SEED_COLLECTIONS.length,
      create: async (args?: unknown) => {
        const opts = (args as { data?: Record<string, unknown> }) ?? {};
        return { id: `col-${Date.now()}`, ...(opts.data ?? {}) };
      },
    },
    carts: {
      findUnique: async (args?: unknown) => {
        const opts = (args as { where?: { id?: string } }) ?? {};
        const state = getMockState();
        return opts.where?.id ? state.carts.get(opts.where.id) ?? null : null;
      },
      findFirst: async (args?: unknown) => {
        const opts = (args as { where?: { id?: string } }) ?? {};
        const state = getMockState();
        return opts.where?.id ? state.carts.get(opts.where.id) ?? null : null;
      },
      create: async (args?: unknown) => {
        const opts = (args as { data?: { items?: string } }) ?? {};
        const state = getMockState();
        const id = `cart-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        const record: CartRecord = {
          id,
          items: opts.data?.items ?? "[]",
          clientstripesecret: null,
          checkoutsessionId: null,
          paymentIntentId: null,
          created_at: new Date(),
          updated_at: new Date(),
        };
        state.carts.set(id, record);
        return record;
      },
      update: async (args?: unknown) => {
        const opts = (args as { where?: { id?: string }; data?: Partial<CartRecord> }) ?? {};
        const state = getMockState();
        const id = opts.where?.id ?? "";
        const existing = state.carts.get(id);
        if (!existing) return null;
        const updated: CartRecord = {
          ...existing,
          ...(opts.data ?? {}),
          updated_at: new Date(),
        };
        state.carts.set(id, updated);
        return updated;
      },
    },
    review: {
      findMany: async (args?: unknown) => {
        const opts = (args as { where?: { productId?: string } }) ?? {};
        const state = getMockState();
        return opts.where?.productId
          ? state.reviews.filter((r) => r.productId === opts.where?.productId)
          : state.reviews;
      },
      findUnique: async () => null,
      aggregate: async (args?: unknown) => {
        const opts = (args as { where?: { productId?: string } }) ?? {};
        const state = getMockState();
        const matched = state.reviews.filter(
          (r) => !opts.where?.productId || r.productId === opts.where.productId
        );
        if (!matched.length) return { _avg: { rating: 4.8 }, _count: { rating: 12 } };
        const avg = matched.reduce((s, r) => s + r.rating, 0) / matched.length;
        return { _avg: { rating: avg }, _count: { rating: matched.length } };
      },
      create: async (args?: unknown) => ({
        id: `rev-${Date.now()}`,
        ...((args as { data?: Record<string, unknown> })?.data ?? {}),
      }),
      update: async (args?: unknown) => ({
        id: "rev-updated",
        ...((args as { data?: Record<string, unknown> })?.data ?? {}),
      }),
    },
    user: {
      findUnique: async (args?: unknown) => {
        const opts = (args as { where?: { id?: string; email?: string } }) ?? {};
        const sellerMatch = SEED_PRODUCTS.find((p) => p.seller.id === opts.where?.id);
        if (sellerMatch) {
          return {
            ...sellerMatch.seller,
            product: SEED_PRODUCTS.filter((p) => p.sellerId === sellerMatch.seller.id),
          };
        }
        return null;
      },
      findFirst: async () => null,
      create: async (args?: unknown) => ({
        id: `user-${Date.now()}`,
        ...((args as { data?: Record<string, unknown> })?.data ?? {}),
      }),
    },
  };

  const fallbackModel = {
    findMany: async () => [],
    findFirst: async () => null,
    findUnique: async () => null,
    create: async (args?: { data?: Record<string, unknown> }) => ({
      id: "mock-id",
      ...(args?.data ?? {}),
    }),
    update: async (args?: { data?: Record<string, unknown> }) => ({
      id: "mock-id",
      ...(args?.data ?? {}),
    }),
    upsert: async (args?: { create?: Record<string, unknown> }) => ({
      id: "mock-id",
      ...(args?.create ?? {}),
    }),
    delete: async () => ({}),
    deleteMany: async () => ({ count: 0 }),
    updateMany: async () => ({ count: 0 }),
    count: async () => 0,
    aggregate: async () => ({ _avg: { rating: 0 }, _count: { rating: 0 } }),
  };

  const proxy: PrismaClient = new Proxy({} as PrismaClient, {
    get(_, prop) {
      if (prop === "$transaction") {
        return async (arg: unknown) => {
          if (typeof arg === "function") return arg(proxy);
          if (Array.isArray(arg)) return Promise.all(arg);
          return [];
        };
      }
      if (prop === "$connect" || prop === "$disconnect") {
        return async () => {};
      }
      if (typeof prop === "symbol" || prop === "then") {
        return undefined;
      }
      return models[String(prop)] ?? fallbackModel;
    },
  });
  return proxy;
};

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

let prisma: PrismaClient;

if (!process.env.DATABASE_URL) {
  prisma = createMockPrisma();
} else {
  try {
    const client = globalForPrisma.prisma || new PrismaClient();
    const mockFallback = createMockPrisma();
    prisma = new Proxy(client, {
      get(target, prop, receiver) {
        const val = Reflect.get(target, prop, receiver);
        if (
          typeof prop === "string" &&
          !prop.startsWith("$") &&
          val &&
          typeof val === "object"
        ) {
          return new Proxy(val, {
            get(modelTarget, methodProp, modelReceiver) {
              const method = Reflect.get(modelTarget, methodProp, modelReceiver);
              if (typeof method === "function") {
                return async (...args: unknown[]) => {
                  try {
                    return await method.apply(modelTarget, args);
                  } catch (err) {
                    const msg =
                      err instanceof Error ? err.message : String(err);
                    if (
                      msg.includes("PrismaClientInitializationError") ||
                      msg.includes("Server selection timeout") ||
                      msg.includes("Environment variable not found") ||
                      msg.includes("connect") ||
                      (err as { name?: string })?.name ===
                        "PrismaClientInitializationError"
                    ) {
                      const fallbackModel = (
                        mockFallback as unknown as Record<
                          string,
                          Record<
                            string,
                            (...a: unknown[]) => Promise<unknown>
                          >
                        >
                      )[prop];
                      if (
                        fallbackModel &&
                        typeof fallbackModel[String(methodProp)] === "function"
                      ) {
                        return fallbackModel[String(methodProp)](...args);
                      }
                      return null;
                    }
                    throw err;
                  }
                };
              }
              return method;
            },
          });
        }
        return typeof val === "function" ? val.bind(target) : val;
      },
    });
    if (process.env.NODE_ENV === "development") {
      globalForPrisma.prisma = client;
    }
  } catch {
    prisma = createMockPrisma();
  }
}

export default prisma;