// app/layout.tsx
// A "moldura" da aplicação: header, main e footer aparecem em TODAS as páginas.
// A página da rota atual entra no sítio de {children}.

import type { Metadata } from "next";
import Link from "next/link";
import Relogio from "@/components/Relogio/Relogio";
import "./globals.css";

export const metadata: Metadata = {
  title: "React & Next.js",
  description: "Labs 9, 10 e 11 de DIW",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // Lab 9: data atual, para mostrar o ano no footer
  const data = new Date();

  return (
    <html lang="en">
      <body className="flex flex-col justify-start gap-4 p-20 items-center min-h-screen">
        <header className="flex flex-col items-center">
          <h1>React & Next.js</h1>

          {/* Menu de navegação: <nav> + <ul>, cada link com <Link> do Next */}
          <nav>
            <ul className="flex flex-wrap gap-4 list-none m-0">
              <li><Link href="/">Início</Link></li>
              <li><Link href="/sobre">Sobre</Link></li>
              <li><Link href="/caracteristicas">Características</Link></li>
              <li><Link href="/tecnologias">Tecnologias</Link></li>
              <li><Link href="/contador">Contador</Link></li>
              <li><Link href="/input">Input</Link></li>
              <li><Link href="/produtos">Produtos</Link></li>
              <li><Link href="/categorias">Categorias</Link></li>
            </ul>
          </nav>
        </header>

        {/* max-w-5xl em vez de max-w-2xl do enunciado, para a loja caber */}
        <main className="bg-blue-200 p-5 rounded-2xl w-full max-w-5xl min-h-[70vh]">
          {children}
        </main>

        <footer className="flex flex-col items-center">
          <p>DIW {data.getFullYear()}</p>
          {/* Lab 10: relógio no footer */}
          <Relogio />
        </footer>
      </body>
    </html>
  );
}
