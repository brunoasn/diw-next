// components/Like/Like.tsx
// Lab 9: botão de likes com useState, useEffect e localStorage.
// 'use client' é obrigatório porque usamos hooks (só funcionam no browser).
"use client";

import { useEffect, useState } from "react";

// Props: o "nome" distingue cada botão no localStorage,
// para cada botão ter a sua própria contagem.
interface LikeProps {
  nome: string;
}

export default function Like({ nome }: LikeProps) {
  //
  // A. Gestão de Estados
  const [likes, setLikes] = useState(0);
  const [carregado, setCarregado] = useState(false); // já lemos o localStorage?

  //
  // F. Efeitos
  // 1) Depois da primeira renderização: ler o valor guardado.
  //    (O localStorage só existe no browser, por isso lemos dentro do useEffect.)
  useEffect(() => {
    const guardado = localStorage.getItem(`likes-${nome}`);
    if (guardado) setLikes(parseInt(guardado));
    setCarregado(true);
  }, [nome]);

  // 2) Sempre que "likes" muda: escrever na consola e guardar no localStorage.
  useEffect(() => {
    console.log(`Likes de ${nome}: ${likes}`);
    if (carregado) localStorage.setItem(`likes-${nome}`, `${likes}`);
  }, [likes, nome, carregado]);

  //
  // G. Renderização
  return (
    <button
      onClick={() => setLikes(likes + 1)}
      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
    >
      👍 {likes} likes
    </button>
  );
}
