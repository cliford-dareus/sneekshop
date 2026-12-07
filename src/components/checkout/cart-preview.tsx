import React from "react";
import { cookies } from "next/headers";
import { getCart } from "@/app/_actions/cart";
import Link from "next/link";
import CartLineItems from "./cardLineItems";
import { ShoppingBag, Store } from "lucide-react";
import SideCartCta from "./side-cart-cta";

const CartPreview = async () => {
  const cookieStore = await cookies();
  const cartId = cookieStore.get("cartId")?.value;
  const [cartItems, cartItemsDetails, uniqueSellerId] = await getCart(cartId);

  return (
    <div className="w-full text-slate-900">
      {cartItemsDetails.length ? (
        <div className="mt-4 space-y-4">
          {uniqueSellerId.map((seller) => (
            <div
              key={seller}
              className="border border-slate-200/80 rounded-2xl p-3.5 bg-[#F8F9FB]"
            >
              <div className="space-y-2.5">
                <CartLineItems
                  cartItems={cartItems}
                  products={
                    cartItemsDetails.filter(
                      (item) => item.sellerId === seller
                    ) ?? []
                  }
                />
              </div>

              <div className="flex mt-3 gap-3 items-center justify-between px-3 py-2 bg-white border border-slate-200/70 rounded-xl">
                <div className="flex items-center gap-1.5 text-xs text-slate-600 min-w-0">
                  <Store size={14} className="text-[#5B4EF5] shrink-0" />
                  <span className="truncate font-medium text-slate-800">
                    {cartItemsDetails?.find((item) => item.sellerId === seller)
                      ?.seller.name || "Store"}
                  </span>
                </div>
                <Link
                  href={`/checkout/${seller}`}
                  className="px-3.5 py-1.5 rounded-full bg-[#5B4EF5] hover:bg-[#493CE0] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  Checkout
                </Link>
              </div>
            </div>
          ))}
          <SideCartCta />
        </div>
      ) : (
        <div className="py-16 flex flex-col items-center justify-center text-center gap-3">
          <div className="w-12 h-12 rounded-full bg-[#EEF0FF] text-[#5B4EF5] flex items-center justify-center">
            <ShoppingBag size={20} />
          </div>
          <p className="font-display font-semibold text-base text-slate-900">
            Your cart is empty
          </p>
          <p className="text-xs text-slate-500 max-w-[220px]">
            Browse the marketplace and tap any price button to add items.
          </p>
          <Link
            href="/products"
            className="mt-2 px-4 py-2 rounded-full bg-[#5B4EF5] text-white text-xs font-semibold hover:bg-[#493CE0] transition-colors"
          >
            Browse products
          </Link>
        </div>
      )}
    </div>
  );
};

export default CartPreview;
