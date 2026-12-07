import Link from "next/link";
import React, { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

const SubscriptionLayout = ({ children }: Props) => {
  return (
    <div>
      <header className="border-b border-slate-200 pb-3 mb-6">
        <div className="flex gap-6 items-center text-sm font-medium text-slate-600">
          <Link href="/dashboard/billing" className="hover:text-[#5B4EF5] transition-colors">
            Overview
          </Link>
          <Link href="/dashboard/billing/plans" className="hover:text-[#5B4EF5] transition-colors">
            Plans
          </Link>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
};

export default SubscriptionLayout;
