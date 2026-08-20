import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Meu E-Commerce',
  description: 'Loja online com catálogo, carrinho e checkout.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">{children}</body>
    </html>
  );
}
