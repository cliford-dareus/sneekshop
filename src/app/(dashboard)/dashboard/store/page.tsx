import { NextAuthSession, authOptions } from "@/config/auth";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { getUserSubscriptionPlan } from "@/app/_actions/stripe";
import { getSellerStoreProducts } from "@/app/_actions/product";
import ProductItems from "@/components/productItems";
import { Product } from "@prisma/client";

type Props = {
  searchParams: Promise<{
    [key: string]: string | string[] | undefined;
  }>;
};

const page = async ({ searchParams }: Props) => {
  const { page, per_page, categories, subcategories, price_range } =
    await searchParams;

  const session: NextAuthSession | null = await getServerSession(authOptions);
  const subscriptionPlan = await getUserSubscriptionPlan(session).catch(() => ({
    store_active: false,
    stripeCurrentPeriodEnd: null,
  }));
  const limit = typeof per_page === "string" ? parseInt(per_page) : 8;
  const offset = typeof page === "string" ? (parseInt(page) - 1) * limit : 0;
  const pricerange = typeof price_range === "string" ? price_range : null;

  const [len, storeProducts] = await getSellerStoreProducts({
    sellerId: session?.user.id as string,
    categories,
    subcategories,
    pricerange,
    limit,
    offset,
  });

  const pageCount = Math.ceil(((len as number) || 0) / limit);

  const readyToSell =
    !subscriptionPlan.store_active &&
    subscriptionPlan.stripeCurrentPeriodEnd &&
    subscriptionPlan.stripeCurrentPeriodEnd > new Date();

  return (
    <div className="text-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold">Storefront</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Manage your active product listings and inventory.
          </p>
        </div>
        {!readyToSell && (
          <Link
            href="/dashboard/store/new"
            className="px-5 py-2.5 rounded-full bg-[#5B4EF5] hover:bg-[#493CE0] text-white text-sm font-semibold transition-colors shadow-sm"
          >
            Add New Product
          </Link>
        )}
      </div>

      {!readyToSell ? (
        <ProductItems
          pageCount={pageCount}
          items={(storeProducts as Product[]) ?? []}
        />
      ) : (
        <div className="bg-white rounded-2xl p-10 border border-slate-200/80 flex items-center justify-center flex-col gap-3 text-center">
          <h2 className="font-display font-semibold text-lg text-slate-900">
            Activate your storefront by subscribing to a plan
          </h2>
          <Link
            href="/dashboard/billing/plans"
            className="px-5 py-2.5 rounded-full bg-[#5B4EF5] hover:bg-[#493CE0] text-white text-sm font-semibold transition-colors"
          >
            View Plans
          </Link>
        </div>
      )}
    </div>
  );
};

export default page;
