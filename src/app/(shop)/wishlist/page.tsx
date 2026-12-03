import { getWishlist } from "@/app/_actions/wishlist";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import Cards from "@/components/ui/cards";
import Link from "next/link";

export default async function WishlistPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/signin");

  const items = await getWishlist();

  return (
    <section className="container py-8">
      <h1 className="text-3xl font-koulen mb-6">Your Wishlist</h1>

      {items.length === 0 ? (
        <div className="text-center py-16 text-slate-500">
          <p>Your wishlist is empty.</p>
          <Link href="/products" className="underline mt-4 inline-block">
            Browse products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((item) => (
            <Cards key={item.id} item={item.product} />
          ))}
        </div>
      )}
    </section>
  );
}
