"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, Search, X } from "lucide-react";

const MobileNavbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="p-2 rounded-full text-slate-700 hover:bg-[#F1F2F6] transition-colors"
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      {open && (
        <>
          <div
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-slate-900/35 backdrop-blur-[2px] z-40"
          />
          <div className="fixed top-0 left-0 h-screen w-[82vw] max-w-[340px] bg-white z-50 p-6 shadow-2xl border-r border-slate-200 flex flex-col gap-6">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className="font-display font-extrabold text-xl tracking-tight text-slate-900"
              >
                SNEEK<span className="text-[#5B4EF5]">SHOP</span>
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-full text-slate-500 hover:bg-slate-100"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            <form
              action="/search"
              onSubmit={() => setOpen(false)}
              className="relative"
            >
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="search"
                name="q"
                placeholder="Search products..."
                className="w-full pl-9 pr-4 py-2.5 rounded-full bg-[#F1F2F6] text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#5B4EF5]/30"
              />
            </form>

            <nav className="flex flex-col gap-2 text-base font-medium text-slate-700">
              <Link
                href="/products"
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-xl hover:bg-[#EEF0FF] hover:text-[#5B4EF5]"
              >
                All Products
              </Link>
              <Link
                href="/collections"
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-xl hover:bg-[#EEF0FF] hover:text-[#5B4EF5]"
              >
                Collections
              </Link>
              <Link
                href="/categories/shoes"
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-xl hover:bg-[#EEF0FF] hover:text-[#5B4EF5]"
              >
                Shoes
              </Link>
              <Link
                href="/categories/clothing"
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-xl hover:bg-[#EEF0FF] hover:text-[#5B4EF5]"
              >
                Clothing
              </Link>
              <Link
                href="/categories/accessories"
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-xl hover:bg-[#EEF0FF] hover:text-[#5B4EF5]"
              >
                Accessories
              </Link>
              <Link
                href="/account/orders"
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-xl hover:bg-[#EEF0FF] hover:text-[#5B4EF5]"
              >
                Orders
              </Link>
              <Link
                href="/wishlist"
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-xl hover:bg-[#EEF0FF] hover:text-[#5B4EF5]"
              >
                Wishlist
              </Link>
              <Link
                href="/dashboard/store"
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-xl hover:bg-[#EEF0FF] hover:text-[#5B4EF5]"
              >
                Seller Dashboard
              </Link>
            </nav>
          </div>
        </>
      )}
    </div>
  );
};

export default MobileNavbar;