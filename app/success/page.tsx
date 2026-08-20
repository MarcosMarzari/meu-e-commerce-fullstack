'use client';

import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';

export default function SuccessPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-slate-100">
      <div className="w-full max-w-md rounded-3xl border border-emerald-500/30 bg-slate-900 p-8 text-center shadow-2xl shadow-emerald-950/30">
        <CheckCircle2 className="mx-auto h-16 w-16 text-emerald-400" />
        <h1 className="mt-5 text-3xl font-bold text-white">Compra concluída!</h1>
        <p className="mt-3 text-sm text-slate-300">
          Sua compra foi registrada com sucesso. Em breve você receberá mais informações por e-mail.
        </p>

        <Link
          href="/"
          className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-emerald-500 px-4 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400"
        >
          Voltar para loja
        </Link>
      </div>
    </main>
  );
}
