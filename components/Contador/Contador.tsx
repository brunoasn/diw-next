// components/Contador/Contador.tsx
// Lab 10: contador com +, -, reset, limite [0-10], cores, histórico e localStorage.
"use client";

import { useEffect, useState } from "react";

export default function Contador() {
  //
  // A. Gestão de Estados
  const [count, setCount] = useState(0);
  const [historico, setHistorico] = useState<number[]>([]); // valores por onde passou
  const [carregado, setCarregado] = useState(false);

  //
  // D. Funções utilitárias
  // Escolhe a cor conforme o valor: 0-3 vermelho, 4-7 amarelo, 8-10 verde
  function corDoNumero(valor: number) {
    if (valor <= 3) return "text-red-600";
    if (valor <= 7) return "text-yellow-500";
    return "text-green-600";
  }

  // Muda o contador e acrescenta o novo valor ao histórico
  function mudarValor(novoValor: number) {
    setCount(novoValor);
    setHistorico([...historico, novoValor]); // [...lista, x] = nova lista com x no fim
  }

  //
  // E. Handlers (interação do utilizador)
  function incrementar() {
    if (count < 10) mudarValor(count + 1); // limite máximo 10
  }

  function decrementar() {
    if (count > 0) mudarValor(count - 1); // limite mínimo 0
  }

  function reset() {
    mudarValor(0);
  }

  //
  // F. Efeitos
  // Ao abrir a página: ler o contador e o histórico do localStorage
  useEffect(() => {
    const countGuardado = localStorage.getItem("contador");
    const historicoGuardado = localStorage.getItem("historico");
    if (countGuardado) setCount(parseInt(countGuardado));
    if (historicoGuardado) setHistorico(JSON.parse(historicoGuardado));
    setCarregado(true);
  }, []);

  // Sempre que mudam: guardar no localStorage (a lista vai como texto JSON)
  useEffect(() => {
    if (carregado) {
      localStorage.setItem("contador", `${count}`);
      localStorage.setItem("historico", JSON.stringify(historico));
    }
  }, [count, historico, carregado]);

  //
  // G. Renderização
  return (
    <section className="bg-white p-4 rounded-lg shadow-md">
      <p className={`text-6xl font-bold text-center ${corDoNumero(count)}`}>{count}</p>

      <div className="flex gap-2 justify-center">
        <button onClick={decrementar} className="bg-gray-300 px-4 py-2 rounded">-1</button>
        <button onClick={reset} className="bg-gray-300 px-4 py-2 rounded">Reset</button>
        <button onClick={incrementar} className="bg-gray-300 px-4 py-2 rounded">+1</button>
      </div>

      <h3 className="font-bold mt-4">Histórico de valores</h3>
      <ul>
        {historico.map((valor, i) => (
          <li key={i}>{valor}</li>
        ))}
      </ul>
    </section>
  );
}
