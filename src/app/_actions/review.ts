"use server";

import prisma from "@/libs/prismaDB";
import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { revalidatePath } from "next/cache";

export async function createReview(input: {
  productId: string;
  rating: number;
  comment?: string;
}) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    throw new Error("You must be logged in to leave a review");
  }

  if (input.rating < 1 || input.rating > 5) {
    throw new Error("Rating must be between 1 and 5");
  }

  const existing = await prisma.review.findUnique({
    where: {
      productId_userId: {
        productId: input.productId,
        userId: session.user.id as string,
      },
    },
  });

  if (existing) {
    await prisma.review.update({
      where: { id: existing.id },
      data: {
        rating: input.rating,
        comment: input.comment,
      },
    });
  } else {
    await prisma.review.create({
      data: {
        productId: input.productId,
        userId: session.user.id as string,
        rating: input.rating,
        comment: input.comment,
      },
    });
  }

  revalidatePath(`/products/${input.productId}`);
}

export async function getProductReviews(productId: string) {
  return prisma.review.findMany({
    where: { productId },
    include: {
      user: { select: { name: true, image: true } },
    },
    orderBy: { created_at: "desc" },
  });
}

export async function getAverageRating(productId: string) {
  const result = await prisma.review.aggregate({
    where: { productId },
    _avg: { rating: true },
    _count: { rating: true },
  });
  return {
    average: result._avg.rating ?? 0,
    count: result._count.rating,
  };
}
