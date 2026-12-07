import { notFound } from "next/navigation";
import prisma from "@/libs/prismaDB";
import Cards from "@/components/ui/cards";
import Image from "next/image";

type Props = { params: Promise<{ sellerId: string }> };

export default async function SellerPage({ params }: Props) {
  const { sellerId } = await params;
  const seller = await prisma.user.findUnique({
    where: { id: sellerId },
    select: {
      id: true,
      name: true,
      image: true,
      product: {
        orderBy: { created_at: "desc" },
        take: 24,
      },
    },
  });

  if (!seller) notFound();

  return (
    <section className="container py-8">
      <div className="flex items-center gap-4 mb-8">
        {seller.image ? (
          <Image
            src={seller.image}
            alt={seller.name || "Seller"}
            width={80}
            height={80}
            className="rounded-full"
          />
        ) : (
          <div className="w-20 h-20 bg-slate-700 rounded-full" />
        )}
        <div>
          <h1 className="text-3xl font-koulen">{seller.name || "Seller"}</h1>
          <p className="text-slate-400">{seller.product.length} products</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {seller.product.map((product) => (
          <Cards key={product.id} item={product} />
        ))}
      </div>

      {seller.product.length === 0 && (
        <p className="text-slate-500 text-center py-12">
          This seller hasn&apos;t listed any products yet.
        </p>
      )}
    </section>
  );
}
