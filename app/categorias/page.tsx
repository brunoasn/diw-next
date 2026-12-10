// app/categorias/page.tsx → rota "/categorias"
// Lab 10 (Obter dados): lista as categorias da DEISI Shop.
"use client";

import Image from "next/image";
import Link from "next/link";
import useSWR from "swr";
import { Categoria } from "@/models/interfaces";
import { URL_API, fetcher, urlImagem } from "@/lib/api";

export default function CategoriasPage() {
  //
  // B. Fetch de dados: endpoint /categories
  const { data, error, isLoading } = useSWR<(string | Categoria)[]>(
    `${URL_API}/categories`,
    fetcher
  );

  //
  // G. Renderização
  if (error) return <p>Erro ao carregar as categorias.</p>;
  if (isLoading) return <p>A carregar...</p>;
  if (!data) return <p>Sem categorias.</p>;

  return (
    <>
      <h2>Categorias</h2>
      <section className="flex flex-wrap gap-4 justify-center mt-4">
        {data.map((categoria) => {
          // A categoria pode vir como texto ou como objeto (como no teu Lab 8)
          const nome = typeof categoria === "string" ? categoria : categoria.name;
          const imagem = typeof categoria === "string" ? undefined : categoria.image;

          return (
            // encodeURIComponent: põe o nome em formato seguro para URL (ex.: espaços → %20)
            <Link
              key={nome}
              href={`/categorias/${encodeURIComponent(nome)}`}
              className="bg-white p-4 rounded-lg shadow-md w-44 flex flex-col items-center"
            >
              {imagem && <Image src={urlImagem(imagem)} alt={nome} width={80} height={80} />}
              <h3 className="font-bold mt-2">{nome}</h3>
            </Link>
          );
        })}
      </section>
    </>
  );
}
