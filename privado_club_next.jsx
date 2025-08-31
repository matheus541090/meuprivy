NEXT.JS + TAILWIND PROJECT (GENÉRICO ESTILO PRIVACY)
// Copia os arquivos abaixo na MESMA estrutura. Roda com `npm run dev`.
// Depois, troca os links "LINK_DO_CHECKOUT" pelos seus (Hotmart, Kiwify, Stripe, etc).

// FILE: app/layout.tsx
export const metadata = {
  title: "PrivadoClub — Conteúdo exclusivo",
  description: "Assinatura de conteúdo exclusivo. 18+",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-br">
      <body className="bg-gray-950 text-gray-100 min-h-screen">{children}</body>
    </html>
  );
}

// FILE: app/page.tsx
"use client";
import { useState } from "react";
import AgeGate from "../components/AgeGate";
import Hero from "../components/Hero";
import Pricing from "../components/Pricing";
import Gallery from "../components/Gallery";
import FAQ from "../components/FAQ";

export default function Page() {
  const [verified, setVerified] = useState(false);
  return (
    <AgeGate verified={verified} onVerify={() => setVerified(true)}>
      <header className="p-6 flex justify-between items-center border-b border-gray-800">
        <h1 className="text-3xl font-extrabold">PrivadoClub</h1>
        <a
          href="https://LINK_DO_CHECKOUT/entrar"
          className="px-4 py-2 rounded-2xl bg-pink-600 hover:bg-pink-700"
        >
          Entrar
        </a>
      </header>

      <main>
        <Hero />
        <Pricing />
        <Gallery />
        <FAQ />
      </main>

      <footer className="p-6 text-center border-t border-gray-800 text-gray-500">
        © {new Date().getFullYear()} PrivadoClub — 18+. Todos os direitos reservados.
      </footer>
    </AgeGate>
  );
}

// FILE: components/AgeGate.tsx
"use client";
export default function AgeGate({
  verified,
  onVerify,
  children,
}: {
  verified: boolean;
  onVerify: () => void;
  children: React.ReactNode;
}) {
  if (verified) return <>{children}</>;
  return (
    <div className="flex h-screen w-screen items-center justify-center bg-black text-white">
      <div className="text-center space-y-4 p-8">
        <h1 className="text-2xl font-bold">🔞 Confirmação de Idade</h1>
        <p>Você tem 18 anos ou mais?</p>
        <div className="flex justify-center gap-4">
          <button
            onClick={onVerify}
            className="px-6 py-3 rounded-2xl bg-pink-600 hover:bg-pink-700"
          >
            Sim, entrar
          </button>
          <button
            onClick={() => (window.location.href = "https://google.com")}
            className="px-6 py-3 rounded-2xl bg-gray-700 hover:bg-gray-600"
          >
            Não
          </button>
        </div>
      </div>
    </div>
  );
}

// FILE: components/Hero.tsx
export default function Hero() {
  return (
    <section className="text-center py-16 px-6">
      <h2 className="text-4xl md:text-5xl font-bold mb-4">
        Conteúdo exclusivo da modelo <span className="text-pink-500">Ana Lux</span>
      </h2>
      <p className="text-lg text-gray-400 mb-6">
        Assine e tenha acesso imediato às fotos e vídeos privados.
      </p>
      <a
        href="https://LINK_DO_CHECKOUT/assinar"
        className="inline-block text-lg px-6 py-3 rounded-2xl bg-pink-600 hover:bg-pink-700"
      >
        Quero Assinar Agora
      </a>
    </section>
  );
}

// FILE: components/Pricing.tsx
const plans = [
  { title: "Básico", price: "R$ 29/mês", perks: ["Fotos exclusivas", "Acesso privado"], link: "https://LINK_DO_CHECKOUT/basico" },
  { title: "Premium", price: "R$ 59/mês", perks: ["Fotos + vídeos", "Conteúdo semanal", "Acesso ao chat"], link: "https://LINK_DO_CHECKOUT/premium" },
  { title: "VIP", price: "R$ 99/mês", perks: ["Conteúdo diário", "Mensagens privadas", "Brindes especiais"], link: "https://LINK_DO_CHECKOUT/vip" },
];

export default function Pricing() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6 py-12">
      {plans.map((plan) => (
        <div key={plan.title} className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-4 shadow">
          <h3 className="text-2xl font-bold text-pink-400">{plan.title}</h3>
          <p className="text-xl font-semibold">{plan.price}</p>
          <ul className="text-gray-300 list-disc list-inside space-y-1">
            {plan.perks.map((perk) => (
              <li key={perk}>{perk}</li>
            ))}
          </ul>
          <a
            href={plan.link}
            target="_blank"
            className="w-full block text-center rounded-2xl bg-pink-600 hover:bg-pink-700 py-3"
          >
            Assinar
          </a>
        </div>
      ))}
    </section>
  );
}

// FILE: components/Gallery.tsx
export default function Gallery() {
  return (
    <section className="px-6 py-12">
      <h3 className="text-2xl font-bold mb-4">Prévia</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((img) => (
          <div key={img} className="aspect-square bg-gray-800 rounded-2xl flex items-center justify-center">
            <span className="text-gray-500">Imagem {img}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

// FILE: components/FAQ.tsx
export default function FAQ() {
  return (
    <section className="px-6 py-12 bg-gray-900">
      <h3 className="text-2xl font-bold mb-6">Perguntas Frequentes</h3>
      <div className="space-y-6">
        <div>
          <h4 className="font-semibold">Como funciona a assinatura?</h4>
          <p className="text-gray-400">Escolha um plano, pague no checkout e receba acesso ao conteúdo exclusivo.</p>
        </div>
        <div>
          <h4 className="font-semibold">Posso cancelar quando quiser?</h4>
          <p className="text-gray-400">Sim, o cancelamento é simples e pode ser feito a qualquer momento.</p>
        </div>
        <div>
          <h4 className="font-semibold">Quais formas de pagamento?</h4>
          <p className="text-gray-400">Cartão, Pix ou boleto — depende do provedor do checkout que você usar.</p>
        </div>
      </div>
    </section>
  );
}

// FILE: app/globals.css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  color-scheme: dark;
}

// FILE: tailwind.config.ts
import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./pages/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  theme: { extend: {} },
  plugins: [],
};
export default config;

// FILE: postcss.config.js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};

// FILE: next.config.ts
import type { NextConfig } from "next";
const nextConfig: NextConfig = { reactStrictMode: true };
export default nextConfig;

// FILE: README_LEGO.txt
PASSO A PASSO RÁPIDO (LEGO):
1) Instala Node.js (LTS).
2) npx create-next-app@latest privadoclub --ts --tailwind --eslint --app
3) Entra na pasta: `cd privadoclub`
4) Substitui os arquivos gerados pelos arquivos deste canvas (mantém a estrutura). 
5) `npm run dev` e abre http://localhost:3000
6) Troca todos os `LINK_DO_CHECKOUT` pelos seus links reais (Hotmart/Kiwify/Stripe).
7) Deploy na Vercel: `npm i -g vercel && vercel` ou conecta o repositório GitHub na Vercel.
8) Domínio: aponta na Vercel ➝ configura DNS (A/ALIAS/CNAME). 

NOTAS:
- Não use marca/conteúdo de terceiros sem direito. Faça tudo genérico.
- Conteúdo adulto: inclua Termos, Política de Privacidade e verificação 18+.
