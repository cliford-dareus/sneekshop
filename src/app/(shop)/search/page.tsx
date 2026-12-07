import { searchProducts } from "@/app/_actions/search";
import Cards from "@/components/ui/cards";

type Props = {
  searchParams: Promise<{ q?: string }>;
};

export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams;
  const query = q || "";
  const results = query ? await searchProducts(query) : [];

  return (
    <section className="container py-8">
      <h1 className="text-3xl font-koulen mb-2">Search</h1>
      <p className="text-slate-400 mb-6">
        {query ? `Results for "${query}"` : "Enter a search term"}
      </p>

      <form className="mb-8">
        <input
          type="search"
          name="q"
          defaultValue={query}
          placeholder="Search sneakers, brands, styles..."
          className="w-full max-w-md px-4 py-2 bg-slate-800 border border-slate-700 rounded-md"
        />
      </form>

      {results.length === 0 && query ? (
        <p className="text-slate-500">No products found.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {results.map((product) => (
            <Cards key={product.id} item={product} />
          ))}
        </div>
      )}
    </section>
  );
}
