"use client";
import React, { ReactNode, useState } from "react";
import { ShoppingBag, X } from "lucide-react";

type Props = {
  children: ReactNode;
  itemCount?: number;
};

const CartButton = ({ children, itemCount = 0 }: Props) => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsCartOpen(true)}
        className="relative inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium text-slate-700 hover:text-[#5B4EF5] hover:bg-[#F1F2F6] transition-colors whitespace-nowrap shrink-0"
        aria-label="Open shopping cart"
      >
        <div className="relative">
          <ShoppingBag size={18} />
          {itemCount > 0 && (
            <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] px-1 rounded-full bg-[#5B4EF5] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
              {itemCount}
            </span>
          )}
        </div>
        <span className="hidden sm:inline">Cart</span>
      </button>

      {isCartOpen && (
        <>
          <div
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-slate-900/35 backdrop-blur-[2px] z-40"
          />
          <div className="fixed top-0 right-0 h-screen w-full sm:w-[430px] bg-white z-50 p-6 shadow-2xl border-l border-slate-200 flex flex-col">
            <div className="border-b border-slate-200 pb-4 flex items-center justify-between text-slate-900">
              <div className="flex items-center gap-2">
                <h2 className="font-display font-bold text-xl">Shopping Cart</h2>
                {itemCount > 0 && (
                  <span className="text-xs font-medium text-slate-500 tabular-nums">
                    ({itemCount})
                  </span>
                )}
              </div>
              <button
                type="button"
                className="p-1.5 rounded-full text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close cart"
              >
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto pt-2">{children}</div>
          </div>
        </>
      )}
    </>
  );
};

export default CartButton;
