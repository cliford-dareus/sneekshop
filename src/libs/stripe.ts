import Stripe from "stripe";

const secret = process.env.STRIPE_SECRET_KEY || "sk_test_mock_key_for_ai_studio";

export const stripe = new Stripe(secret, {
    apiVersion: "2023-08-16",
    typescript: true,
});
