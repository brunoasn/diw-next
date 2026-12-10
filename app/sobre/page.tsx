// app/sobre/page.tsx → rota "/sobre"
// No Next, a pasta "sobre" dentro de "app" cria a rota /sobre automaticamente.

import Like from "@/components/Like/Like";

export default function SobrePage() {
  return (
    <>
      <h2>Sobre</h2>
      <p>
        Esta aplicação foi criada na cadeira de Desenvolvimento de Interfaces
        Web para aprender React e Next.js.
      </p>
      <p>Gostaste desta página?</p>
      <Like nome="sobre" />
    </>
  );
}
