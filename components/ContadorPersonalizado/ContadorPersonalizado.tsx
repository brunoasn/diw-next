// components/ContadorPersonalizado/ContadorPersonalizado.tsx
// Lab 10 ("Contador de Likes de Tecnologias"):
// botão que mostra no próprio botão os likes, guardados no localStorage por "title".
"use client";

import { useEffect, useState } from "react";

interface ContadorPersonalizadoProps {
  title: string;
}

export default function ContadorPersonalizado({ title }: ContadorPersonalizadoProps) {
  //
  // A. Gestão de Estados
  const [likes, setLikes] = useState(0);
  const [carregado, setCarregado] = useState(false);

  //
  // F. Efeitos
  // Ler do localStorage o valor guardado para este title (só no browser)
  useEffect(() => {
    const guardado = localStorage.getItem(`likes-tecnologia-${title}`);
    if (guardado) setLikes(parseInt(guardado));
    setCarregado(true);
  }, [title]);

  // Guardar sempre que os likes mudam
  useEffect(() => {
    if (carregado) localStorage.setItem(`likes-tecnologia-${title}`, `${likes}`);
  }, [likes, title, carregado]);

  //
  // G. Renderização: a contagem aparece dentro do botão
  return (
    <button
      onClick={() => setLikes(likes + 1)}
      className="bg-pink-500 hover:bg-pink-600 text-white px-3 py-1 rounded mt-2"
    >
      ❤️ {likes}
    </button>
  );
}
