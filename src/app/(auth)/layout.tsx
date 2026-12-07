import React, { ReactNode } from "react";
import Link from "next/link";

type Props = {
  children: ReactNode;
};

const AuthLayout = ({ children }: Props) => {
  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-[#F4F5F8] text-slate-900">
      <div className="hidden md:flex relative overflow-hidden bg-gradient-to-br from-[#5B4EF5] via-[#6B5FF8] to-[#4338CA] text-white p-10 flex-col justify-between">
        <Link
          href="/"
          className="text-2xl font-display font-extrabold tracking-tight relative z-10 whitespace-nowrap"
        >
          SNEEK<span className="text-indigo-200">SHOP</span>
        </Link>

        <div className="relative z-10 my-auto flex flex-col items-start gap-6">
          <div className="w-full max-w-md aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-indigo-900/30">
            <img
              src="/images/hoodie_indigo_editorial_1796684211983.jpg"
              alt="Sneekshop Editorial Apparel"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="max-w-md">
            <h2 className="font-display text-3xl font-bold leading-tight">
              Curated sneakers &amp; technical streetwear.
            </h2>
            <p className="mt-2 text-sm text-indigo-100 leading-relaxed">
              Sign in to track orders, save favorites to your wishlist, or launch your independent storefront.
            </p>
          </div>
        </div>

        <p className="text-xs text-indigo-200 relative z-10">
          Direct from verified independent sellers
        </p>
      </div>

      <div className="flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-[440px] bg-white rounded-2xl p-8 shadow-[0_8px_30px_rgba(15,23,42,0.06)] border border-slate-200/70">
          <div className="md:hidden mb-6">
            <Link href="/" className="text-2xl font-display font-extrabold tracking-tight text-slate-900">
              SNEEK<span className="text-[#5B4EF5]">SHOP</span>
            </Link>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
