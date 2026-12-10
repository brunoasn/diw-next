// app/caracteristicas/page.tsx → rota "/caracteristicas"
// 'use client' porque há um evento (onClick) e um estado (useState).
"use client";

import { useState } from "react";

export default function CaracteristicasPage() {
  const caracteristicas = [
    "JSX, sintaxe que mistura HTML e JS.",
    "Componentes, funções que retornam JSX.",
    "Componentes Reutilizáveis e Modulares.",
    "Roteamento Automático e APIs.",
    "Hooks: useState, useEffect e useSWR.",
    "Renderização Rápida e SEO Friendly.",
    "TypeScript Seguro e Escalável.",
    "Comunidade Ativa e Popularidade.",
  ];

  //
  // A. Gestão de Estados
  // Evento a meu gosto: clicar numa característica seleciona-a.
  const [selecionada, setSelecionada] = useState("");

  //
  // G. Renderização
  return (
    <>
      <h2>Características do React e Next.js</h2>

      {/* .map() cria um <li> para cada texto; key é obrigatório em listas */}
      <ul>
        {caracteristicas.map((caracteristica, i) => (
          <li
            key={i}
            onClick={() => setSelecionada(caracteristica)}
            className="cursor-pointer hover:text-blue-700"
          >
            {caracteristica}
          </li>
        ))}
      </ul>

      {/* && → só mostra o parágrafo se houver uma selecionada */}
      {selecionada && <p>Escolheste: <strong>{selecionada}</strong></p>}
    </>
  );
}
