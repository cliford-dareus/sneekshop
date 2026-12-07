import { getCollection } from "@/app/_actions/collection";
import Cards from "@/components/ui/cards";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

type Props = {
  params: Promise<{ collection: string }>;
};

const CollectionDetailPage = async ({ params }: Props) => {
  const { collection: collectionId } = await params;
  const collection = await getCollection(collectionId);

  if (!collection) {
    notFound();
  }

  return (
    <section className="container py-8">
      <Link
        href="/collections"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-[#5B4EF5] mb-4"
      >
        <ArrowLeft size={15} />
        <span>All collections</span>
      </Link>

      <div className="flex items-end justify-between mb-6">
        <div>
          <h1 className="text-3xl font-display font-bold text-slate-900">
            {collection.name}
          </h1>
          <p className="text-sm text-slate-500 mt-1 tabular-nums">
            {collection.products.length}{" "}
            {collection.products.length === 1 ? "item" : "items"} in this collection
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {collection.products.map((product) => (
          <Cards key={product.id} item={product} />
        ))}
      </div>
    </section>
  );
};

export default CollectionDetailPage;