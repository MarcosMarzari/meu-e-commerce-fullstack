import { NextResponse } from 'next/server';
import Stripe from 'stripe';

interface CartItem {
  title: string;
  thumbnail: string;
  price: number;
  quantity: number;
}

const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY)
  : null;

export async function POST(req: Request) {
  if (!stripe) {
    return NextResponse.json(
      { error: 'Stripe não está configurado. Defina STRIPE_SECRET_KEY.' },
      { status: 500 }
    );
  }

  const { cartItems } = (await req.json()) as { cartItems: CartItem[] };
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: cartItems.map((item) => ({
      price_data: {
        currency: 'brl',
        product_data: { name: item.title, images: [item.thumbnail] },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    })),
    mode: 'payment',
    success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/success`,
    cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/cart`,
  });
  return NextResponse.json({ id: session.id });
}