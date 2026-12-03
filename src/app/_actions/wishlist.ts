"use server";

import prisma from "@/libs/prismaDB";
import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { revalidatePath } from "next/cache";

export async function toggleWishlist(productId: string) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    throw new Error("Login required");
  }

  const userId = session.user.id as string;

  const existing = await prisma.wishlistItem.findUnique({
    where: {
      userId_productId: { userId, productId },
    },
  });

  if (existing) {
    await prisma.wishlistItem.delete({ where: { id: existing.id } });
  } else {
    await prisma.wishlistItem.create({
      data: { userId, productId },
    });
  }

  revalidatePath("/wishlist");
  revalidatePath(`/products/${productId}`);
}

export async function getWishlist() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return [];

  return prisma.wishlistItem.findMany({
    where: { userId: session.user.id as string },
    include: {
      product: true,
    },
    orderBy: { created_at: "desc" },
  });
}

export async function isInWishlist(productId: string) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return false;

  const item = await prisma.wishlistItem.findUnique({
    where: {
      userId_productId: {
        userId: session.user.id as string,
        productId,
      },
    },
  });

  return !!item;
}
