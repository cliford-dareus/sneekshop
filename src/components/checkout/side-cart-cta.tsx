"use client";
import React from "react";
import { clearCartActions } from "@/app/_actions/cart";
import Link from "next/link";
import { useRouter } from "next/navigation";

const SideCartCta = () => {
  const router = useRouter();

  return (
    <div className="mt-4 pt-4 border-t border-slate-200 flex items-center gap-3">
      <button
        type="button"
        onClick={async () => {
          await clearCartActions();
          router.refresh();
        }}
        className="flex-1 py-2.5 px-4 rounded-full border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 text-xs font-semibold transition-colors"
      >
        Clear Cart
      </button>
      <Link
        href="/cart"
        className="flex-1 py-2.5 px-4 rounded-full bg-[#5B4EF5] hover:bg-[#493CE0] text-white text-xs font-semibold text-center transition-colors"
      >
        View Full Cart
      </Link>
    </div>
  );
};

export default SideCartCta;
