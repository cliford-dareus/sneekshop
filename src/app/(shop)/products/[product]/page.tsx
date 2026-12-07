import { notFound } from "next/navigation";
import Link from "next/link";
import prisma from "@/libs/prismaDB";
import { addToCart } from "@/app/_actions/cart";
import { getProductReviews, getAverageRating } from "@/app/_actions/review";
import { isInWishlist, toggleWishlist } from "@/app/_actions/wishlist";
import { ArrowLeft, Heart, ShoppingBag, Star, Store } from "lucide-react";

type Props = {
  params: Promise<{ product: string }>;
};

export default async function ProductPage({ params }: Props) {
  const { product: productId } = await params;
  const product = await prisma.product.findUnique({
    where: { id: productId },
    include: {
      seller: {
        select: { id: true, name: true, image: true },
      },
    },
  });

  if (!product) {
    notFound();
  }

  const [reviews, rating, inWishlist] = await Promise.all([
    getProductReviews(product.id),
    getAverageRating(product.id),
    isInWishlist(product.id),
  ]);

  let images: { id: string; name: string; url: string }[] = [];
  try {
    images =
      typeof product.images === "string"
        ? JSON.parse(product.images)
        : (product.images as unknown as typeof images) ?? [];
  } catch {
    images = [];
  }

  const mainImage = images[0]?.url;

  return (
    <section className="container py-8">
      <Link
        href="/products"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-[#5B4EF5] mb-6"
      >
        <ArrowLeft size={15} />
        <span>Back to products</span>
      </Link>

      <div className="grid lg:grid-cols-[1.15fr_1fr] gap-8 items-start">
        {/* Product Gallery */}
        <div className="space-y-4">
          <div className="relative aspect-[4/3] bg-white rounded-3xl overflow-hidden border border-slate-200/70 shadow-[0_4px_24px_rgba(15,23,42,0.04)]">
            {mainImage ? (
              <img
                src={mainImage}
                alt={product.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="flex items-center justify-center h-full text-slate-400 text-sm">
                No studio image available
              </div>
            )}
          </div>

          {images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto">
              {images.slice(1).map((img) => (
                <div
                  key={img.id}
                  className="relative w-24 h-20 rounded-xl overflow-hidden bg-white border border-slate-200/80 shrink-0"
                >
                  <img
                    src={img.url}
                    alt={img.name || product.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Contiguous Purchase Module */}
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200/70 shadow-[0_4px_24px_rgba(15,23,42,0.04)] lg:sticky lg:top-[92px]">
          <div className="flex items-center justify-between gap-4 text-xs text-slate-500 mb-3">
            <span className="capitalize">
              {product.category.toLowerCase()} · {product.subCategory}
            </span>
            <span className="tabular-nums">
              {product.inventory > 0
                ? `${product.inventory} in stock`
                : "Out of stock"}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 leading-tight">
            {product.title}
          </h1>

          <div className="flex items-center gap-4 mt-4">
            <span className="text-3xl font-display font-bold text-slate-900 tabular-nums">
              ${product.price.toFixed(2)}
            </span>

            {rating.count > 0 && (
              <div className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 tabular-nums">
                <Star size={16} className="fill-amber-400 text-amber-400" />
                <span>{rating.average.toFixed(1)}</span>
                <span className="text-slate-400">({rating.count} reviews)</span>
              </div>
            )}
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-2 text-sm text-slate-600">
            <Store size={15} className="text-slate-400" />
            <span>Sold by</span>
            <Link
              href={`/sellers/${product.seller.id}`}
              className="font-semibold text-[#5B4EF5] hover:underline"
            >
              {product.seller.name || "Independent Seller"}
            </Link>
          </div>

          <p className="mt-5 text-sm text-slate-600 leading-relaxed">
            {product.description}
          </p>

          <div className="mt-7 flex items-center gap-3">
            <form
              className="flex-1"
              action={async () => {
                "use server";
                await addToCart({ id: product.id, quantity: 1 });
              }}
            >
              <button
                type="submit"
                disabled={product.inventory < 1}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#5B4EF5] hover:bg-[#493CE0] text-white font-semibold text-sm shadow-[0_6px_20px_rgba(91,78,245,0.28)] transition-all disabled:opacity-50"
              >
                <ShoppingBag size={17} />
                <span>
                  {product.inventory < 1 ? "Out of stock" : "Add to Cart"}
                </span>
              </button>
            </form>

            <form
              action={async () => {
                "use server";
                try {
                  await toggleWishlist(product.id);
                } catch {
                  // Unauthenticated fallback handled gracefully
                }
              }}
            >
              <button
                type="submit"
                aria-label="Save to wishlist"
                className="w-12 h-12 rounded-full border border-slate-200 bg-[#F8F9FB] hover:border-[#5B4EF5] text-[#5B4EF5] flex items-center justify-center transition-colors"
              >
                <Heart
                  size={18}
                  className={inWishlist ? "fill-[#5B4EF5]" : ""}
                />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="mt-12 bg-white rounded-3xl p-6 md:p-8 border border-slate-200/70">
        <h2 className="text-xl font-display font-bold text-slate-900 mb-4">
          Customer Reviews
        </h2>
        {reviews.length === 0 ? (
          <p className="text-sm text-slate-500">
            No customer reviews yet for this item.
          </p>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="border border-slate-200/80 rounded-2xl p-4 bg-[#F8F9FB]"
              >
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-sm text-slate-900">
                    {review.user.name || "Verified Buyer"}
                  </span>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        size={14}
                        className="fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                </div>
                {review.comment && (
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {review.comment}
                  </p>
                )}
                <p className="text-xs text-slate-400 mt-2">
                  {new Date(review.created_at).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
