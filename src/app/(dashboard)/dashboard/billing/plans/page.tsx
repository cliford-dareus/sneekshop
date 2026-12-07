import { getUserSubscriptionPlan } from "@/app/_actions/stripe";
import { NextAuthSession, authOptions } from "@/config/auth";
import SubscribeBtn from "@/components/billing/subscribe-btn";
import { subscriptionPlans } from "@/config/subscription-plans";
import { Check } from "lucide-react";
import { getServerSession } from "next-auth";
import React from "react";

const Plan = async () => {
  const session: NextAuthSession | null = await getServerSession(authOptions);
  const subscriptionPlan = await getUserSubscriptionPlan(session).catch(() => ({
    stripeCustomerId: null,
    isSubscribed: false,
    name: null,
  }));

  return (
    <div className="text-slate-900">
      <h1 className="font-display font-bold text-2xl">Subscription Plans</h1>
      <p className="text-sm text-slate-500 mt-1">
        Select a monthly seller tier tailored to your storefront volume.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
        {session &&
          subscriptionPlans.map((plan) => (
            <div
              key={plan.id}
              className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between min-h-[340px]"
            >
              <div>
                <h2 className="font-display font-bold text-lg text-slate-900">
                  {plan.name}
                </h2>
                <p className="font-display font-extrabold text-3xl text-[#5B4EF5] mt-2 tabular-nums">
                  ${plan.price}
                  <span className="text-xs font-medium text-slate-400">
                    /mo
                  </span>
                </p>

                <div className="mt-5 flex items-start gap-2 text-sm text-slate-600">
                  <Check size={18} className="text-[#5B4EF5] shrink-0 mt-0.5" />
                  <p className="leading-relaxed">{plan.description}</p>
                </div>
              </div>

              <div className="mt-6">
                <SubscribeBtn
                  userId={session.user?.id}
                  email={session.user.email || ""}
                  stripePriceId={plan.stripePriceId}
                  stripeCustomerId={subscriptionPlan?.stripeCustomerId}
                  isSubscribed={!!subscriptionPlan.isSubscribed}
                  isCurrentPlan={subscriptionPlan?.name === plan.name}
                />
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Plan;
