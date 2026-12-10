// app/tecnologias/page.tsx → rota "/tecnologias"

import tecnologias from "@/app/data/tecnologias.json";
import { Tecnologia } from "@/models/interfaces";
import TecnologiaCard from "@/components/TecnologiaCard/TecnologiaCard";

export default function TecnologiasPage() {
  // O enunciado pede JSON.parse(). Mas o import de um .json já devolve um array
  // de objetos (não uma string), e JSON.parse() só aceita strings.
  // Por isso convertemos primeiro para string (stringify) e depois para objeto (parse).
  const lista: Tecnologia[] = JSON.parse(JSON.stringify(tecnologias));

  return (
    <>
      <h2>Tecnologias Exploradas</h2>

      {/* .map() → um TecnologiaCard por tecnologia; key = id único */}
      <section className="flex flex-wrap gap-4 justify-center mt-4">
        {lista.map((tecnologia) => (
          <TecnologiaCard key={tecnologia.id} tecnologia={tecnologia} />
        ))}
      </section>
    </>
  );
}
