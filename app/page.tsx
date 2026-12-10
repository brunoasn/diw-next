// app/page.tsx → rota "/" (página de chegada)

import MagiaDoJSX from "@/components/MagiaDoJSX/MagiaDoJSX";
import Like from "@/components/Like/Like";

export default function Home() {
  return (
    <>
      <h2>Bem-vindo à minha app React & Next.js</h2>
      <p>Esta é a página de chegada. Usa o menu em cima para navegar.</p>

      {/* Componente criado por nós, usado como se fosse uma tag HTML */}
      <MagiaDoJSX />

      {/* Lab 9 (Likes): dois botões com props diferentes → contagens independentes */}
      <p>Gostas desta app?</p>
      <Like nome="home-app" />
      <p>Gostas do React?</p>
      <Like nome="home-react" />
    </>
  );
}
