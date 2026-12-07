import { NextAuthSession, authOptions } from "@/config/auth";
import CreateProductForm from "@/components/forms/createProductForm";
import { getServerSession } from "next-auth";
import React from "react";

const page = async () => {
  const session: NextAuthSession | null = await getServerSession(authOptions);
  return (
    <div className="text-slate-900">
      <h1 className="font-display font-bold text-2xl">Create a New Product</h1>
      <p className="text-sm text-slate-500 mt-1">
        Publish a new sneaker, apparel item, or accessory to your storefront.
      </p>
      <div className="mt-5">
        <CreateProductForm sellerId={session?.user.id as string} />
      </div>
    </div>
  );
};

export default page;
