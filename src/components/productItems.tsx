"use client";

import React, { useTransition, useCallback } from "react";
import { Product } from "@prisma/client";
import Pagination from "./pageUI/pagination";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import MarketplaceBrowser, { type MarketplaceProduct } from "./marketplaceBrowser";

type Props = {
  pageCount: number;
  items: Product[];
};

const ProductItems = ({ pageCount, items }: Props) => {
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
    <div className="mt-4">
      <MarketplaceBrowser
        items={items as unknown as MarketplaceProduct[]}
        showCategoryTabs={true}
      />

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
    </div>
  );
};

export default ProductItems;
