# Meu E-Commerce

Loja moderna com catálogo de 1000 produtos, busca, carrinho, cálculo de frete por CEP e checkout com Stripe.

## Tecnologias

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Zustand
- Stripe

## Como rodar

1. Instale as dependências:

```bash
npm install
```

2. Crie um arquivo `.env.local` com base no `.env.example`:

```bash
STRIPE_SECRET_KEY=sk_test_sua_chave
NEXT_PUBLIC_BASE_URL=http://localhost:3000
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_sua_chave
```

3. Inicie o projeto:

```bash
npm run dev
```

4. Abra no navegador:

```bash
http://localhost:3000
```

## Deploy no Vercel

1. Faça push do projeto para o GitHub.
2. Conecte o repositório no Vercel.
3. Configure as variáveis de ambiente:
   - STRIPE_SECRET_KEY
   - NEXT_PUBLIC_BASE_URL
   - NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
4. Faça o deploy.

## Observação

O checkout real usa Stripe. Para funcionar em produção, você precisa configurar sua chave secreta do Stripe e a URL pública correta do projeto.
