import { getProductsAction } from "@/app/_actions/product";
import ProductItems from "@/components/productItems";
import { formatSortQuery } from "@/config/products";
import { Product } from "@prisma/client";

type Props = {
  searchParams: Promise<{
    [key: string]: string | string[] | undefined;
  }>;
};

const Products = async ({ searchParams }: Props) => {
  const { page, per_page, sort, categories, subcategories, price_range } =
    await searchParams;

  const limit = typeof per_page === "string" ? parseInt(per_page) : 12;
  const offset = typeof page === "string" ? (parseInt(page) - 1) * limit : 0;
  const pricerange = typeof price_range === "string" ? price_range : null;
  const orderBy = formatSortQuery(sort);

  const [items, len] = await getProductsAction({
    pricerange,
    offset,
    limit,
    orderBy,
    categories,
    subcategories,
  });

  const pageCount = Math.ceil((len as number) / limit);

  return (
    <section className="container py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-display font-bold text-slate-900">
          All Products
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Browse sneakers, technical clothing, and everyday accessories from independent sellers.
        </p>
      </div>
      <ProductItems pageCount={pageCount} items={items as Product[]} />
    </section>
  );
};

export default Products;
