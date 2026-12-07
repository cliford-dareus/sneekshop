import React from "react";
import Link from "next/link";
import { cookies } from "next/headers";
import { Heart, Package, Search } from "lucide-react";
import Navbar from "./navbar";
import MobileNavbar from "./mobileNavbar";
import CartButton from "../checkout/cart-button";
import Authactions from "../ui/authactions";
import CartPreview from "../checkout/cart-preview";
import { getCart } from "@/app/_actions/cart";

const Siteheader = async () => {
  const cookieStore = await cookies();
  const cartId = cookieStore.get("cartId")?.value;
  const [cartItems] = await getCart(cartId);
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="container flex items-center justify-between gap-4 md:gap-8 h-[68px]">
        {/* Zone 1: Brand + Inline Search */}
        <div className="flex items-center gap-4 md:gap-6 flex-1 min-w-0">
          <MobileNavbar />
          <Link
            href="/"
            className="text-2xl font-display font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            SNEEK<span className="text-[#5B4EF5]">SHOP</span>
          </Link>

          <form
            action="/search"
            className="hidden sm:flex items-center relative w-full max-w-[300px]"
          >
            <Search
              size={16}
              className="absolute left-3.5 text-slate-400 pointer-events-none"
            />
            <input
              type="search"
              name="q"
              placeholder="Search"
              className="w-full pl-10 pr-4 py-2 rounded-full bg-[#F1F2F6] text-sm text-slate-900 placeholder:text-slate-400 border border-transparent focus:border-[#5B4EF5]/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#5B4EF5]/20 transition-all"
            />
          </form>

          <Navbar />
        </div>

        {/* Zone 3: Orders, Wishlist, Cart & Account */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <Link
            href="/account/orders"
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium text-slate-600 hover:text-[#5B4EF5] hover:bg-[#F1F2F6] transition-colors whitespace-nowrap shrink-0"
          >
            <Package size={17} />
            <span>Orders</span>
          </Link>

          <Link
            href="/wishlist"
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium text-slate-600 hover:text-[#5B4EF5] hover:bg-[#F1F2F6] transition-colors whitespace-nowrap shrink-0"
          >
            <Heart size={17} />
            <span>Saved</span>
          </Link>

          <CartButton itemCount={itemCount}>
            <CartPreview />
          </CartButton>

          <Authactions />
        </div>
      </div>
    </header>
  );
};

export default Siteheader;
