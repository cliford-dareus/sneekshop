"use client";

import { addToCart } from "@/app/_actions/cart";
import { useState, useTransition } from "react";

type Props = {
  productId: string;
  sizes: string[];
  inventory: number;
};

const ProductPurchaseOptions = ({ productId, sizes, inventory }: Props) => {
  const [selectedSize, setSelectedSize] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleAddToCart = () => {
    if (sizes.length > 0 && !selectedSize) {
      setMessage("Choose a size before adding this item to your cart.");
      return;
    }

    startTransition(async () => {
      try {
        await addToCart({
          id: productId,
          quantity: 1,
          ...(selectedSize ? { size: selectedSize } : {}),
        });
        setMessage("Added to cart.");
      } catch (error) {
        setMessage(error instanceof Error ? error.message : "Unable to add item.");
      }
    });
  };

  return (
    <div className="space-y-3">
      {sizes.length > 0 && (
        <label className="flex flex-col gap-1.5 text-sm font-medium text-slate-700">
          Size
          <select
            required
            value={selectedSize}
            onChange={(event) => setSelectedSize(event.target.value)}
            className="rounded-xl border border-slate-200 bg-[#F8F9FB] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4EF5]/30"
          >
            <option value="" disabled>
              Choose a size
            </option>
            {sizes.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </label>
      )}

      <button
        type="button"
        onClick={handleAddToCart}
        disabled={inventory < 1 || isPending}
        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#5B4EF5] hover:bg-[#493CE0] text-white font-semibold text-sm shadow-[0_6px_20px_rgba(91,78,245,0.28)] transition-all disabled:opacity-50"
      >
        {inventory < 1 ? "Out of stock" : isPending ? "Adding..." : "Add to Cart"}
      </button>
      {message && <p role="status" className="text-xs text-slate-500">{message}</p>}
    </div>
  );
};

export default ProductPurchaseOptions;