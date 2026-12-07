import React, { ReactNode } from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/config/auth";
import { redirect } from "next/navigation";
import Siteheader from "@/components/layouts/siteheader";
import Sitefooter from "@/components/layouts/sitefooter";
import Link from "next/link";
import { Store, Layers, TrendingUp, User, CreditCard } from "lucide-react";

type Props = {
  children: ReactNode;
};

const navLinks = [
  { href: "/dashboard/store", label: "Storefront", icon: Store },
  { href: "/dashboard/collection", label: "Collections", icon: Layers },
  { href: "/dashboard/sales", label: "Sales", icon: TrendingUp },
  { href: "/dashboard/account", label: "Account", icon: User },
  { href: "/dashboard/billing", label: "Subscription", icon: CreditCard },
];

const DashboardLayout = async ({ children }: Props) => {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/signin");
  }

  return (
    <div className="flex flex-col min-h-screen bg-[#F4F5F8] text-slate-900">
      <Siteheader />
      <main className="flex-1 container py-6 md:grid md:grid-cols-[230px_minmax(0,1fr)] md:gap-6 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-8">
        <aside className="mb-6 md:mb-0">
          <div className="bg-white rounded-2xl p-3 border border-slate-200/80 shadow-[0_2px_12px_rgba(15,23,42,0.03)] sticky top-[84px] flex md:flex-col gap-1 overflow-x-auto">
            {navLinks.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:text-[#5B4EF5] hover:bg-[#EEF0FF]/70 transition-colors whitespace-nowrap shrink-0"
              >
                <Icon size={16} />
                <span>{label}</span>
              </Link>
            ))}
          </div>
        </aside>

        <div className="min-w-0">{children}</div>
      </main>
      <Sitefooter />
    </div>
  );
};

export default DashboardLayout;
