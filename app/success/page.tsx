'use client';

import Link from 'next/link';
import { CheckCircle2, ShoppingBag } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function SuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-slate-100">
      <div className="w-full max-w-md rounded-3xl border border-emerald-500/30 bg-slate-900 p-8 text-center shadow-2xl shadow-emerald-950/30">
        <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
          <CheckCircle2 className="h-10 w-10" />
        </div>
        <h1 className="text-3xl font-bold text-white">Compra concluída!</h1>
        <p className="mt-3 text-sm text-slate-300">
          Sua compra foi registrada com sucesso. {sessionId ? `Código da sessão: ${sessionId}` : 'Em breve você receberá mais informações.'}
        </p>

        <div className="mt-6 rounded-2xl border border-slate-700 bg-slate-950 p-4 text-left">
          <div className="flex items-center gap-3 text-slate-300">
            <ShoppingBag className="h-5 w-5 text-indigo-400" />
            <span className="text-sm font-medium">Pagamento confirmado</span>
          </div>
          <p className="mt-2 text-xs text-slate-400">Você pode acompanhar o pedido e continuar comprando quando quiser.</p>
        </div>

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

export default function SuccessPage() {
  return (
    <Suspense fallback={<main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-slate-100"><div className="text-slate-300">Carregando...</div></main>}>
      <SuccessContent />
    </Suspense>
  );
}
