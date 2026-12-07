import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import prisma from "@/libs/prismaDB";
import Button from "@/components/ui/button";
import { addToCart } from "@/app/_actions/cart";
import { getProductReviews, getAverageRating } from "@/app/_actions/review";
import { isInWishlist, toggleWishlist } from "@/app/_actions/wishlist";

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
    images = JSON.parse(product.images as string) ?? [];
  } catch {
    images = [];
  }

  const mainImage = images[0]?.url;

  return (
    <section className="container py-8">
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <div className="relative aspect-square bg-slate-800 rounded-lg overflow-hidden">
            {mainImage ? (
              <Image
                src={mainImage}
                alt={product.title}
                fill
                className="object-cover"
                priority
              />
            ) : (
              <div className="flex items-center justify-center h-full text-slate-400">
                No image
              </div>
            )}
          </div>
          {images.length > 1 && (
            <div className="flex gap-2 mt-4 overflow-x-auto">
              {images.slice(1).map((img) => (
                <div
                  key={img.id}
                  className="relative w-20 h-20 rounded-md overflow-hidden border"
                >
                  <Image
                    src={img.url}
                    alt={img.name || product.title}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <div className="flex justify-between items-start">
            <h1 className="text-3xl font-koulen mb-2">{product.title}</h1>
            <form
              action={async () => {
                "use server";
                await toggleWishlist(product.id);
              }}
            >
              <Button className="border">
                {inWishlist ? "♥ Saved" : "♡ Wishlist"}
              </Button>
            </form>
          </div>

          <p className="text-2xl font-semibold mb-2">${product.price}</p>

          {rating.count > 0 && (
            <p className="text-sm text-yellow-400 mb-4">
              {rating.average.toFixed(1)} ★ ({rating.count} reviews)
            </p>
          )}

          <div className="flex items-center gap-2 mb-4 text-sm text-slate-400">
            <span>Sold by</span>
            <Link
              href={`/sellers/${product.seller.id}`}
              className="underline"
            >
              {product.seller.name || "Unknown Seller"}
            </Link>
          </div>

          <div className="mb-6">
            <p className="text-sm text-slate-300 mb-1">
              Category: {product.category} / {product.subCategory}
            </p>
            <p className="text-sm text-slate-300">
              In stock: {product.inventory}
            </p>
          </div>

          {product.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs bg-slate-700 px-2 py-1 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <p className="mb-8 leading-relaxed">{product.description}</p>

          <form
            action={async () => {
              "use server";
              await addToCart({ id: product.id, quantity: 1 });
            }}
          >
            <Button
              className="bg-red-600 text-white w-full py-3 text-lg"
              disabled={product.inventory < 1}
            >
              {product.inventory < 1 ? "Out of stock" : "Add to Cart"}
            </Button>
          </form>

          <Link
            href="/products"
            className="inline-block mt-4 text-sm underline text-slate-400"
          >
            ← Back to products
          </Link>
        </div>
      </div>

      {/* Reviews */}
      <div className="mt-12">
        <h2 className="text-2xl font-koulen mb-4">Reviews</h2>
        {reviews.length === 0 ? (
          <p className="text-slate-500">No reviews yet.</p>
        ) : (
          <div className="space-y-4">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="border border-slate-700 rounded-lg p-4"
              >
                <div className="flex justify-between">
                  <span className="font-medium">
                    {review.user.name || "Anonymous"}
                  </span>
                  <span className="text-yellow-400">
                    {"★".repeat(review.rating)}
                  </span>
                </div>
                {review.comment && (
                  <p className="mt-2 text-slate-300">{review.comment}</p>
                )}
                <p className="text-xs text-slate-500 mt-2">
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
