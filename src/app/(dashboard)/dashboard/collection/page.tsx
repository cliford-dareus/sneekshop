import { NextAuthSession, authOptions } from "@/config/auth";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { getUserSubscriptionPlan } from "@/app/_actions/stripe";
import CollectionItems from "@/components/collectionItems";
import { getSellerStoreCollections } from "@/app/_actions/collection";
import { CollectionWithProduct } from "@/libs/type";

type Props = {
  searchParams: Promise<{
    [key: string]: string | string[] | undefined;
  }>;
};

const page = async ({ searchParams }: Props) => {
  const { page, per_page } = await searchParams;

  const session: NextAuthSession | null = await getServerSession(authOptions);
  const subscriptionPlan = await getUserSubscriptionPlan(session).catch(() => ({
    store_active: false,
    stripeCurrentPeriodEnd: null,
  }));
  const limit = typeof per_page === "string" ? parseInt(per_page) : 8;
  const offset = typeof page === "string" ? (parseInt(page) - 1) * limit : 0;

  const [len, collections] = await getSellerStoreCollections({
    sellerId: session?.user.id as string,
    limit,
    offset,
  });

  const pageCount = Math.ceil((len as number) / limit);

  const readyToSell =
    !subscriptionPlan.store_active &&
    subscriptionPlan.stripeCurrentPeriodEnd &&
    subscriptionPlan.stripeCurrentPeriodEnd > new Date();

  return (
    <div className="text-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold">Collections</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Group related drops into curated storefront collections.
          </p>
        </div>
        {!readyToSell && (
          <Link
            href="/dashboard/store/new"
            className="px-5 py-2.5 rounded-full bg-[#5B4EF5] hover:bg-[#493CE0] text-white text-sm font-semibold transition-colors shadow-sm"
          >
            Add New Collection
          </Link>
        )}
      </div>

      {!readyToSell ? (
        len ? (
          <CollectionItems
            collections={collections as unknown as CollectionWithProduct[]}
            pageCount={pageCount}
          />
        ) : (
          <div className="bg-white rounded-2xl p-10 border border-slate-200/80 text-center text-slate-500 text-sm">
            No collections created yet.
          </div>
        )
      ) : (
        <div className="bg-white rounded-2xl p-10 border border-slate-200/80 flex items-center justify-center flex-col gap-3 text-center">
          <h2 className="font-display font-semibold text-lg">
            Activate your storefront by subscribing to one of our plans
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
