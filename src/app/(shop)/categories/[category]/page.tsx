import { getProductsAction } from "@/app/_actions/product";
import ProductItems from "@/components/productItems";
import { formatSortQuery } from "@/config/products";
import { Product } from "@prisma/client";
import React from "react";

type CategoryPageProps = {
  params: Promise<{
    category: Product["category"];
  }>;
  searchParams: Promise<{
    [key: string]: string | string[] | undefined;
  }>;
};

const Page = async ({ params, searchParams }: CategoryPageProps) => {
  const [{ category }, { page, per_page, sort, price_range }] =
    await Promise.all([params, searchParams]);
  const categories = category.toLocaleUpperCase();
  const orderBy = formatSortQuery(sort);

  const limit = typeof per_page === "string" ? parseInt(per_page) : 12;
  const offset = typeof page === "string" ? (parseInt(page) - 1) * limit : 0;
  const pricerange = typeof price_range === "string" ? price_range : null;

  const [items, len] = await getProductsAction({
    pricerange,
    offset,
    limit,
    orderBy,
    categories,
  });

  const pageCount = Math.ceil((len as number) / limit);
  const label =
    category.charAt(0).toUpperCase() + category.slice(1).toLowerCase();

  return (
    <div className="container py-8">
      <h1 className="font-display font-bold text-3xl text-slate-900">{label}</h1>
      <p className="text-sm text-slate-500 mt-1">
        Curated {label.toLowerCase()} drops direct from verified sellers.
      </p>
      <ProductItems items={items as Product[]} pageCount={pageCount} />
    </div>
  );
};

export default Page;
