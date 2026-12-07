import { getCollections } from "@/app/_actions/collection";
import CollectionItems from "@/components/collectionItems";
import { CollectionWithProduct } from "@/libs/type";
import React from "react";

type Props = {
  searchParams: Promise<{
    [key: string]: string | string[] | undefined;
  }>;
};

const CollectionsPage = async ({ searchParams }: Props) => {
  const { page, per_page } = await searchParams;

  const limit = typeof per_page === "string" ? parseInt(per_page) : 8;
  const offset = typeof page === "string" ? (parseInt(page) - 1) * limit : 0;

  const [collections, len] = (await getCollections({ limit, offset })) as [
    CollectionWithProduct[],
    number
  ];

  const pageCount = Math.ceil((len as number) / limit);

  return (
    <section className="container py-8">
      <div>
        <h1 className="text-3xl font-display font-bold text-slate-900">
          Collections
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Curated seasonal sets and matching gear from independent creators.
        </p>
      </div>
      {collections && collections.length > 0 ? (
        <CollectionItems collections={collections} pageCount={pageCount} />
      ) : (
        <div className="bg-white rounded-2xl p-12 border border-slate-200/70 text-center mt-6 text-slate-500">
          No collections available yet.
        </div>
      )}
    </section>
  );
};

export default CollectionsPage;
