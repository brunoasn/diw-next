// components/TecnologiaDetailsCard/TecnologiaDetailsCard.tsx
// Card grande com os detalhes de uma tecnologia (página /tecnologias/[id]).

import Image from "next/image";
import { Tecnologia } from "@/models/interfaces";
import ContadorPersonalizado from "@/components/ContadorPersonalizado/ContadorPersonalizado";

interface TecnologiaDetailsCardProps {
  tecnologia: Tecnologia;
}

export default function TecnologiaDetailsCard({ tecnologia }: TecnologiaDetailsCardProps) {
  return (
    <article className="bg-white p-6 rounded-xl shadow-lg flex flex-col items-center gap-2">
      <Image
        src={`/tecnologias/${tecnologia.image}`}
        alt={`Logótipo ${tecnologia.title}`}
        width={120}
        height={120}
      />
      <h2 className="text-2xl">{tecnologia.title}</h2>
      <p>{tecnologia.description}</p>
      <p>Rating: {"⭐".repeat(tecnologia.rating)} ({tecnologia.rating}/5)</p>

      {/* O mesmo title → partilha os likes com o TecnologiaCard (mesma chave no localStorage) */}
      <ContadorPersonalizado title={tecnologia.title} />
    </article>
  );
}
