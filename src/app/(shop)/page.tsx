import Link from "next/link";
import prisma from "@/libs/prismaDB";
import ProductBanner from "@/components/banners/product-banner";
import MarketplaceBrowser, {
  type MarketplaceProduct,
} from "@/components/marketplaceBrowser";
import { ArrowRight } from "lucide-react";

const LandingPage = async () => {
  const products = await prisma.product.findMany({
    orderBy: { created_at: "desc" },
    take: 24,
  });

  return (
    <div className="container py-6 md:py-8 space-y-12">
      {/* Elevated Kinetic Hero */}
      <section className="relative overflow-hidden bg-white rounded-3xl border border-slate-200/70 shadow-[0_8px_40px_rgba(15,23,42,0.04)] px-6 py-12 md:px-12 md:py-16 text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[560px] h-[260px] rounded-full bg-[#5B4EF5]/10 blur-3xl"
        />

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
          <p className="text-xs sm:text-sm font-medium text-slate-500 mb-5">
            Curated Sneakers · Technical Apparel · Independent Sellers
          </p>

          <h1 className="font-display font-extrabold tracking-tight text-slate-900 text-4xl sm:text-5xl lg:text-[4.25rem] leading-[1.1] text-balance">
            <span className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
              <span>Upgrade your style</span>
              <span className="inline-block w-[110px] sm:w-[155px] h-[42px] sm:h-[56px] rounded-full overflow-hidden bg-[#F2F3F7] border-2 border-white shadow-[0_6px_20px_rgba(91,78,245,0.16)] align-middle">
                <img
                  src="/images/sneaker_white_iceblue_1796684212140.jpg"
                  alt="White and ice-blue running sneaker"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </span>
            </span>

            <span className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2 mt-2">
              <span>with authentic</span>
              <span className="inline-block w-[110px] sm:w-[155px] h-[42px] sm:h-[56px] rounded-full overflow-hidden bg-[#F2F3F7] border-2 border-white shadow-[0_6px_20px_rgba(91,78,245,0.16)] align-middle">
                <img
                  src="/images/sneaker_retro_cobalt_1796684214742.jpg"
                  alt="Retro cobalt high-top sneaker"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </span>
              <span>&amp; rare</span>
            </span>

            <span className="block mt-2 text-[#5B4EF5]">
              sneakers &amp; gear
            </span>
          </h1>

          <p className="mt-5 text-sm sm:text-base text-slate-500 max-w-xl leading-relaxed">
            Shop verified footwear, technical outerwear, and everyday carry direct from independent storefronts.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
            <Link
              href="#catalog"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#5B4EF5] hover:bg-[#493CE0] text-white text-sm font-semibold shadow-[0_6px_20px_rgba(91,78,245,0.28)] transition-all"
            >
              <span>Shop Catalog</span>
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/dashboard/billing"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-white border border-slate-200 hover:border-[#5B4EF5]/40 text-slate-800 text-sm font-semibold transition-all"
            >
              Sell on Sneekshop
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Marketplace Catalog */}
      <section>
        <MarketplaceBrowser
          items={products as unknown as MarketplaceProduct[]}
          showCategoryTabs={true}
        />
      </section>

      {/* Editorial Collections Banner */}
      <section>
        <ProductBanner />
      </section>
    </div>
  );
};

export default LandingPage;
