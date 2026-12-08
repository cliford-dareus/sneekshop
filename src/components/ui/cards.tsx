"use client";
import React, { useState, useTransition } from "react";
import classNames from "classnames";
import { Heart, ShoppingBasket, Check, Star } from "lucide-react";
import { Prisma } from "@prisma/client";
import { addToCart } from "@/app/_actions/cart";
import Link from "next/link";
import { useRouter } from "next/navigation";

export type CardProductItem = {
  id: string;
  tags: string[];
  title: string;
  category: string;
  price: number;
  originalPrice?: number;
  brand?: string;
  rating?: number;
  spotlight?: boolean;
  images: Prisma.JsonValue;
  sizes?: string[];
};

type Props = {
  className?: string;
  item: CardProductItem;
};

const Cards = ({ className, item }: Props) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [added, setAdded] = useState(false);
  const [saved, setSaved] = useState(false);

  if (!item) return null;

  const imageUrl = (() => {
    try {
      const parsed =
        typeof item.images === "string" ? JSON.parse(item.images) : item.images;
      return Array.isArray(parsed)
        ? (parsed as { id: string; name: string; url: string }[])
        : [];
    } catch {
      return [];
    }
  })();

  const imgSrc = imageUrl[0]?.url;
  const isSpotlight =
    Boolean(item.spotlight) ||
    item.tags?.some((t) => t.toLowerCase() === "best seller");
  const isTopItem =
    !isSpotlight &&
    item.tags?.some(
      (t) =>
        t.toLowerCase() === "top item" || t.toLowerCase() === "featured"
    );

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (item.sizes?.length) {
      router.push(`/products/${item.id}`);
      return;
    }
    startTransition(async () => {
      try {
        await addToCart({ id: item.id, quantity: 1 });
        setAdded(true);
        router.refresh();
        setTimeout(() => setAdded(false), 1600);
      } catch {
        // Ignore gracefully if inventory unavailable
      }
    });
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSaved((prev) => !prev);
  };

  if (isSpotlight) {
    return (
      <div
        className={classNames(
          "group relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#5B4EF5] via-[#685CF7] to-[#4338CA] text-white shadow-[0_10px_30px_rgba(91,78,245,0.22)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between min-h-[340px]",
          className
        )}
      >
        <Link href={`/products/${item.id}`} className="absolute inset-0 z-0">
          {imgSrc ? (
            <img
              src={imgSrc}
              alt={item.title}
              className="w-full h-full object-cover opacity-90 group-hover:scale-[1.03] transition-transform duration-300"
              referrerPolicy="no-referrer"
            />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-t from-[#362BB8]/95 via-[#5B4EF5]/35 to-transparent" />
        </Link>

        <div className="relative z-10 flex items-center justify-between p-4">
          {typeof item.rating === "number" ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900/65 backdrop-blur-sm text-xs font-semibold text-white tabular-nums">
              <span>{item.rating.toFixed(1)}/5</span>
              <Star size={12} className="fill-amber-400 text-amber-400" />
            </span>
          ) : (
            <span />
          )}

          <button
            type="button"
            onClick={handleToggleWishlist}
            aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
            className={classNames(
              "w-9 h-9 rounded-full flex items-center justify-center transition-colors shadow-sm",
              saved
                ? "bg-white text-[#5B4EF5]"
                : "bg-white/95 text-[#5B4EF5] hover:bg-white"
            )}
          >
            <Heart
              size={16}
              className={saved ? "fill-[#5B4EF5] text-[#5B4EF5]" : ""}
            />
          </button>
        </div>

        <div className="relative z-10 p-5 pt-12 flex flex-col items-center text-center gap-3">
          <Link href={`/products/${item.id}`} className="block">
            <h3 className="font-display font-semibold text-base leading-snug text-white line-clamp-2">
              {item.title}
            </h3>
          </Link>

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={isPending}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/75 bg-white/15 hover:bg-white hover:text-[#5B4EF5] text-white text-sm font-semibold tabular-nums backdrop-blur-sm transition-colors"
          >
            {added ? <Check size={15} /> : <ShoppingBasket size={15} />}
            <span>
              {added
                ? "Added"
                : item.sizes?.length
                  ? "Choose size"
                  : `$${item.price.toFixed(2)}`}
            </span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={classNames(
        "group bg-white rounded-2xl p-3 border border-slate-200/70 shadow-[0_2px_12px_rgba(15,23,42,0.03)] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(91,78,245,0.08)] transition-all duration-200 flex flex-col",
        className
      )}
    >
      <div className="relative aspect-[4/3] w-full rounded-xl bg-[#F2F3F7] overflow-hidden">
        <Link href={`/products/${item.id}`} className="block w-full h-full">
          {imgSrc ? (
            <img
              src={imgSrc}
              alt={item.title || "Product"}
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 text-slate-400 text-xs font-medium px-4 text-center">
              <ShoppingBasket size={24} className="mb-1.5 text-slate-400" />
              <span>{item.title}</span>
            </div>
          )}
        </Link>

        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
          className={classNames(
            "absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center transition-all shadow-sm z-10",
            saved
              ? "bg-[#5B4EF5] text-white"
              : "bg-white/95 text-[#5B4EF5] hover:bg-[#5B4EF5] hover:text-white"
          )}
        >
          <Heart size={15} className={saved ? "fill-white" : ""} />
        </button>

        {isTopItem && (
          <span className="absolute bottom-2.5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-amber-300 text-slate-900 text-[11px] font-semibold tracking-tight shadow-sm whitespace-nowrap">
            Top item
          </span>
        )}
      </div>

      <div className="pt-3.5 pb-1 px-1 flex flex-col items-center text-center gap-2.5 flex-1 justify-between">
        <Link href={`/products/${item.id}`} className="w-full">
          <h3 className="text-sm font-semibold text-slate-900 truncate hover:text-[#5B4EF5] transition-colors">
            {item.title}
          </h3>
        </Link>

        <div className="flex items-center justify-center gap-2">
          {typeof item.originalPrice === "number" &&
            item.originalPrice > item.price && (
              <span className="text-xs text-slate-400 line-through tabular-nums">
                ${item.originalPrice.toFixed(2)}
              </span>
            )}
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={isPending}
            className={classNames(
              "inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border text-sm font-semibold tabular-nums transition-colors",
              added
                ? "bg-[#5B4EF5] border-[#5B4EF5] text-white"
                : "border-[#5B4EF5]/45 text-[#5B4EF5] hover:bg-[#5B4EF5] hover:text-white"
            )}
          >
            {added ? <Check size={14} /> : <ShoppingBasket size={14} />}
            <span>
              {added
                ? "Added"
                : item.sizes?.length
                  ? "Choose size"
                  : `$${item.price.toFixed(2)}`}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cards;
