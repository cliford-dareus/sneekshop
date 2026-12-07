import { notFound } from "next/navigation";
import prisma from "@/libs/prismaDB";
import Cards from "@/components/ui/cards";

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

  const initials =
    seller.name
      ?.split(" ")
      .map((s) => s[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "ST";

  return (
    <section className="container py-8">
      <div className="bg-white rounded-3xl p-6 border border-slate-200/70 shadow-[0_2px_12px_rgba(15,23,42,0.03)] flex items-center gap-4 mb-8">
        {seller.image ? (
          <img
            src={seller.image}
            alt={seller.name || "Seller"}
            className="w-16 h-16 rounded-full object-cover"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="w-16 h-16 rounded-full bg-[#EEF0FF] text-[#5B4EF5] font-display font-bold text-xl flex items-center justify-center">
            {initials}
          </div>
        )}
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
            {seller.name || "Independent Store"}
          </h1>
          <p className="text-sm text-slate-500 tabular-nums">
            {seller.product.length}{" "}
            {seller.product.length === 1 ? "product" : "products"} listed
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {seller.product.map((product) => (
          <Cards key={product.id} item={product} />
        ))}
      </div>

      {seller.product.length === 0 && (
        <p className="text-slate-500 text-center py-12 text-sm">
          This seller hasn&apos;t listed any products yet.
        </p>
      )}
    </section>
  );
}
