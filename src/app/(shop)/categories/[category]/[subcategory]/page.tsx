import { getProductsAction } from "@/app/_actions/product";
import ProductItems from "@/components/productItems";
import { formatSortQuery } from "@/config/products";
import { Product } from "@prisma/client";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import React from "react";

type subCategoryPageProps = {
  params: Promise<{
    category: Product["category"];
    subcategory: string;
  }>;
  searchParams: Promise<{
    [key: string]: string | string[] | undefined;
  }>;
};

const Page = async ({ params, searchParams }: subCategoryPageProps) => {
  const [{ category, subcategory }, { page, per_page, sort, price_range }] =
    await Promise.all([params, searchParams]);
  const categories = category.toLocaleUpperCase();
  const subcategories = subcategory;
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
    subcategories,
  });

  const pageCount = Math.ceil((len as number) / limit);
  const catLabel =
    category.charAt(0).toUpperCase() + category.slice(1).toLowerCase();
  const subLabel =
    subcategory.charAt(0).toUpperCase() + subcategory.slice(1).toLowerCase();

  return (
    <div className="container py-8">
      <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
        <Link href={`/categories/${category.toLowerCase()}`} className="hover:text-[#5B4EF5]">
          {catLabel}
        </Link>
        <ChevronRight size={14} />
        <span className="text-slate-900 font-medium">{subLabel}</span>
      </div>
      <h1 className="font-display font-bold text-3xl text-slate-900">
        {subLabel}
      </h1>
      <p className="text-sm text-slate-500 mt-1">
        Filtered {catLabel.toLowerCase()} in {subLabel.toLowerCase()}.
      </p>

      <ProductItems items={items as Product[]} pageCount={pageCount} />
    </div>
  );
};

export default Page;
