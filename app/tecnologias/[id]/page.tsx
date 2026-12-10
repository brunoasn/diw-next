// app/tecnologias/[id]/page.tsx → rota dinâmica "/tecnologias/1", "/tecnologias/2", ...
// [id] entre parênteses retos = parâmetro da rota (slides 29-30 da aula 13).
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import tecnologias from "@/app/data/tecnologias.json";
import { Tecnologia } from "@/models/interfaces";
import TecnologiaDetailsCard from "@/components/TecnologiaDetailsCard/TecnologiaDetailsCard";

export default function TecnologiaPage() {
  // useParams lê o valor de [id] do URL. Ex.: /tecnologias/3 → { id: '3' }
  const params = useParams<{ id: string }>();

  // O id do URL é texto → Number() para comparar com o id numérico do JSON
  const lista: Tecnologia[] = tecnologias;
  const tecnologia = lista.find((t) => t.id === Number(params.id));

  if (!tecnologia) return <p>Tecnologia não encontrada.</p>;

  return (
    <>
      <TecnologiaDetailsCard tecnologia={tecnologia} />
      <Link href="/tecnologias" className="text-blue-700 underline block mt-4">
        ← Voltar às tecnologias
      </Link>
    </>
  );
}
