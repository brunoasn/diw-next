// app/categorias/[nome]/page.tsx → rota dinâmica "/categorias/T-shirts", ...
// Lab 10: mostra só os produtos de uma categoria.
"use client";

import Link from "next/link";
import useSWR from "swr";
import { useParams, useRouter } from "next/navigation";
import { Product } from "@/models/interfaces";
import { URL_API, fetcher } from "@/lib/api";
import ProdutoCard from "@/components/ProdutoCard/ProdutoCard";

export default function CategoriaPage() {
  // Nome da categoria vem do URL. decodeURIComponent desfaz o encode (%20 → espaço)
  const params = useParams<{ nome: string }>();
  const nome = decodeURIComponent(params.nome);

  // useRouter permite navegar para outra rota com router.push (slide 66 da aula 13).
  // Nota: no App Router importa-se de "next/navigation" (o slide mostra "next/router",
  // que é do sistema antigo de páginas e aqui dava erro).
  const router = useRouter();

  //
  // B. Fetch de dados: todos os produtos
  const { data, error, isLoading } = useSWR<Product[]>(`${URL_API}/products`, fetcher);

  //
  // G. Renderização
  if (error) return <p>Erro ao carregar os produtos.</p>;
  if (isLoading) return <p>A carregar...</p>;
  if (!data) return <p>Sem produtos.</p>;

  //
  // C. Transformação de dados: filter guarda só os produtos desta categoria
  const produtos = data.filter((produto) => produto.category === nome);

  return (
    <>
      <h2>Categoria: {nome}</h2>
      <Link href="/categorias" className="text-blue-700 underline">
        ← Voltar às categorias
      </Link>

      {produtos.length === 0 && <p>Não há produtos nesta categoria.</p>}

      <section className="flex flex-wrap gap-4 justify-center mt-4">
        {produtos.map((produto) => (
          <ProdutoCard
            key={produto.id}
            produto={produto}
            textoBotao="Ver na loja"
            aoClicarBotao={() => router.push("/produtos")}
          />
        ))}
      </section>
    </>
  );
}
