import React from "react";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600">
      <Link
        href="/products"
        className="hover:text-[#5B4EF5] transition-colors whitespace-nowrap shrink-0"
      >
        Shop
      </Link>
      <Link
        href="/collections"
        className="hover:text-[#5B4EF5] transition-colors whitespace-nowrap shrink-0"
      >
        Collections
      </Link>
      <Link
        href="/categories/shoes"
        className="hover:text-[#5B4EF5] transition-colors whitespace-nowrap shrink-0"
      >
        Shoes
      </Link>
      <Link
        href="/categories/clothing"
        className="hover:text-[#5B4EF5] transition-colors whitespace-nowrap shrink-0"
      >
        Clothing
      </Link>
    </nav>
  );
};

export default Navbar;
