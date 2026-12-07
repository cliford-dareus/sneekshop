import { Store, ShoppingBag } from "lucide-react";
import { cookies } from "next/headers";
import Link from "next/link";
import { getCart } from "@/app/_actions/cart";
import CartSummary from "@/components/checkout/cart-summary";
import CartLineItems from "@/components/checkout/cardLineItems";

const Cart = async () => {
  const cookieStore = await cookies();
  const cartId = cookieStore.get("cartId")?.value;
  const [cartItems, cartItemsDetails, uniqueSellerId] = await getCart(cartId);

  return (
    <div className="container py-8 min-h-[70vh]">
      <h1 className="text-3xl font-display font-bold text-slate-900">
        Shopping Cart
      </h1>
      <p className="text-sm text-slate-500 mt-1">
        Review items grouped by independent storefront before checkout.
      </p>

      <div className="grid lg:grid-cols-[1fr_360px] gap-6 mt-6 items-start">
        {cartItemsDetails.length ? (
          <div className="space-y-5">
            {uniqueSellerId.map((sellerId) => (
              <div
                key={sellerId}
                className="bg-white rounded-2xl p-5 border border-slate-200/70 shadow-[0_2px_12px_rgba(15,23,42,0.03)]"
              >
                <CartLineItems
                  cartItems={cartItems}
                  products={
                    cartItemsDetails?.filter(
                      (item) => item.sellerId === sellerId
                    ) ?? []
                  }
                />

                <div className="flex mt-4 gap-4 items-center justify-between px-4 py-2.5 bg-[#F8F9FB] border border-slate-200/70 rounded-xl">
                  <div className="flex items-center gap-2 text-sm text-slate-700">
                    <Store size={16} className="text-[#5B4EF5]" />
                    <span className="font-medium">
                      {cartItemsDetails?.find(
                        (item) => item.sellerId === sellerId
                      )?.seller.name || "Independent Store"}
                    </span>
                  </div>
                  <Link
                    href={`/checkout/${sellerId}`}
                    className="px-4 py-2 rounded-full bg-[#5B4EF5] hover:bg-[#493CE0] text-white text-xs font-semibold transition-colors"
                  >
                    Checkout Store
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-12 border border-slate-200/70 text-center flex flex-col items-center gap-3 lg:col-span-2">
            <div className="w-14 h-14 rounded-full bg-[#EEF0FF] text-[#5B4EF5] flex items-center justify-center">
              <ShoppingBag size={24} />
            </div>
            <h2 className="font-display font-semibold text-lg text-slate-900">
              Your cart is empty
            </h2>
            <p className="text-sm text-slate-500 max-w-sm">
              Explore our studio catalog to add sneakers, outerwear, and accessories.
            </p>
            <Link
              href="/products"
              className="mt-2 px-5 py-2.5 rounded-full bg-[#5B4EF5] text-white text-sm font-semibold hover:bg-[#493CE0] transition-colors"
            >
              Browse products
            </Link>
          </div>
        )}

        {cartItems.length > 0 && (
          <aside className="p-5 bg-white border border-slate-200/70 rounded-2xl shadow-[0_2px_12px_rgba(15,23,42,0.03)] sticky top-[92px]">
            <h2 className="font-display font-bold text-lg text-slate-900">
              Price Summary
            </h2>
            <CartSummary
              cartItems={cartItems}
              cartItemsDetails={cartItemsDetails}
            />
            <Link
              href={`/checkout/${uniqueSellerId[0] ?? ""}`}
              className="mt-4 w-full py-3 rounded-full bg-[#5B4EF5] hover:bg-[#493CE0] text-white text-sm font-semibold flex justify-center items-center transition-colors shadow-sm"
            >
              Proceed to Checkout
            </Link>
          </aside>
        )}
      </div>
    </div>
  );
};

export default Cart;
