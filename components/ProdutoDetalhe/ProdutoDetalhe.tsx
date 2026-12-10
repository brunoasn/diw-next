// components/ProdutoDetalhe/ProdutoDetalhe.tsx
// Lab 11: todos os detalhes de um produto, incluindo descrição e rating.

import Image from "next/image";
import { Product } from "@/models/interfaces";
import { urlImagem } from "@/lib/api";

interface ProdutoDetalheProps {
  produto: Product;
}

export default function ProdutoDetalhe({ produto }: ProdutoDetalheProps) {
  return (
    <article className="bg-white p-6 rounded-xl flex flex-col items-center gap-2">
      <h2 className="text-2xl">{produto.title}</h2>
      <Image src={urlImagem(produto.image)} alt={produto.title} width={250} height={250} />
      <p>{produto.description}</p>
      <p>Categoria: {produto.category}</p>
      <p className="text-xl font-bold">{Number(produto.price).toFixed(2)} €</p>
      {/* "?." (optional chaining): não dá erro se o produto não tiver rating */}
      <p>
        Rating: ⭐ {produto.rating?.rate} ({produto.rating?.count} avaliações)
      </p>
    </article>
  );
}
