import { getServerSession } from "next-auth";
import {
  NextAuthSession,
  authOptions,
} from "@/config/auth";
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
    <div className="text-white py-4">
      <div className="mb-6">
        <h1 className="text-2xl font-koulen">Sales</h1>
        <p className="text-slate-400">Your recent orders and revenue.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-slate-800 p-4 rounded-md">
          <p className="text-sm text-slate-400">Total Orders</p>
          <p className="text-2xl font-semibold">{orders.length}</p>
        </div>
        <div className="bg-slate-800 p-4 rounded-md">
          <p className="text-sm text-slate-400">Total Revenue</p>
          <p className="text-2xl font-semibold">${(totalRevenue / 100).toFixed(2)}</p>
        </div>
        <div className="bg-slate-800 p-4 rounded-md">
          <p className="text-sm text-slate-400">Avg. Order</p>
          <p className="text-2xl font-semibold">
            ${orders.length ? (totalRevenue / orders.length / 100).toFixed(2) : "0.00"}
          </p>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-12 text-slate-500">
          <p>No sales yet. List products and share your store!</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-700">
              <tr>
                <th className="py-2">Date</th>
                <th className="py-2">Order ID</th>
                <th className="py-2">Total</th>
                <th className="py-2">Status</th>
                <th className="py-2">Customer</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-slate-800">
                  <td className="py-3">
                    {new Date(order.created_at).toLocaleDateString()}
                  </td>
                  <td className="py-3 font-mono text-xs">{order.id.slice(-8)}</td>
                  <td className="py-3">${(order.total / 100).toFixed(2)}</td>
                  <td className="py-3 capitalize">
                    {order.stripePaymentIntentStatus}
                  </td>
                  <td className="py-3">{order.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
