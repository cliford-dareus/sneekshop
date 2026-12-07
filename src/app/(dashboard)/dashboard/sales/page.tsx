import { getServerSession } from "next-auth";
import { NextAuthSession, authOptions } from "@/config/auth";
import prisma from "@/libs/prismaDB";
import { redirect } from "next/navigation";

export default async function SalesPage() {
  const session: NextAuthSession | null = await getServerSession(authOptions);
  if (!session?.user?.id) {
    redirect("/signin");
  }

  const orders = await prisma.order.findMany({
    where: { sellerId: session.user.id as string },
    orderBy: { created_at: "desc" },
    take: 50,
  });

  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);

  return (
    <div className="text-slate-900">
      <div className="mb-6">
        <h1 className="text-2xl font-display font-bold">Sales</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Recent storefront orders and revenue metrics.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white border border-slate-200/80 p-5 rounded-2xl shadow-sm">
          <p className="text-xs font-medium text-slate-500">Total Orders</p>
          <p className="text-2xl font-display font-bold text-slate-900 mt-1 tabular-nums">
            {orders.length}
          </p>
        </div>
        <div className="bg-white border border-slate-200/80 p-5 rounded-2xl shadow-sm">
          <p className="text-xs font-medium text-slate-500">Total Revenue</p>
          <p className="text-2xl font-display font-bold text-slate-900 mt-1 tabular-nums">
            ${(totalRevenue / 100).toFixed(2)}
          </p>
        </div>
        <div className="bg-white border border-slate-200/80 p-5 rounded-2xl shadow-sm">
          <p className="text-xs font-medium text-slate-500">Avg. Order</p>
          <p className="text-2xl font-display font-bold text-slate-900 mt-1 tabular-nums">
            ${orders.length ? (totalRevenue / orders.length / 100).toFixed(2) : "0.00"}
          </p>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white border border-slate-200/80 rounded-2xl text-center py-12 text-slate-500 text-sm">
          No sales yet. List products and share your storefront to start receiving orders.
        </div>
      ) : (
        <div className="bg-white border border-slate-200/80 rounded-2xl overflow-x-auto p-4">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 text-slate-500 text-xs">
              <tr>
                <th className="py-2.5 px-3">Date</th>
                <th className="py-2.5 px-3">Order ID</th>
                <th className="py-2.5 px-3">Total</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">Customer</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-slate-100 last:border-0">
                  <td className="py-3 px-3 tabular-nums">
                    {new Date(order.created_at).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-3 font-mono text-xs text-slate-500">
                    {order.id.slice(-8)}
                  </td>
                  <td className="py-3 px-3 font-semibold tabular-nums">
                    ${(order.total / 100).toFixed(2)}
                  </td>
                  <td className="py-3 px-3 capitalize text-[#5B4EF5] font-medium">
                    {order.stripePaymentIntentStatus}
                  </td>
                  <td className="py-3 px-3 text-slate-600">{order.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
