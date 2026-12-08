"use server";

import prisma from "@/libs/prismaDB";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import type { CartItems } from "@/libs/type";

function parseCartItems(raw: unknown): CartItems[] {
    if (!raw) return [];
    try {
        const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
        if (!Array.isArray(parsed)) return [];
        return parsed.filter(
            (item): item is CartItems =>
                item &&
                typeof item === "object" &&
                typeof item.id === "string" &&
                typeof item.quantity === "number" &&
                item.quantity > 0 &&
                (item.size === undefined || typeof item.size === "string")
        );
    } catch {
        return [];
    }
}

/**
 * Add an item to the cart (or create a new cart).
 * Validates quantity and product existence + inventory when possible.
 */
export const addToCart = async (item: CartItems) => {
    if (!item?.id || typeof item.quantity !== "number" || item.quantity < 1) {
        throw new Error("Invalid cart item");
    }

    // Basic product + inventory check
    const product = await prisma.product.findUnique({
        where: { id: item.id },
        select: { id: true, inventory: true, sizes: true },
    });

    if (!product) {
        throw new Error("Product not found");
    }

    if (product.inventory < item.quantity) {
        throw new Error("Not enough inventory");
    }

    if (product.sizes.length > 0) {
        if (
            !item.size ||
            !product.sizes.includes(item.size as (typeof product.sizes)[number])
        ) {
            throw new Error("Choose a valid product size");
        }
    } else if (item.size) {
        throw new Error("This product does not have size options");
    }

    const cookieStore = await cookies();
    const cartId = cookieStore.get("cartId")?.value;

    if (cartId) {
        const existingCart = await prisma.carts.findUnique({
            where: { id: cartId },
        });

        if (!existingCart) {
            // Stale cookie — create a fresh cart
            const newCart = await prisma.carts.create({
                data: { items: JSON.stringify([item]) },
            });
            cookieStore.set("cartId", String(newCart.id));
            revalidatePath("/");
            return;
        }

        const items = parseCartItems(existingCart.items);
        const existing = items.find(
            (i) => i.id === item.id && i.size === item.size
        );
        const others = items.filter(
            (i) => i.id !== item.id || i.size !== item.size
        );

        const newQuantity = existing
            ? existing.quantity + item.quantity
            : item.quantity;

        if (product.inventory < newQuantity) {
            throw new Error("Not enough inventory");
        }

        await prisma.carts.update({
            where: { id: cartId },
            data: {
                items: JSON.stringify([
                    ...others,
                    { ...item, quantity: newQuantity },
                ]),
            },
        });
        revalidatePath("/");
        return;
    }

    // No cart yet
    const newCart = await prisma.carts.create({
        data: { items: JSON.stringify([item]) },
    });
    cookieStore.set("cartId", String(newCart.id));
    revalidatePath("/");
};

/** Get cart items + product details + unique seller IDs */
export const getCart = async (cartId: string | undefined) => {
    if (!cartId) {
        return [[], [], []] as [CartItems[], Awaited<ReturnType<typeof getCartItemsDetails>>, string[]];
    }

    const cart = await prisma.carts.findUnique({
        where: { id: cartId },
        select: { id: true, items: true },
    });

    if (!cart) {
        return [[], [], []];
    }

    const cartItems = parseCartItems(cart.items);
    const cartItemsDetails = await getCartItemsDetails(cartId, cartItems);

    const uniqueSellerId = Array.from(
        new Set(cartItemsDetails.map((item) => item.seller.id))
    );

    return [cartItems, cartItemsDetails, uniqueSellerId] as const;
};

/** Get line items for a specific seller (used at checkout) */
export const getCartLineItems = async (sellerId: string) => {
    const cartId = (await cookies()).get("cartId")?.value;
    if (!cartId) return [];

    const cart = await prisma.carts.findUnique({
        where: { id: cartId },
        select: { items: true },
    });

    if (!cart) return [];

    const cartItems = parseCartItems(cart.items);
    const productIds = cartItems.map((item) => item.id);
    if (productIds.length === 0) return [];

    const uniqueProductIds = Array.from(new Set(productIds));

    const products = await prisma.product.findMany({
        select: {
            id: true,
            title: true,
            description: true,
            category: true,
            subCategory: true,
            tags: true,
            price: true,
            inventory: true,
            images: true,
            sellerId: true,
            delivery: true,
            seller: {
                select: {
                    payment: true,
                },
            },
        },
        where: {
            id: { in: uniqueProductIds },
            sellerId: sellerId,
        },
    });

    return products.flatMap((product) =>
        cartItems
            .filter((item) => item.id === product.id)
            .map((item) => ({
                ...product,
                quantity: item.quantity,
                size: item.size,
            }))
    );
};

export type ProductWithQuantityAndSeller = Awaited<
    ReturnType<typeof getCartLineItems>
>;

/** Update quantity of an existing cart item (0 removes it) */
export const updateCartItem = async (item: CartItems) => {
    if (!item?.id || typeof item.quantity !== "number" || item.quantity < 0) {
        throw new Error("Invalid cart item");
    }

    const cartId = (await cookies()).get("cartId")?.value;
    if (!cartId) return;

    const cart = await prisma.carts.findUnique({
        where: { id: cartId },
    });
    if (!cart) return;

    const items = parseCartItems(cart.items);
    const others = items.filter(
        (i) => i.id !== item.id || i.size !== item.size
    );

    if (item.quantity > 0) {
        // Optional: re-check inventory
        const product = await prisma.product.findUnique({
            where: { id: item.id },
            select: { inventory: true },
        });
        if (product && product.inventory < item.quantity) {
            throw new Error("Not enough inventory");
        }

        await prisma.carts.update({
            where: { id: cartId },
            data: {
                items: JSON.stringify([...others, { ...item }]),
            },
        });
    } else {
        await prisma.carts.update({
            where: { id: cartId },
            data: {
                items: JSON.stringify(others),
            },
        });
    }

    revalidatePath("/");
};

/** Clear all items from the current cart */
export const clearCartActions = async () => {
    const cartId = (await cookies()).get("cartId")?.value;
    if (!cartId) return;

    const cart = await prisma.carts.findFirst({
        where: { id: cartId },
    });

    if (!cart) {
        throw new Error("Cart does not exist");
    }

    await prisma.carts.update({
        where: { id: cartId },
        data: { items: JSON.stringify([]) },
    });

    revalidatePath("/");
};

/** Resolve product details for items currently in the cart */
export const getCartItemsDetails = async (
    cartId: string | undefined,
    cartItems: CartItems[]
) => {
    if (!cartId || !cartItems.length) return [];

    const productIds = cartItems.map((item) => item.id);
    if (!productIds.length) return [];

    const productDetails = await prisma.product.findMany({
        where: {
            id: { in: productIds },
        },
        include: {
            seller: {
                select: {
                    name: true,
                    id: true,
                },
            },
        },
    });

    return productDetails;
};

export type CartItemsDetails = Awaited<
    ReturnType<typeof getCartItemsDetails>
>;
