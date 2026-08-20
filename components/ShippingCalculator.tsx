'use client';

import { MapPin, Truck } from 'lucide-react';
import { useState } from 'react';
import { calculateShipping } from '@/services/api';

interface ShippingCalculatorProps {
  subtotal: number;
}

export function ShippingCalculator({ subtotal }: ShippingCalculatorProps) {
  const [cep, setCep] = useState('01000-000');
  const quote = calculateShipping(cep, subtotal);

  return (
    <section className="mb-8 rounded-[28px] border border-slate-800 bg-slate-900 p-5 md:p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400">
            <MapPin className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-indigo-400">Entrega</p>
            <h3 className="text-xl font-bold text-white">Calcular frete</h3>
          </div>
        </div>

        <div className="flex w-full max-w-md items-center gap-3">
          <input
            value={cep}
            onChange={(event) => setCep(event.target.value)}
            placeholder="Digite seu CEP"
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
          <p className="text-sm text-slate-400">Status</p>
          <p className="mt-2 text-lg font-bold text-white">{quote.free ? 'Frete grátis' : quote.label}</p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
          <p className="text-sm text-slate-400">Prazo</p>
          <p className="mt-2 text-lg font-bold text-white">{quote.eta}</p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <Truck className="h-4 w-4 text-emerald-400" />
            Valor
          </div>
          <p className="mt-2 text-lg font-bold text-white">R$ {quote.free ? '0,00' : quote.fee.toFixed(2)}</p>
        </div>
      </div>
    </section>
  );
}
