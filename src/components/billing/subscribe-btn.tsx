"use client";
import React, { FormEvent, useTransition } from "react";
import Button from "../ui/button";
import { manageStripeSubscriptionAction } from "@/app/_actions/stripe";

type Props = {
  userId: string | unknown;
  email: string | any;
  stripePriceId: string;
  stripeCustomerId: string | undefined | null;
  isSubscribed: boolean;
  isCurrentPlan: boolean;
};

const SubscribeBtn = ({
  userId,
  email,
  stripePriceId,
  stripeCustomerId,
  isSubscribed,
  isCurrentPlan,
}: Props) => {
  const [isPending, startTransition] = useTransition();
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    startTransition(async () => {
      try {
        const session = await manageStripeSubscriptionAction({
          userId,
          email,
          stripePriceId,
          stripeCustomerId,
          isSubscribed,
          isCurrentPlan,
        });
        if (session) {
          window.location.href = session.url ?? "/dashboard/billing";
        }
      } catch (error) {
        console.log(error);
      }
    });
  };

  return (
    <form className="w-full" onSubmit={onSubmit}>
      <Button
        type="submit"
        disabled={isPending}
        className="w-full rounded-full bg-[#5B4EF5] hover:bg-[#493CE0] text-white py-2.5"
      >
        {isCurrentPlan ? "Manage Plan" : "Subscribe"}
      </Button>
    </form>
  );
};

export default SubscribeBtn;
