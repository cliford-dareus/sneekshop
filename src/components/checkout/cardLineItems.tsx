"use client";
import type { Product } from "@prisma/client";
import { Minus, Plus, X } from "lucide-react";
import { updateCartItem } from "@/app/_actions/cart";
import { useRouter } from "next/navigation";

type Props = {
  cartItems: { id: string; quantity: number; size?: string }[];
  products: Partial<Product>[];
};

const CartLineItems = ({ cartItems, products }: Props) => {
  const router = useRouter();

  return (
    <div className="space-y-2.5">
      {cartItems.map((currentProductInCart) => {
        const product = products.find(
          (item) => item.id === currentProductInCart.id
        );
        if (!product) return null;

        let url = "";
        try {
          const parsed =
            typeof product.images === "string"
              ? JSON.parse(product.images)
              : product.images;
          url = Array.isArray(parsed) && parsed.length ? parsed[0].url : "";
        } catch {
          url = "";
        }

        const qty = currentProductInCart.quantity;

        return (
          <div
            className="bg-white rounded-xl relative border border-slate-200/80 p-3 shadow-[0_1px_4px_rgba(15,23,42,0.03)]"
            key={`${product.id}-${currentProductInCart.size ?? "one-size"}`}
          >
            <button
              type="button"
              aria-label="Remove item"
              className="absolute right-2.5 top-2.5 p-1 rounded-full text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors"
              onClick={async () => {
                if (!currentProductInCart) return;
                await updateCartItem({
                  id: currentProductInCart.id,
                  quantity: 0,
                  size: currentProductInCart.size,
                });
                router.refresh();
              }}
            >
              <X size={15} />
            </button>

            <div className="flex gap-3.5 pr-6">
              <div className="w-[82px] h-[72px] bg-[#F2F3F7] rounded-lg relative overflow-hidden shrink-0">
                {url ? (
                  <img
                    src={url}
                    alt={product.title || "Product"}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : null}
              </div>

              <div className="w-full flex flex-col justify-between min-w-0">
                <div>
                  <p className="text-sm font-semibold text-slate-900 truncate">
                    {product.title}
                  </p>
                  <p className="text-xs text-slate-400 capitalize mt-0.5">
                    {product.category?.toLowerCase()}
                    {currentProductInCart.size && ` · Size ${currentProductInCart.size}`}
                  </p>
                </div>

                <div className="flex justify-between items-center w-full mt-2">
                  <span className="text-sm font-bold text-slate-900 tabular-nums">
                    ${product.price?.toFixed(2)}
                  </span>

                  <div className="inline-flex items-center gap-2 bg-[#F4F5F8] rounded-full px-2 py-0.5 border border-slate-200/70">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      className="p-1 text-slate-600 hover:text-[#5B4EF5]"
                      onClick={async () => {
                        if (!currentProductInCart) return;
                        await updateCartItem({
                          id: currentProductInCart.id,
                          quantity: qty - 1,
                          size: currentProductInCart.size,
                        });
                        router.refresh();
                      }}
                    >
                      <Minus size={13} />
                    </button>
                    <span className="text-xs font-semibold text-slate-900 tabular-nums min-w-[14px] text-center">
                      {qty}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      className="p-1 text-slate-600 hover:text-[#5B4EF5]"
                      onClick={async () => {
                        if (!currentProductInCart) return;
                        await updateCartItem({
                          id: currentProductInCart.id,
                          quantity: qty + 1,
                          size: currentProductInCart.size,
                        });
                        router.refresh();
                      }}
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CartLineItems;
