// components/ProdutoCard/ProdutoCard.tsx
// Lab 11: card de um produto (sem descrição nem rating: isso fica no ProdutoDetalhe).

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/models/interfaces";
import { urlImagem } from "@/lib/api";

// Props:
// - produto: os dados do produto (interface Product)
// - textoBotao + aoClicarBotao: o botão muda conforme o sítio onde o card aparece
//   (na lista é "+ Adicionar ao cesto", no cesto é "Remover").
//   Passar uma função em props = slides 27-28 da aula 11.
// - aoClicarImagem: opcional ("?"); abre a janela modal com os detalhes
interface ProdutoCardProps {
  produto: Product;
  textoBotao: string;
  aoClicarBotao: () => void;
  aoClicarImagem?: () => void;
}

export default function ProdutoCard({
  produto,
  textoBotao,
  aoClicarBotao,
  aoClicarImagem,
}: ProdutoCardProps) {
  return (
    <article className="bg-white p-4 rounded-lg shadow-md w-56 flex flex-col items-center gap-2">
      <h3 className="font-bold text-center">{produto.title}</h3>

      <Image
        src={urlImagem(produto.image)}
        alt={produto.title}
        width={150}
        height={150}
        onClick={aoClicarImagem}
        className="cursor-pointer"
      />

      <p className="text-lg">{Number(produto.price).toFixed(2)} €</p>

      <button
        onClick={aoClicarBotao}
        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
      >
        {textoBotao}
      </button>

      {/* "+info" abre a página do produto: rota dinâmica /produtos/[id] */}
      <Link href={`/produtos/${produto.id}`} className="text-blue-700 underline">
        +info
      </Link>
    </article>
  );
}
