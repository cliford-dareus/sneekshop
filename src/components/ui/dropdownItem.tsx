import { NavItem } from "@/config/site";
import Link from "next/link";
import React from "react";

type Props = {
  item: NavItem;
};

const DropdownItem = ({ item }: Props) => {
  return (
    <Link
      href={item.href!}
      className="flex-shrink-0 flex flex-col items-start py-2 px-5 text-sm text-slate-900 hover:bg-[#EEF0FF] hover:text-[#5B4EF5] w-[200px] transition-colors"
    >
      <p className="font-semibold">{item.title}</p>
      {item.description && (
        <span className="text-xs text-slate-500 leading-snug text-left mt-0.5">
          {item.description}
        </span>
      )}
    </Link>
  );
};

export default DropdownItem;
