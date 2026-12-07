import {
  getSubscriptionInvoices,
  getUserSubscriptionPlan,
} from "@/app/_actions/stripe";
import { NextAuthSession, authOptions } from "@/config/auth";
import ActiveStoreBtn from "@/components/billing/active_store-btn";
import { getServerSession } from "next-auth";
import Link from "next/link";

const BillingPage = async () => {
  const session: NextAuthSession | null = await getServerSession(authOptions);
  const subscriptionPlan = await getUserSubscriptionPlan(session).catch(() => ({
    isSubscribed: false,
    name: null,
    price: 0,
    store_active: false,
    stripeCurrentPeriodEnd: null,
  }));
  const invoices = await getSubscriptionInvoices(session?.user.id as string).catch(
    () => []
  );

  return (
    <div className="text-slate-900">
      {subscriptionPlan.isSubscribed ? (
        <>
          <div className="mb-8">
            <h1 className="font-display font-bold text-2xl">
              Your Subscription Plan
            </h1>
            <p className="text-sm text-slate-500 mt-0.5">
              Manage your active seller membership and Stripe payout connection.
            </p>

            <div className="grid md:grid-cols-[1fr_280px] mt-5 gap-4">
              <div className="p-6 bg-gradient-to-br from-[#5B4EF5] to-[#4338CA] text-white rounded-2xl flex flex-col justify-between shadow-md">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-white/15 text-xs font-semibold">
                    {subscriptionPlan.name} Plan
                  </span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-display font-bold tabular-nums">
                      ${subscriptionPlan.price}
                    </span>
                    <span className="text-xs text-indigo-100">/monthly</span>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-6">
                  <span className="text-xs text-indigo-100">
                    Active subscription
                  </span>
                  <Link
                    href="/dashboard/billing/plans"
                    className="px-4 py-2 rounded-full bg-white text-[#5B4EF5] text-xs font-semibold hover:bg-indigo-50 transition-colors"
                  >
                    Upgrade Plan
                  </Link>
                </div>
              </div>

              <div className="bg-white border border-slate-200/80 rounded-2xl p-6 flex items-center justify-center">
                {!subscriptionPlan.store_active ? (
                  <ActiveStoreBtn sellerId={session?.user.id as string} />
                ) : (
                  <span className="text-sm font-semibold text-emerald-600">
                    Store Active
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="mt-6">
            <h2 className="text-lg font-display font-bold">
              Invoices ({invoices?.length ?? 0})
            </h2>

            <div className="mt-3 space-y-2">
              {invoices?.map((invoice) => (
                <div
                  key={invoice.id}
                  className="flex items-center justify-between bg-white border border-slate-200/80 rounded-xl p-3 text-sm"
                >
                  <Link
                    href={invoice.invoice_pdf ?? ""}
                    className="text-[#5B4EF5] font-medium hover:underline"
                  >
                    Invoice_{new Date(Number(invoice.effective_at) * 1000).getFullYear()}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className="bg-white border border-slate-200/80 rounded-2xl p-12 text-center flex flex-col items-center gap-4">
          <h1 className="font-display font-bold text-xl text-slate-900">
            Launch your storefront on SNEEKSHOP
          </h1>
          <p className="text-sm text-slate-500 max-w-md">
            Choose a seller subscription plan to list products and receive payouts directly.
          </p>
          <Link
            href="/dashboard/billing/plans"
            className="px-6 py-2.5 rounded-full bg-[#5B4EF5] hover:bg-[#493CE0] text-white text-sm font-semibold transition-colors"
          >
            Choose a Plan
          </Link>
        </div>
      )}
    </div>
  );
};

export default BillingPage;
