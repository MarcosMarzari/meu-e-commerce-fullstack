'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, MapPin, ShoppingBag, Truck } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { calculateShipping } from '@/services/api';
import { useCart } from '@/store/useCart';

export default function CartPage() {
  const router = useRouter();
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();
  const [cep, setCep] = useState('01000-000');
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const subtotal = useMemo(() => cart.reduce((total, item) => total + item.price * item.quantity, 0), [cart]);
  const shipping = calculateShipping(cep, subtotal);
  const total = subtotal + (shipping.free ? 0 : shipping.fee);

  async function handleCheckout() {
    if (!cart.length) return;

    setIsCheckingOut(true);

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cartItems: cart,
          shipping: shipping.free ? undefined : { fee: shipping.fee, label: shipping.label },
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Erro ao iniciar o checkout.');
      }

      clearCart();
      if (data.url) {
        window.location.assign(data.url);
        return;
      }

      router.push(`/success?session_id=${data.id}`);
    } catch (error) {
      console.error(error);
      alert(error instanceof Error ? error.message : 'Não foi possível finalizar a compra.');
    } finally {
      setIsCheckingOut(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-100 md:px-6">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="mb-6 inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white">
          <ArrowLeft className="h-4 w-4" />
          Continuar comprando
        </Link>

        <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="rounded-[28px] border border-slate-800 bg-slate-900 p-6">
            <div className="mb-6 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <ShoppingBag className="h-6 w-6 text-indigo-400" />
                <h1 className="text-2xl font-bold text-white">Carrinho</h1>
              </div>
              {cart.length > 0 && (
                <button type="button" onClick={clearCart} className="text-sm text-slate-300 hover:text-red-400">
                  Limpar carrinho
                </button>
              )}
            </div>

            {cart.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-950/30 p-10 text-center text-slate-400">
                Seu carrinho está vazio.
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={item.id} className="flex flex-col gap-4 rounded-2xl border border-slate-800 bg-slate-950 p-4 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-center gap-4">
                      <div className="relative h-20 w-20 overflow-hidden rounded-xl bg-slate-800">
                        <Image src={item.thumbnail} alt={item.title} fill sizes="80px" className="object-cover" />
                      </div>
                      <div>
                        <p className="font-medium text-white">{item.title}</p>
                        <p className="mt-1 text-sm text-emerald-400">R$ {item.price.toFixed(2)}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 md:justify-end">
                      <div className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-900 px-2 py-1">
                        <button type="button" onClick={() => updateQuantity(item.id, -1)} className="px-2 py-1 text-slate-200">-</button>
                        <span className="min-w-6 text-center text-sm text-white">{item.quantity}</span>
                        <button type="button" onClick={() => updateQuantity(item.id, 1)} className="px-2 py-1 text-slate-200">+</button>
                      </div>

                      <button type="button" onClick={() => removeFromCart(item.id)} className="text-sm text-red-400 hover:text-red-300">
                        Remover
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <aside className="rounded-[28px] border border-slate-800 bg-slate-900 p-6">
            <div className="mb-4 flex items-center gap-3">
              <MapPin className="h-5 w-5 text-indigo-400" />
              <h2 className="text-lg font-semibold text-white">Frete</h2>
            </div>

            <label className="block">
              <span className="mb-2 block text-sm text-slate-400">CEP</span>
              <input
                value={cep}
                onChange={(event) => setCep(event.target.value)}
                placeholder="01000-000"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm text-white outline-none focus:border-indigo-500"
              />
            </label>

            <div className="mt-5 rounded-2xl border border-slate-800 bg-slate-950 p-4">
              <div className="flex items-center justify-between text-sm text-slate-400">
                <span>Entrega</span>
                <span className="inline-flex items-center gap-2 text-emerald-400">
                  <Truck className="h-4 w-4" />
                  {shipping.free ? 'Frete grátis' : shipping.label}
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between text-sm text-slate-300">
                <span>Prazo</span>
                <span>{shipping.eta}</span>
              </div>
              <div className="mt-3 flex items-center justify-between text-sm text-slate-300">
                <span>Frete</span>
                <span className="font-semibold text-white">R$ {shipping.free ? '0,00' : shipping.fee.toFixed(2)}</span>
              </div>
            </div>

            <div className="mt-6 space-y-3 text-sm text-slate-300">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span>R$ {subtotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Frete</span>
                <span>{shipping.free ? 'Grátis' : `R$ ${shipping.fee.toFixed(2)}`}</span>
              </div>
              <div className="flex items-center justify-between border-t border-slate-700 pt-3 text-lg font-bold text-white">
                <span>Total</span>
                <span className="text-emerald-400">R$ {total.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              disabled={!cart.length || isCheckingOut}
              className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isCheckingOut ? 'Processando...' : 'Finalizar compra'}
            </button>
          </aside>
        </div>
      </div>
    </main>
  );
}
