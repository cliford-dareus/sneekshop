import { getBuyerOrders } from "@/app/_actions/order";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function OrdersPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/signin");

  const orders = await getBuyerOrders();

  return (
    <section className="container py-8">
      <h1 className="text-3xl font-koulen mb-6">Your Orders</h1>

      {orders.length === 0 ? (
        <div className="text-center py-16 text-slate-500">
          <p>You haven't placed any orders yet.</p>
          <Link href="/products" className="underline mt-4 inline-block">
            Start shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="border border-slate-700 rounded-lg p-4"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-mono text-sm text-slate-400">
                    #{order.id.slice(-8)}
                  </p>
                  <p className="text-lg font-semibold">
                    ${(order.total / 100).toFixed(2)}
                  </p>
                  <p className="text-sm text-slate-400 capitalize">
                    Status: {order.status}
                  </p>
                </div>
                <p className="text-sm text-slate-500">
                  {new Date(order.created_at).toLocaleDateString()}
                </p>
              </div>
              <p className="text-sm mt-2 text-slate-400">{order.email}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
