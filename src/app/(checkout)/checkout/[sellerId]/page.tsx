import prisma from "@/libs/prismaDB";
import { getCartLineItems } from "@/app/_actions/cart";
import {
  createPaymentIntent,
  getSellerStripeAccount,
} from "@/app/_actions/stripe";
import Link from "next/link";
import CartLineItems from "@/components/checkout/cardLineItems";
import CheckoutProvider from "@/components/checkout/checkoutProvider";
import CheckoutForm from "@/components/checkout/checkout-Form";

type Props = {
  params: Promise<{
    sellerId: string;
  }>;
};

const Page = async ({ params }: Props) => {
  const { sellerId } = await params;
  const accountId = await prisma.user_payment.findFirst({
    where: {
      userId: sellerId,
    },
    select: {
      stripeAccountId: true,
    },
  });

  const { isConnected } = await getSellerStripeAccount({
    sellerId: sellerId as string,
  });

  const cartLineItems = await getCartLineItems(sellerId);
  const paymentIntent = createPaymentIntent({ sellerId, cartLineItems });

  if (!accountId || !isConnected || !accountId.stripeAccountId) {
    return (
      <div className="container py-12">
        <div className="max-w-lg mx-auto bg-white rounded-2xl p-8 border border-slate-200/80 text-center space-y-3">
          <h1 className="font-display font-bold text-2xl text-slate-900">
            Seller Checkout Unavailable
          </h1>
          <p className="text-sm text-slate-500">
            This storefront has not connected a live Stripe Connect account yet.
          </p>
          <Link
            href="/cart"
            className="inline-flex mt-2 px-5 py-2.5 rounded-full bg-[#5B4EF5] text-white text-sm font-semibold hover:bg-[#493CE0]"
          >
            Back to Cart
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-display font-bold text-slate-900">
        Checkout
      </h1>

      <div className="grid lg:grid-cols-[1fr_440px] gap-6 mt-6 items-start">
        {cartLineItems.length ? (
          <div className="bg-white rounded-2xl p-5 border border-slate-200/70 shadow-sm">
            <CartLineItems
              cartItems={cartLineItems.map((item) => ({
                id: item.id,
                quantity: item.quantity,
                size: item.size,
              }))}
              products={cartLineItems}
            />
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-8 border border-slate-200/70 text-center">
            <h2 className="font-display font-semibold text-lg text-slate-900">
              Your cart is empty
            </h2>
          </div>
        )}

        {cartLineItems.length > 0 && (
          <aside className="p-6 bg-white border border-slate-200/70 rounded-2xl shadow-sm">
            <h2 className="font-display font-bold text-lg text-slate-900 mb-4">
              Payment Details
            </h2>
            <CheckoutProvider
              paymentIntent={paymentIntent}
              storeStripeAccountId={accountId.stripeAccountId}
            >
              <CheckoutForm />
            </CheckoutProvider>
          </aside>
        )}
      </div>
    </div>
  );
};

export default Page;
