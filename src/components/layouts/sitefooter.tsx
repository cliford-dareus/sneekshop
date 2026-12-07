import React from "react";
import Link from "next/link";

const Sitefooter = () => {
  return (
    <footer className="bg-white border-t border-slate-200/80 text-slate-600 mt-16">
      <div className="container py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="col-span-2 md:col-span-1">
          <Link
            href="/"
            className="text-xl font-display font-extrabold tracking-tight text-slate-900"
          >
            SNEEK<span className="text-[#5B4EF5]">SHOP</span>
          </Link>
          <p className="mt-3 text-sm text-slate-500 leading-relaxed max-w-xs">
            Curated marketplace for authentic sneakers, technical outerwear, and everyday accessories direct from independent sellers.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-900 mb-3">Shop</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/products" className="hover:text-[#5B4EF5] transition-colors">
                All Products
              </Link>
            </li>
            <li>
              <Link href="/categories/shoes" className="hover:text-[#5B4EF5] transition-colors">
                Shoes
              </Link>
            </li>
            <li>
              <Link href="/categories/clothing" className="hover:text-[#5B4EF5] transition-colors">
                Clothing
              </Link>
            </li>
            <li>
              <Link href="/categories/accessories" className="hover:text-[#5B4EF5] transition-colors">
                Accessories
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-900 mb-3">Account</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/account/orders" className="hover:text-[#5B4EF5] transition-colors">
                Orders
              </Link>
            </li>
            <li>
              <Link href="/wishlist" className="hover:text-[#5B4EF5] transition-colors">
                Saved Wishlist
              </Link>
            </li>
            <li>
              <Link href="/cart" className="hover:text-[#5B4EF5] transition-colors">
                Shopping Cart
              </Link>
            </li>
            <li>
              <Link href="/signin" className="hover:text-[#5B4EF5] transition-colors">
                Sign In
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-900 mb-3">Sellers</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/dashboard/store" className="hover:text-[#5B4EF5] transition-colors">
                Seller Storefront
              </Link>
            </li>
            <li>
              <Link href="/dashboard/billing/plans" className="hover:text-[#5B4EF5] transition-colors">
                Selling Plans
              </Link>
            </li>
            <li>
              <Link href="/collections" className="hover:text-[#5B4EF5] transition-colors">
                Collections
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-200/70">
        <div className="container py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Sneekshop Marketplace. All rights reserved.</p>
          <p>Independent Sellers · Verified Drops</p>
        </div>
      </div>
    </footer>
  );
};

export default Sitefooter;