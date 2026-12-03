"use server";

import prisma from "@/libs/prismaDB";

export async function searchProducts(query: string) {
  if (!query || query.trim().length < 2) return [];

  const q = query.trim();

  return prisma.product.findMany({
    where: {
      OR: [
        { title: { contains: q, mode: "insensitive" } },
        { description: { contains: q, mode: "insensitive" } },
        { tags: { hasSome: [q.toLowerCase()] } },
        { subCategory: { contains: q, mode: "insensitive" } },
      ],
    },
    take: 20,
    orderBy: { created_at: "desc" },
    include: {
      seller: { select: { name: true } },
    },
  });
}
