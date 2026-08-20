import { NextResponse } from 'next/server';
import Stripe from 'stripe';

interface CartItem {
  id: number;
  title: string;
  thumbnail: string;
  price: number;
  quantity: number;
}

interface ShippingLine {
  fee: number;
  label: string;
}

export async function POST(req: Request) {
  const secretKey = process.env.STRIPE_SECRET_KEY;

  if (!secretKey) {
    return NextResponse.json(
      { error: 'Stripe não está configurado. Defina STRIPE_SECRET_KEY.' },
      { status: 500 }
    );
  }

  const stripe = new Stripe(secretKey);
  const { cartItems, shipping } = (await req.json()) as { cartItems: CartItem[]; shipping?: ShippingLine };

  if (!Array.isArray(cartItems) || cartItems.length === 0) {
    return NextResponse.json({ error: 'Carrinho vazio.' }, { status: 400 });
  }

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: [
      ...cartItems.map((item) => ({
      price_data: {
        currency: 'brl',
        product_data: { name: item.title, images: [item.thumbnail] },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
      })),
      ...(shipping && shipping.fee > 0
        ? [{
            price_data: {
              currency: 'brl' as const,
              product_data: { name: shipping.label },
              unit_amount: Math.round(shipping.fee * 100),
            },
            quantity: 1,
          }]
        : []),
    ],
    mode: 'payment',
    success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/cart`,
    metadata: {
      source: 'meu-ecommerce-app',
    },
  });

  return NextResponse.json({ id: session.id, url: session.url });
}