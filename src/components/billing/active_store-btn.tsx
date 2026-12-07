"use client";
import React, { useTransition } from "react";
import Button from "../ui/button";
import { createSellerStripeAccount } from "@/app/_actions/stripe";

type Props = {
  sellerId: string;
};

const ActiveStoreBtn = ({ sellerId }: Props) => {
  const [isPending, startTransition] = useTransition();
  return (
    <Button
      disabled={isPending}
      className="bg-[#5B4EF5] hover:bg-[#493CE0] text-white rounded-full px-5 py-2.5"
      onClick={() => {
        startTransition(async () => {
          try {
            const connection = await createSellerStripeAccount(sellerId);
            window.location.href = connection.url;
          } catch (error) {
            console.log(error);
          }
        });
      }}
    >
      {isPending ? "Connecting..." : "Connect Stripe"}
    </Button>
  );
};

export default ActiveStoreBtn;
