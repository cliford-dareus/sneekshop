"use server";

import prisma from "@/libs/prismaDB";
import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { revalidatePath } from "next/cache";

export async function getBuyerOrders() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return [];

  return prisma.order.findMany({
    where: { userId: session.user.id as string },
    orderBy: { created_at: "desc" },
  });
}

export async function updateOrderStatus(orderId: string, status: string) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) throw new Error("Unauthorized");

  const order = await prisma.order.findUnique({ where: { id: orderId } });
  if (!order || order.sellerId !== session.user.id) {
    throw new Error("Not allowed");
  }

  const valid = ["paid", "processing", "shipped", "delivered", "cancelled"];
  if (!valid.includes(status)) throw new Error("Invalid status");

  await prisma.order.update({
    where: { id: orderId },
    data: { status },
  });

  revalidatePath("/dashboard/sales");
}
