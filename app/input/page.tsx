// app/input/page.tsx → rota "/input"
// Lab 10: input de texto, seletor e lista de tarefas.
"use client";

import { useState } from "react";
import tecnologias from "@/app/data/tecnologias.json";

export default function InputPage() {
  //
  // A. Gestão de Estados
  const [texto, setTexto] = useState("");             // 1. input de texto
  const [tecnologia, setTecnologia] = useState("");   // 2. seletor
  const [novaTarefa, setNovaTarefa] = useState("");   // 3. texto da nova tarefa
  const [tarefas, setTarefas] = useState<string[]>([]); // 3. lista de tarefas

  //
  // E. Handlers (interação do utilizador)
  function adicionarTarefa() {
    if (novaTarefa.trim() === "") return; // não adiciona tarefas vazias
    setTarefas([...tarefas, novaTarefa]);
    setNovaTarefa(""); // limpa o input
  }

  function apagarTarefa(indice: number) {
    // filter devolve uma lista nova sem a tarefa da posição "indice"
    setTarefas(tarefas.filter((_, i) => i !== indice));
  }

  function editarTarefa(indice: number) {
    // prompt() abre uma caixa de diálogo a pedir texto (null se carregar em Cancelar)
    const novoTexto = prompt("Novo texto da tarefa:", tarefas[indice]);
    if (novoTexto === null || novoTexto.trim() === "") return;
    // map devolve uma lista nova, trocando só a tarefa da posição "indice"
    setTarefas(tarefas.map((tarefa, i) => (i === indice ? novoTexto : tarefa)));
  }

  //
  // G. Renderização
  return (
    <>
      <h2>Input</h2>

      {/* 1. Input de texto: onChange corre a cada tecla; e.target.value = o que está escrito */}
      <section className="bg-white p-4 rounded-lg my-4">
        <h3 className="font-bold">Texto</h3>
        <input
          type="text"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Escreve algo..."
          className="border p-2 rounded w-full"
        />
        <p>Escreveste: {texto}</p>
      </section>

      {/* 2. Seletor com as tecnologias do ficheiro JSON */}
      <section className="bg-white p-4 rounded-lg my-4">
        <h3 className="font-bold">Seletor</h3>
        <select
          value={tecnologia}
          onChange={(e) => setTecnologia(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">-- escolhe uma tecnologia --</option>
          {tecnologias.map((t) => (
            <option key={t.id} value={t.title}>{t.title}</option>
          ))}
        </select>
        {tecnologia && <p>Escolheste: {tecnologia}</p>}
      </section>

      {/* 3. Lista de tarefas com inserir, editar e apagar */}
      <section className="bg-white p-4 rounded-lg my-4">
        <h3 className="font-bold">Lista de tarefas</h3>
        <div className="flex gap-2">
          <input
            type="text"
            value={novaTarefa}
            onChange={(e) => setNovaTarefa(e.target.value)}
            placeholder="Nova tarefa"
            className="border p-2 rounded flex-1"
          />
          <button onClick={adicionarTarefa} className="bg-blue-500 text-white px-4 rounded">
            Inserir
          </button>
        </div>

        <ul>
          {tarefas.map((tarefa, i) => (
            <li key={i}>
              {tarefa}{" "}
              <button onClick={() => editarTarefa(i)} className="text-blue-700 underline ml-2">
                Editar
              </button>
              <button onClick={() => apagarTarefa(i)} className="text-red-700 underline ml-2">
                Apagar
              </button>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
