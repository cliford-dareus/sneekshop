import { searchProducts } from "@/app/_actions/search";
import Cards from "@/components/ui/cards";
import { Search } from "lucide-react";

type Props = {
  searchParams: Promise<{ q?: string }>;
};

export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams;
  const query = q || "";
  const results = query ? await searchProducts(query) : [];

  return (
    <section className="container py-8">
      <h1 className="text-3xl font-display font-bold text-slate-900">Search</h1>
      <p className="text-sm text-slate-500 mt-1 mb-6">
        {query
          ? `Showing results for "${query}"`
          : "Search sneakers, outerwear, watches, and accessories."}
      </p>

      <form action="/search" className="mb-8 relative max-w-lg">
        <Search
          size={17}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          type="search"
          name="q"
          defaultValue={query}
          placeholder="Search sneakers, brands, styles..."
          className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-full text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#5B4EF5]/30 focus:border-[#5B4EF5]"
        />
      </form>

      {results.length === 0 && query ? (
        <div className="bg-white rounded-2xl p-10 border border-slate-200/70 text-center text-slate-500 text-sm">
          No products found matching &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {results.map((product) => (
            <Cards key={product.id} item={product} />
          ))}
        </div>
      )}
    </section>
  );
}
