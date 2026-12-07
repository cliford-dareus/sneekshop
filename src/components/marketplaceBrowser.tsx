"use client";

import React, { useMemo, useState } from "react";
import Cards, { type CardProductItem } from "./ui/cards";
import DoubleThumbSlider from "./ui/slider";
import { Check, RotateCcw, Star } from "lucide-react";
import classNames from "classnames";

export interface MarketplaceProduct extends CardProductItem {
  subCategory?: string;
  delivery?: "standard" | "pickup";
}

type Props = {
  items: MarketplaceProduct[];
  initialCategory?: string;
  showCategoryTabs?: boolean;
};

const CATEGORIES = [
  { id: "ALL", label: "All Categories" },
  { id: "SHOES", label: "Shoes" },
  { id: "CLOTHING", label: "Clothing" },
  { id: "ACCESSORIES", label: "Accessories" },
  { id: "DEALS", label: "Featured" },
];

const BRANDS = ["Nike", "New Balance", "Columbia", "Adidas", "Xiaomi"];

const MarketplaceBrowser = ({
  items,
  initialCategory = "ALL",
  showCategoryTabs = true,
}: Props) => {
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [minRating, setMinRating] = useState<number>(0);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [deliveryOption, setDeliveryOption] = useState<
    "all" | "standard" | "pickup"
  >("all");
  const [sortBy, setSortBy] = useState<"newest" | "price-asc" | "price-desc">(
    "newest"
  );

  const averagePrice = useMemo(() => {
    if (!items.length) return 0;
    return Math.round(
      items.reduce((sum, p) => sum + p.price, 0) / items.length
    );
  }, [items]);

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const resetFilters = () => {
    setActiveCategory(initialCategory);
    setPriceRange([0, 500]);
    setMinRating(0);
    setSelectedBrands([]);
    setDeliveryOption("all");
    setSortBy("newest");
  };

  const filteredItems = useMemo(() => {
    let list = items.filter((item) => {
      if (activeCategory === "DEALS") {
        const isFeatured =
          item.tags?.some((t) => t.toLowerCase().includes("featured")) ||
          Boolean(item.originalPrice);
        if (!isFeatured) return false;
      } else if (
        activeCategory !== "ALL" &&
        item.category.toUpperCase() !== activeCategory
      ) {
        return false;
      }

      if (item.price < priceRange[0] || item.price > priceRange[1]) {
        return false;
      }

      if (minRating > 0 && (item.rating ?? 4.8) < minRating) {
        return false;
      }

      if (
        selectedBrands.length > 0 &&
        (!item.brand || !selectedBrands.includes(item.brand))
      ) {
        return false;
      }

      if (
        deliveryOption !== "all" &&
        (item.delivery ?? "standard") !== deliveryOption
      ) {
        return false;
      }

      return true;
    });

    if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    }

    return list;
  }, [
    items,
    activeCategory,
    priceRange,
    minRating,
    selectedBrands,
    deliveryOption,
    sortBy,
  ]);

  return (
    <div id="catalog" className="w-full">
      {/* Horizontal Category Pill Tabs + Sort */}
      {showCategoryTabs && (
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={classNames(
                    "px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap shrink-0",
                    active
                      ? "bg-[#5B4EF5] text-white shadow-[0_4px_14px_rgba(91,78,245,0.28)]"
                      : "bg-white text-slate-600 border border-slate-200/80 hover:border-[#5B4EF5]/40 hover:text-slate-900"
                  )}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="sort-select" className="text-xs text-slate-500">
              Sort
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) =>
                setSortBy(
                  e.target.value as "newest" | "price-asc" | "price-desc"
                )
              }
              className="bg-white border border-slate-200/80 rounded-full px-3.5 py-1.5 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#5B4EF5]/30"
            >
              <option value="newest">Newest Drops</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      )}

      {/* 2-Column Sidebar + 3-Column Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[270px_minmax(0,1fr)] gap-6 items-start">
        {/* Left Filter Rail */}
        <aside className="space-y-4">
          {/* Price Range Card */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/70 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-sm font-semibold text-slate-900">
                Price Range
              </h3>
              <button
                type="button"
                onClick={() => setPriceRange([0, 500])}
                className="text-xs font-medium text-slate-400 hover:text-[#5B4EF5] transition-colors"
              >
                Reset
              </button>
            </div>
            <p className="text-xs text-slate-400 mb-2 tabular-nums">
              The average price is ${averagePrice}
            </p>
            <DoubleThumbSlider
              min={priceRange[0]}
              max={priceRange[1]}
              minLimit={0}
              maxLimit={500}
              step={10}
              onChange={({ min, max }) => setPriceRange([min, max])}
            />
          </div>

          {/* Star Rating Card */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/70 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
            <div className="flex items-center justify-between mb-2.5">
              <h3 className="text-sm font-semibold text-slate-900">
                Star Rating
              </h3>
              {minRating > 0 && (
                <button
                  type="button"
                  onClick={() => setMinRating(0)}
                  className="text-xs font-medium text-slate-400 hover:text-[#5B4EF5]"
                >
                  Reset
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={() => setMinRating((prev) => (prev === 4 ? 0 : 4))}
              className={classNames(
                "w-full flex items-center justify-between px-2.5 py-2 rounded-xl transition-colors",
                minRating === 4
                  ? "bg-[#EEF0FF] text-slate-900"
                  : "hover:bg-slate-50 text-slate-600"
              )}
            >
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={16}
                    className={
                      star <= 4
                        ? "fill-amber-400 text-amber-400"
                        : "fill-slate-200 text-slate-200"
                    }
                  />
                ))}
              </div>
              <span className="text-xs font-medium text-slate-600">
                4 Stars &amp; up
              </span>
            </button>
          </div>

          {/* Brand Checklist Card */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/70 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-slate-900">Brand</h3>
              <button
                type="button"
                onClick={() => setSelectedBrands([])}
                className="text-xs font-medium text-slate-400 hover:text-[#5B4EF5] transition-colors"
              >
                Reset
              </button>
            </div>
            <div className="space-y-2.5">
              {BRANDS.map((brand) => {
                const checked = selectedBrands.includes(brand);
                return (
                  <button
                    key={brand}
                    type="button"
                    onClick={() => toggleBrand(brand)}
                    className="w-full flex items-center justify-between text-sm text-slate-700 hover:text-slate-900 transition-colors"
                  >
                    <span className="font-medium">{brand}</span>
                    <span
                      className={classNames(
                        "w-5 h-5 rounded-md flex items-center justify-center border transition-colors",
                        checked
                          ? "bg-[#5B4EF5] border-[#5B4EF5] text-white"
                          : "bg-white border-slate-300"
                      )}
                    >
                      {checked && <Check size={13} strokeWidth={3} />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Delivery Options Card */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/70 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
            <h3 className="text-sm font-semibold text-slate-900 mb-3">
              Delivery Options
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() =>
                  setDeliveryOption((prev) =>
                    prev === "standard" ? "all" : "standard"
                  )
                }
                className={classNames(
                  "py-2 px-3 rounded-full text-xs font-semibold transition-all",
                  deliveryOption === "standard"
                    ? "bg-[#5B4EF5] text-white shadow-sm"
                    : "bg-[#F4F5F8] text-slate-700 hover:bg-slate-200/70"
                )}
              >
                Standard
              </button>
              <button
                type="button"
                onClick={() =>
                  setDeliveryOption((prev) =>
                    prev === "pickup" ? "all" : "pickup"
                  )
                }
                className={classNames(
                  "py-2 px-3 rounded-full text-xs font-semibold transition-all",
                  deliveryOption === "pickup"
                    ? "bg-[#5B4EF5] text-white shadow-sm"
                    : "bg-[#F4F5F8] text-slate-700 hover:bg-slate-200/70"
                )}
              >
                Pick Up
              </button>
            </div>
          </div>
        </aside>

        {/* Right 3-Column Product Grid */}
        <div>
          {filteredItems.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 border border-slate-200/70 text-center flex flex-col items-center gap-3">
              <p className="font-display font-semibold text-lg text-slate-900">
                No products match your current filters
              </p>
              <p className="text-sm text-slate-500">
                Try adjusting the price range, rating, or brand filters.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-2 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#5B4EF5] text-white text-sm font-medium hover:bg-[#493CE0] transition-colors"
              >
                <RotateCcw size={14} />
                <span>Reset all filters</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredItems.map((item) => (
                <Cards key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MarketplaceBrowser;
