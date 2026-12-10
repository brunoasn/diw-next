// components/TecnologiaCard/TecnologiaCard.tsx
// Card pequeno de uma tecnologia (usado na lista /tecnologias).

import Image from "next/image";
import Link from "next/link";
import { Tecnologia } from "@/models/interfaces";
import ContadorPersonalizado from "@/components/ContadorPersonalizado/ContadorPersonalizado";

// Props: recebe a tecnologia inteira, descrita pela interface
interface TecnologiaCardProps {
  tecnologia: Tecnologia;
}

export default function TecnologiaCard({ tecnologia }: TecnologiaCardProps) {
  return (
    <article className="bg-white p-4 rounded-lg shadow-md w-52 flex flex-col items-center">
      {/* <Image> do Next: src (relativo à pasta public), alt, width e height são obrigatórios */}
      <Image
        src={`/tecnologias/${tecnologia.image}`}
        alt={`Logótipo ${tecnologia.title}`}
        width={60}
        height={60}
      />
      <h3 className="font-bold mt-2">{tecnologia.title}</h3>
      <p className="text-sm text-center">{tecnologia.description}</p>

      {/* "⭐".repeat(n) → repete a estrela n vezes */}
      <p>{"⭐".repeat(tecnologia.rating)}</p>

      {/* Lab 10: contador de likes associado ao title da tecnologia */}
      <ContadorPersonalizado title={tecnologia.title} />

      {/* Link para a página de detalhe (rota dinâmica /tecnologias/[id]) */}
      <Link href={`/tecnologias/${tecnologia.id}`} className="text-blue-700 underline mt-2">
        + info
      </Link>
    </article>
  );
}
