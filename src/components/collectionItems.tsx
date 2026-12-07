"use client";

import Link from "next/link";
import Pagination from "./pageUI/pagination";
import { CollectionWithProduct } from "@/libs/type";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition, useCallback } from "react";
import { ArrowRight } from "lucide-react";

type Props = {
  pageCount: number;
  collections: CollectionWithProduct[];
};

const CollectionItems = ({ collections, pageCount }: Props) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const page = searchParams.get("page") ?? "1";
  const per_page = searchParams.get("per_page") ?? "8";
  const sort = searchParams.get("sort") ?? "";

  const createQueryString = useCallback(
    (params: Record<string, string | number | null>) => {
      const newSearchParams = new URLSearchParams(searchParams?.toString());

      for (const [key, value] of Object.entries(params)) {
        if (value === null) {
          newSearchParams.delete(key);
        } else {
          newSearchParams.set(key, String(value));
        }
      }
      return newSearchParams.toString();
    },
    [searchParams]
  );

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {collections.map((collection) => (
          <Link
            href={`/collections/${collection.id}`}
            className="group bg-white rounded-2xl p-4 border border-slate-200/70 shadow-[0_2px_12px_rgba(15,23,42,0.03)] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(91,78,245,0.08)] transition-all flex flex-col gap-4"
            key={collection.id}
          >
            <div className="grid grid-cols-2 gap-2.5 aspect-[4/3]">
              {collection.products.slice(0, 4).map((product) => {
                let url = "";
                try {
                  const parsed =
                    typeof product.images === "string"
                      ? JSON.parse(product.images)
                      : product.images;
                  url = parsed?.[0]?.url ?? "";
                } catch {
                  url = "";
                }
                return (
                  <div
                    key={product.id}
                    className="relative rounded-xl overflow-hidden bg-[#F2F3F7]"
                  >
                    {url ? (
                      <img
                        src={url}
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-full h-full bg-slate-100" />
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-1">
              <div>
                <h2 className="font-display font-semibold text-base text-slate-900 group-hover:text-[#5B4EF5] transition-colors">
                  {collection?.name}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                  {collection.products.length}{" "}
                  {collection.products.length === 1 ? "Product" : "Products"}
                </p>
              </div>
              <span className="w-8 h-8 rounded-full bg-[#EEF0FF] text-[#5B4EF5] flex items-center justify-center group-hover:bg-[#5B4EF5] group-hover:text-white transition-colors">
                <ArrowRight size={15} />
              </span>
            </div>
          </Link>
        ))}
      </div>

      {pageCount > 1 && (
        <Pagination
          page={page}
          pageCount={pageCount}
          createQueryString={createQueryString}
          isPending={isPending}
          sort={sort}
          pathname={pathname}
          router={router}
          startTransition={startTransition}
          per_page={per_page}
        />
      )}
    </>
  );
};

export default CollectionItems;
