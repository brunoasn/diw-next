// app/contador/page.tsx → rota "/contador"

import Contador from "@/components/Contador/Contador";

export default function ContadorPage() {
  return (
    <>
      <h2>Contador</h2>
      <p>Valores entre 0 e 10. A cor muda conforme o número.</p>
      <Contador />
    </>
  );
}
