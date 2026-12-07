import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
import classNames from "classnames";

type Props = {
  page: string;
  pageCount: number;
  per_page?: string;
  sort: string;
  createQueryString: (params: Record<string, string | number | null>) => string;
  router: ReturnType<typeof useRouter>;
  pathname: string;
  isPending: boolean;
  startTransition: React.TransitionStartFunction;
};

const Pagination = ({
  page,
  pageCount,
  per_page,
  pathname,
  sort,
  startTransition,
  isPending,
  router,
  createQueryString,
}: Props) => {
  const paginationRange = useMemo(() => {
    const offset = 3;
    const range: (number | string)[] = [];

    for (
      let i = Math.max(2, Number(page) - offset);
      i <= Math.min(pageCount - 1, Number(page) + offset);
      i++
    ) {
      range.push(i);
    }

    if (Number(page) - offset > 2) {
      range.unshift("...");
    }
    if (Number(page) + offset < pageCount - 1) {
      range.push("...");
    }

    range.unshift(1);
    if (pageCount !== 1) {
      range.push(pageCount);
    }

    if (pageCount === 0) {
      range.shift();
    }

    return range;
  }, [pageCount, page]);

  if (pageCount <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-1.5 my-8">
      <button
        type="button"
        className="w-9 h-9 rounded-full border border-slate-200 bg-white text-slate-700 hover:border-[#5B4EF5] hover:text-[#5B4EF5] flex items-center justify-center disabled:opacity-40 transition-colors"
        onClick={() => {
          startTransition(() => {
            router.push(
              `${pathname}?${createQueryString({
                page: Number(page) - 1,
                per_page: per_page ?? null,
                sort,
              })}`
            );
          });
        }}
        disabled={Number(page) === 1 || isPending}
        aria-label="Previous page"
      >
        <ChevronLeft size={16} />
      </button>

      {paginationRange.map((range, i) =>
        range === "..." ? (
          <span key={i} className="px-2 text-sm text-slate-400">
            ...
          </span>
        ) : (
          <button
            key={i}
            type="button"
            className={classNames(
              "w-9 h-9 rounded-full text-sm font-semibold tabular-nums transition-colors",
              Number(page) === range
                ? "bg-[#5B4EF5] text-white shadow-sm"
                : "bg-white border border-slate-200 text-slate-700 hover:border-[#5B4EF5] hover:text-[#5B4EF5]"
            )}
            onClick={() => {
              startTransition(() => {
                router.push(
                  `${pathname}?${createQueryString({
                    page: range,
                    sort,
                    per_page: per_page ?? null,
                  })}`
                );
              });
            }}
          >
            {range}
          </button>
        )
      )}

      <button
        type="button"
        className="w-9 h-9 rounded-full border border-slate-200 bg-white text-slate-700 hover:border-[#5B4EF5] hover:text-[#5B4EF5] flex items-center justify-center disabled:opacity-40 transition-colors"
        onClick={() => {
          startTransition(() => {
            router.push(
              `${pathname}?${createQueryString({
                page: Number(page) + 1,
                per_page: per_page ?? null,
                sort,
              })}`
            );
          });
        }}
        disabled={Number(page) === pageCount || isPending}
        aria-label="Next page"
      >
        <ChevronRight size={16} />
      </button>
    </div>
  );
};

export default Pagination;
