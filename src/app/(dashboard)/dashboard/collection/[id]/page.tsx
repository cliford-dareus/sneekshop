import { getCollection } from "@/app/_actions/collection";
import Cards from "@/components/ui/cards";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import React from "react";

const Page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const collection = await getCollection(id);

  return (
    <div className="text-slate-900">
      <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
        <Link href="/dashboard/collection" className="hover:text-[#5B4EF5]">
          Collections
        </Link>
        <ChevronRight size={14} />
        <span className="font-semibold text-slate-900">
          {collection?.name}
        </span>
      </div>
      <h1 className="font-display font-bold text-2xl text-slate-900">
        {collection?.name}
      </h1>
      <p className="text-sm text-slate-500 mt-1">
        Products featured inside this collection.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
        {collection?.products.map((product) => (
          <Cards key={product.id} item={product} />
        ))}
      </div>
    </div>
  );
};

export default Page;
