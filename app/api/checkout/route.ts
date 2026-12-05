import { NextResponse } from "next/server";
import Stripe from "stripe";
import { requestOrigin } from "@/lib/request-origin";

/**
 * Floor of the published illustrative annual band (USD 15,000–40,000).
 * Test mode only. This is not a recorded customer.
 */
const ANNUAL_FLOOR_CENTS = 1_500_000;

export async function POST(request: Request) {
  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret) {
    return NextResponse.json({ error: "unconfigured" }, { status: 503 });
  }
  if (!secret.startsWith("sk_test_")) {
    return NextResponse.json({ error: "test-mode-only" }, { status: 400 });
  }

  const origin = requestOrigin(request);
  const stripe = new Stripe(secret);

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "usd",
            unit_amount: ANNUAL_FLOOR_CENTS,
            recurring: { interval: "year" },
            product_data: {
              name: "MedCode annual license (illustrative, test mode)",
              description:
                "Floor of the published USD 15,000–40,000 per year band. Stripe test mode. Not a live charge.",
            },
          },
        },
      ],
      success_url: `${origin}/billing/success`,
      cancel_url: `${origin}/billing/cancel`,
    });
    if (!session.url) {
      return NextResponse.json({ error: "no-url" }, { status: 502 });
    }
    return NextResponse.json({ url: session.url });
  } catch {
    return NextResponse.json({ error: "stripe" }, { status: 502 });
  }
}
