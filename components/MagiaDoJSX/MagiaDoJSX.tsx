// components/MagiaDoJSX/MagiaDoJSX.tsx
// Um componente React = uma função que retorna JSX.

export default function MagiaDoJSX() {
  // Variável com JSX (slide 14 da aula 11: "JSX numa variável")
  const titulo = <h2 className="text-xl">A magia do JSX ✨</h2>;

  // Variável com uma string
  const nome = "Bruno";

  return (
    <section className="bg-white p-4 rounded-lg shadow-md my-4">
      {/* {titulo} insere o JSX guardado na variável */}
      {titulo}
      {/* {nome} insere o valor da string no meio do texto */}
      <p>Olá {nome}! Isto é JSX: HTML e JavaScript juntos no mesmo ficheiro.</p>
    </section>
  );
}
