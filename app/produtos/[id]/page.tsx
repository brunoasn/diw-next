// app/produtos/[id]/page.tsx → rota dinâmica "/produtos/1", "/produtos/7", ...
"use client";

import Link from "next/link";
import useSWR from "swr";
import { useParams } from "next/navigation";
import { Product } from "@/models/interfaces";
import { URL_API, fetcher } from "@/lib/api";
import ProdutoDetalhe from "@/components/ProdutoDetalhe/ProdutoDetalhe";

export default function ProdutoPage() {
  // useParams lê o [id] do URL. Ex.: /produtos/7 → { id: '7' }
  const params = useParams<{ id: string }>();

  //
  // B. Fetch de dados: endpoint /products/{id} da API
  const { data, error, isLoading } = useSWR<Product>(
    `${URL_API}/products/${params.id}`,
    fetcher
  );

  //
  // G. Renderização condicional: erro, a carregar, sem dados, ou o produto
  if (error) return <p>Erro ao carregar o produto.</p>;
  if (isLoading) return <p>A carregar...</p>;
  if (!data) return <p>Produto inexistente.</p>;

  return (
    <>
      <ProdutoDetalhe produto={data} />
      {/* Botão para voltar à lista de produtos */}
      <Link
        href="/produtos"
        className="inline-block mt-4 bg-gray-700 text-white px-4 py-2 rounded"
      >
        ← Voltar aos produtos
      </Link>
    </>
  );
}
