"use client";
import { MainNavItem } from "@/config/site";
import { useState } from "react";
import DropdownItem from "./dropdownItem";
import { ShoppingBasket } from "lucide-react";
import Link from "next/link";

type DropdownProps = {
  items: MainNavItem[];
  index: number;
};

function Dropdown({ items, index }: DropdownProps) {
  const [dropdownOpen, setdropdownOpen] = useState(false);

  return (
    <button
      type="button"
      onMouseEnter={() => setdropdownOpen(true)}
      onMouseLeave={() => setdropdownOpen(false)}
      onClick={() => setdropdownOpen((prev) => !prev)}
      className="relative flex justify-center items-center hover:text-[#5B4EF5] transition-colors cursor-pointer z-50"
    >
      {items[index].title}

      <div
        className={`${
          dropdownOpen
            ? "top-[1.5em] opacity-100 visible"
            : "top-[110%] invisible opacity-0"
        } absolute left-0 z-40 mt-2 rounded-2xl bg-white shadow-xl border border-slate-200/80 overflow-hidden transition-all`}
      >
        {index === 0 ? (
          <div className="flex">
            <Link
              href="/"
              className="min-w-[40px] w-[180px] items-start bg-[#5B4EF5] text-white px-5 py-5 flex flex-col justify-center gap-2"
            >
              <ShoppingBasket size={28} />
              <span className="font-display font-bold">SNEEKSHOP</span>
              <p className="text-xs leading-snug text-left text-indigo-100">
                Curated sneakers, technical apparel &amp; everyday gear.
              </p>
            </Link>
            <div className="py-4 flex flex-col">
              {items[index].items?.map((item, i) => (
                <DropdownItem key={i} item={item} />
              ))}
            </div>
          </div>
        ) : (
          <div className="py-4 flex flex-wrap max-w-[400px] w-max">
            {items[index].items?.map((item, i) => (
              <DropdownItem key={i} item={item} />
            ))}
          </div>
        )}
      </div>
    </button>
  );
}

export default Dropdown;
