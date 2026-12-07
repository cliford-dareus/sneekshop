"use client";
import React from "react";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { LogOut, LayoutDashboard } from "lucide-react";

const Authactions = () => {
  const session = useSession();

  if (session.status === "authenticated") {
    const initials = session.data.user?.name
      ?.split(" ")
      .map((x) => x.slice(0, 1).toUpperCase())
      .join("")
      .slice(0, 2) || "U";

    return (
      <div className="flex items-center gap-2.5 shrink-0">
        <Link
          href="/dashboard/store"
          className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#5B4EF5] transition-colors whitespace-nowrap"
          title="Seller Dashboard"
        >
          <LayoutDashboard size={16} />
          <span>Dashboard</span>
        </Link>

        <Link
          href="/dashboard/store"
          className="w-9 h-9 rounded-full bg-[#5B4EF5] text-white text-xs font-semibold flex items-center justify-center shadow-sm hover:bg-[#493CE0] transition-colors"
          title={session.data.user?.name || "Account"}
        >
          {initials}
        </Link>

        <button
          type="button"
          onClick={() => signOut()}
          className="p-2 rounded-full text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          aria-label="Sign out"
          title="Sign out"
        >
          <LogOut size={16} />
        </button>
      </div>
    );
  }

  return (
    <Link
      href="/signin"
      className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-[#5B4EF5] hover:bg-[#493CE0] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 shadow-sm"
    >
      Sign In
    </Link>
  );
};

export default Authactions;
