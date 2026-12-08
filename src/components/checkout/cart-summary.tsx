import { CartItemsDetails } from "@/app/_actions/cart";
import { CartItems } from "@/libs/type";
import React, { useMemo } from "react";

type Props = {
  cartItems: CartItems[];
  cartItemsDetails: CartItemsDetails;
};

const CartSummary = ({ cartItems, cartItemsDetails }: Props) => {
  const totalItemsInCart = cartItems.reduce(
    (acc: number, item: CartItems) => acc + item.quantity,
    0
  );

  const itemsInCartWithQuantity = useMemo(() => {
    const newCartItems = [];
    for (let i = 0; i < cartItemsDetails.length; i++) {
      for (let j = 0; j < cartItems.length; j++) {
        if (cartItems[j].id === cartItemsDetails[i].id) {
          newCartItems.push({
            id: cartItems[j].id,
            title: cartItemsDetails[i].title,
            price: cartItemsDetails[i].price * cartItems[j].quantity,
            quantity: cartItems[j].quantity,
            size: cartItems[j].size,
          });
        }
      }
    }
    return newCartItems;
  }, [cartItems, cartItemsDetails]);

  const subtotal = itemsInCartWithQuantity.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <div className="mt-3 border border-slate-200/80 bg-[#F8F9FB] p-4 rounded-2xl space-y-3">
      <p className="text-xs font-medium text-slate-500 tabular-nums">
        {totalItemsInCart} {totalItemsInCart === 1 ? "item" : "items"}
      </p>

      <div className="space-y-2">
        {itemsInCartWithQuantity.map((item) => (
          <div
            key={`${item.id}-${item.size ?? "one-size"}`}
            className="flex items-center gap-3 w-full text-sm text-slate-700"
          >
            <span className="text-xs font-semibold text-slate-400 tabular-nums">
              {item.quantity}x
            </span>
            <p className="truncate flex-1">
              {item.title}{item.size ? ` · ${item.size}` : ""}
            </p>
            <p className="font-semibold text-slate-900 tabular-nums">
              ${item.price.toFixed(2)}
            </p>
          </div>
        ))}
      </div>

      <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-sm font-bold text-slate-900">
        <span>Subtotal</span>
        <span className="tabular-nums">${subtotal.toFixed(2)}</span>
      </div>
    </div>
  );
};

export default CartSummary;
