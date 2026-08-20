'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Percent, Plus, ShieldCheck, Sparkles, Star, Truck } from 'lucide-react';
import { fetchAllProducts, type Product } from '@/services/api';
import { useCart } from '@/store/useCart';
import { Navbar } from '@/components/Navbar';
import { CartSidebar } from '@/components/CartSidebar';
import { ShippingCalculator } from '@/components/ShippingCalculator';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('relevancia');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const addToCart = useCart((state) => state.addToCart);
  const toggleCart = useCart((state) => state.toggleCart);
  const cart = useCart((state) => state.cart);
  const isCartOpen = useCart((state) => state.isOpen);

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await fetchAllProducts();
        setProducts(data);
      } catch {
        setError('Não foi possível carregar os produtos. Tente novamente mais tarde.');
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  const categories = useMemo(
    () => ['all', ...Array.from(new Set(products.map((product) => product.category)))],
    [products]
  );

  const featuredProducts = useMemo(() => products.filter((product) => product.featured).slice(0, 4), [products]);

  const filteredProducts = useMemo(() => {
    const normalizedProducts = products.filter((product) => {
      const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    const sorted = [...normalizedProducts];

    switch (sortBy) {
      case 'menor-preco':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'maior-preco':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'melhor-avaliacao':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      default:
        sorted.sort((a, b) => (b.featured === a.featured ? 0 : b.featured ? 1 : -1) || b.rating - a.rating);
    }

    return sorted;
  }, [products, searchTerm, selectedCategory, sortBy]);

  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} onOpenCart={toggleCart} />

      <main className="mx-auto max-w-7xl px-4 py-6 md:px-6">
        <section className="mb-8 grid gap-5 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="overflow-hidden rounded-[28px] border border-indigo-500/20 bg-gradient-to-br from-indigo-600 via-violet-600 to-sky-500 p-6 shadow-2xl shadow-indigo-950/40 md:p-8">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-50">
              <Sparkles className="h-3.5 w-3.5" />
              Super ofertas
            </div>

            <h2 className="max-w-xl text-3xl font-black leading-tight text-white md:text-5xl">
              Mais de 1000 itens com entrega rápida e preço justo.
            </h2>
            <p className="mt-4 max-w-lg text-sm text-indigo-50/90 md:text-base">
              Encontre produtos modernos, tecnologia, moda e casa em uma loja pronta para comprar com confiança.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={toggleCart}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-700 transition hover:bg-indigo-50"
              >
                Ver carrinho
                <ArrowRight className="h-4 w-4" />
              </button>
              <Link
                href="#catalogo"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/15"
              >
                Explorar catálogo
              </Link>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="rounded-[24px] border border-slate-800 bg-slate-900 p-5">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm text-slate-400">Entrega média</p>
                <Truck className="h-5 w-5 text-emerald-400" />
              </div>
              <p className="text-3xl font-black text-white">24h</p>
              <p className="mt-2 text-sm text-slate-400">Em capital e regiões próximas.</p>
            </div>

            <div className="rounded-[24px] border border-slate-800 bg-slate-900 p-5">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm text-slate-400">Nota dos clientes</p>
                <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
              </div>
              <p className="text-3xl font-black text-white">4.8</p>
              <p className="mt-2 text-sm text-slate-400">Baseado em milhares de avaliações.</p>
            </div>
          </div>
        </section>

        <section className="mb-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
            <div className="mb-2 inline-flex rounded-xl bg-emerald-500/10 p-2 text-emerald-400">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="text-base font-semibold text-white">Compra segura</h3>
            <p className="mt-1 text-sm text-slate-400">Pagamento protegido e suporte humano.</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
            <div className="mb-2 inline-flex rounded-xl bg-violet-500/10 p-2 text-violet-400">
              <Truck className="h-5 w-5" />
            </div>
            <h3 className="text-base font-semibold text-white">Frete inteligente</h3>
            <p className="mt-1 text-sm text-slate-400">Consulta por CEP em segundos.</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
            <div className="mb-2 inline-flex rounded-xl bg-amber-500/10 p-2 text-amber-400">
              <Percent className="h-5 w-5" />
            </div>
            <h3 className="text-base font-semibold text-white">Ofertas diárias</h3>
            <p className="mt-1 text-sm text-slate-400">Mais de 1000 itens em promoção.</p>
          </div>
        </section>

        <ShippingCalculator subtotal={subtotal} />

        <section className="mb-8">
          <div className="mb-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-indigo-400">Destaques</p>
              <h3 className="mt-1 text-2xl font-bold text-white">Os mais procurados</h3>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {featuredProducts.map((product) => (
              <article key={product.id} className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
                <div className="relative h-40 w-full bg-slate-800">
                  <Image src={product.thumbnail} alt={product.title} fill sizes="25vw" className="object-cover" />
                </div>
                <div className="p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-400">{product.category}</p>
                  <h4 className="mt-2 text-sm font-semibold text-white line-clamp-2">{product.title}</h4>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-lg font-black text-emerald-400">R$ {product.price.toFixed(2)}</span>
                    <button
                      type="button"
                      onClick={() => addToCart(product)}
                      className="rounded-xl bg-indigo-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-indigo-500"
                    >
                      Comprar
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="catalogo" className="rounded-[28px] border border-slate-800 bg-slate-900/80 p-5 md:p-6">
          <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-indigo-400">Catálogo</p>
              <h3 className="mt-1 text-2xl font-bold text-white">Todos os produtos</h3>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-full px-3 py-2 text-xs font-semibold capitalize transition ${
                      selectedCategory === category
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-200 outline-none focus:border-indigo-500"
              >
                <option value="relevancia">Mais relevantes</option>
                <option value="menor-preco">Menor preço</option>
                <option value="maior-preco">Maior preço</option>
                <option value="melhor-avaliacao">Melhor avaliação</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="rounded-2xl border border-slate-800 bg-slate-950 p-12 text-center text-slate-400">
              Carregando catálogo com 1000 produtos...
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-6 text-red-200">{error}</div>
          ) : filteredProducts.length === 0 ? (
            <div className="rounded-2xl border border-slate-800 bg-slate-950 p-12 text-center text-slate-400">
              Nenhum produto encontrado para sua busca.
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <article key={product.id} className="flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 transition hover:-translate-y-1 hover:border-indigo-500/40 hover:shadow-lg hover:shadow-indigo-950/20">
                  <div className="relative h-56 w-full bg-slate-800">
                    <Image src={product.thumbnail} alt={product.title} fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover" />
                    {product.discount > 0 && (
                      <span className="absolute left-3 top-3 rounded-full bg-emerald-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white">
                        -{product.discount}%
                      </span>
                    )}
                    {product.freeShipping && (
                      <span className="absolute right-3 top-3 rounded-full bg-indigo-500/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white">
                        Frete grátis
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-400">{product.category}</span>
                      <span className="text-[10px] text-slate-400">{product.stock} em estoque</span>
                    </div>

                    <h3 className="mt-2 line-clamp-2 min-h-[42px] text-sm font-semibold text-slate-100">{product.title}</h3>

                    <div className="mt-3 flex items-center gap-1 text-xs text-amber-400">
                      <Star className="h-3.5 w-3.5 fill-current" />
                      <span>{product.rating}</span>
                      <span className="text-slate-500">({product.reviewCount})</span>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-xs text-slate-400 line-through">R$ {(product.price / (1 - product.discount / 100)).toFixed(2)}</p>
                        <p className="text-lg font-black text-emerald-400">R$ {product.price.toFixed(2)}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => addToCart(product)}
                        className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500"
                      >
                        <Plus className="h-4 w-4" />
                        Add
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <CartSidebar />
      {isCartOpen && <div className="pointer-events-none fixed inset-0 z-40 bg-slate-950/70" />}
    </div>
  );
}
