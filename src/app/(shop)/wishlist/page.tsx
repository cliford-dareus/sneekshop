import { getWishlist } from "@/app/_actions/wishlist";
import { getServerSession } from "next-auth";
import { authOptions } from "@/config/auth";
import { redirect } from "next/navigation";
import Cards from "@/components/ui/cards";
import Link from "next/link";

export default async function WishlistPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/signin");

  const items = await getWishlist();

  return (
    <section className="container py-8">
      <h1 className="text-3xl font-display font-bold text-slate-900 mb-2">
        Saved Wishlist
      </h1>
      <p className="text-sm text-slate-500 mb-6">
        Items you saved for later.
      </p>

      {items.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 border border-slate-200/70 text-center text-slate-500">
          <p className="text-sm">Your wishlist is empty.</p>
          <Link
            href="/products"
            className="inline-flex mt-4 px-5 py-2.5 rounded-full bg-[#5B4EF5] text-white text-sm font-medium hover:bg-[#493CE0] transition-colors"
          >
            Browse products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item) => (
            <Cards key={item.id} item={item.product} />
          ))}
        </div>
      )}
    </section>
  );
}
