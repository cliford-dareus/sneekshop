import { getBuyerOrders } from "@/app/_actions/order";
import { getServerSession } from "next-auth";
import { authOptions } from "@/config/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function OrdersPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/signin");

  const orders = await getBuyerOrders();

  return (
    <section className="container py-8">
      <h1 className="text-3xl font-display font-bold text-slate-900 mb-2">
        Your Orders
      </h1>
      <p className="text-sm text-slate-500 mb-6">
        Track recent marketplace purchases and delivery statuses.
      </p>

      {orders.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 border border-slate-200/70 text-center text-slate-500">
          <p className="text-sm">You haven&apos;t placed any orders yet.</p>
          <Link
            href="/products"
            className="inline-flex mt-4 px-5 py-2.5 rounded-full bg-[#5B4EF5] text-white text-sm font-medium hover:bg-[#493CE0] transition-colors"
          >
            Start shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-mono text-xs text-slate-400">
                    Order #{order.id.slice(-8)}
                  </p>
                  <p className="text-xl font-display font-bold text-slate-900 tabular-nums mt-1">
                    ${(order.total / 100).toFixed(2)}
                  </p>
                  <p className="text-xs font-medium text-[#5B4EF5] capitalize mt-1">
                    Status: {order.status}
                  </p>
                </div>
                <p className="text-xs text-slate-400">
                  {new Date(order.created_at).toLocaleDateString()}
                </p>
              </div>
              <p className="text-xs mt-3 text-slate-500">{order.email}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
