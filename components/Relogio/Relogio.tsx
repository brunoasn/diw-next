// components/Relogio/Relogio.tsx
// Lab 10: mostra as horas, atualizadas todos os segundos (slide 38 da aula 11).
"use client";

import { useEffect, useState } from "react";

export default function Relogio() {
  //
  // A. Gestão de Estados
  const [hora, setHora] = useState("");

  //
  // F. Efeitos
  // Quando o componente aparece: cria um temporizador (setInterval)
  // que atualiza a hora a cada 1000 ms (1 segundo).
  useEffect(() => {
    setHora(new Date().toLocaleTimeString()); // mostra logo, sem esperar 1 s
    const id = setInterval(() => {
      setHora(new Date().toLocaleTimeString());
    }, 1000);

    // cleanup: quando o componente desaparece, pára o temporizador
    return () => clearInterval(id);
  }, []); // [] vazio → só corre depois da primeira renderização

  //
  // G. Renderização
  return <p>🕒 {hora}</p>;
}
