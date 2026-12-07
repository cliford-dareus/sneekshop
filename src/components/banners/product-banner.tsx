import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const ProductBanner = () => {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#5B4EF5] via-[#6659F7] to-[#4338CA] text-white p-8 md:p-12 shadow-[0_14px_40px_rgba(91,78,245,0.22)]">
      <div className="grid md:grid-cols-[1.2fr_1fr] gap-8 items-center">
        <div className="space-y-4">
          <p className="text-xs font-semibold tracking-wide text-indigo-200">
            Featured Drop · Curated Essentials
          </p>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl leading-tight text-balance">
            Built for daily motion, engineered with clean studio utility.
          </h2>
          <p className="text-sm md:text-base text-indigo-100 max-w-lg leading-relaxed">
            Explore limited-run outerwear, lightweight runners, and everyday carry kits curated from verified independent storefronts.
          </p>
          <div className="pt-2">
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#5B4EF5] font-semibold text-sm hover:bg-indigo-50 transition-colors shadow-sm"
            >
              <span>Explore Collections</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-white/10 border border-white/20 shadow-lg">
            <img
              src="/images/jacket_tech_slate_1796684213466.jpg"
              alt="Technical Storm Shell Jacket"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-white/10 border border-white/20 shadow-lg">
            <img
              src="/images/watch_sport_silver_1796684211898.jpg"
              alt="Smart Watch WH22-6 Fitness Edition"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductBanner;
