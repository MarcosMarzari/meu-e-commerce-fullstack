'use client';

import Image from 'next/image';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useCart } from '@/store/useCart';

export function CartSidebar() {
  const router = useRouter();
  const { cart, isOpen, toggleCart, removeFromCart, updateQuantity, clearCart } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  async function handleCheckout() {
    if (!cart.length) return;

    setIsCheckingOut(true);

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cartItems: cart }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Erro ao iniciar o checkout.');
      }

      if (data.url) {
        clearCart();
        window.location.href = data.url;
        return;
      }

      clearCart();
      router.push(`/success?session_id=${data.id}`);
    } catch (error) {
      console.error(error);
      alert(error instanceof Error ? error.message : 'Não foi possível finalizar a compra.');
    } finally {
      setIsCheckingOut(false);
    }
  }

  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Fechar carrinho"
          onClick={toggleCart}
          className="fixed inset-0 z-40 bg-slate-950/70"
        />
      )}

      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-slate-800 bg-slate-950 shadow-2xl transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <div className="flex items-center gap-2 text-white">
            <ShoppingBag className="h-5 w-5 text-indigo-400" />
            <h2 className="text-lg font-semibold">Carrinho</h2>
          </div>

          <button type="button" onClick={toggleCart} className="rounded-lg p-2 text-slate-300 hover:bg-slate-800">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center text-slate-400">
              <ShoppingBag className="mb-3 h-12 w-12 text-slate-600" />
              <p className="text-lg font-medium text-white">Seu carrinho está vazio</p>
              <p className="mt-1 text-sm">Adicione alguns produtos para continuar.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="rounded-2xl border border-slate-800 bg-slate-900 p-3">
                  <div className="flex gap-3">
                    <div className="relative h-20 w-20 overflow-hidden rounded-xl bg-slate-800">
                      <Image
                        src={item.thumbnail}
                        alt={item.title}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-medium text-white line-clamp-2">{item.title}</p>
                          <p className="mt-1 text-sm text-emerald-400">R$ {item.price.toFixed(2)}</p>
                        </div>
                        <button type="button" onClick={() => removeFromCart(item.id)} className="text-slate-400 hover:text-red-400">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, -1)}
                            className="p-2 text-slate-200 hover:text-white"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="min-w-6 text-center text-sm font-medium text-white">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, 1)}
                            className="p-2 text-slate-200 hover:text-white"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>

                        <p className="text-sm font-semibold text-white">R$ {(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-slate-800 bg-slate-950 p-5">
            <div className="mb-4 flex items-center justify-between text-sm text-slate-300">
              <span>Subtotal</span>
              <span className="text-lg font-semibold text-white">R$ {subtotal.toFixed(2)}</span>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className="w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isCheckingOut ? 'Processando...' : 'Finalizar compra'}
              </button>
              <button
                type="button"
                onClick={clearCart}
                className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-800"
              >
                Limpar carrinho
              </button>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
