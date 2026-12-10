// app/produtos/page.tsx → rota "/produtos"
// Lab 11 (Projeto): loja DEISI Shop em React.
// Pesquisa, ordenação, janela modal, carrinho com localStorage e compra (POST /buy).
"use client";

import { useEffect, useState } from "react";
import useSWR from "swr";
import { Product, RespostaCompra } from "@/models/interfaces";
import { URL_API, fetcher } from "@/lib/api";
import ProdutoCard from "@/components/ProdutoCard/ProdutoCard";
import ProdutoDetalhe from "@/components/ProdutoDetalhe/ProdutoDetalhe";

export default function ProdutosPage() {
  //
  // A. Gestão de Estados
  const [search, setSearch] = useState("");                         // texto da pesquisa
  const [ordenacao, setOrdenacao] = useState("");                   // opção do select
  const [filteredData, setFilteredData] = useState<Product[]>([]);  // produtos a mostrar
  const [cart, setCart] = useState<Product[]>([]);                  // carrinho
  const [carregado, setCarregado] = useState(false);                // já lemos o localStorage?
  const [produtoModal, setProdutoModal] = useState<Product | null>(null); // produto aberto no modal
  const [estudante, setEstudante] = useState(false);                // checkbox estudante DEISI
  const [cupao, setCupao] = useState("");                           // cupão de desconto
  const [resposta, setResposta] = useState<RespostaCompra | null>(null); // resposta da compra

  //
  // B. Fetch de Dados (useSWR: trata do fetch, loading e erros)
  const { data, error, isLoading } = useSWR<Product[]>(`${URL_API}/products`, fetcher);

  //
  // C. Transformação/processamento de Dados
  // Total do carrinho: reduce soma os preços todos (Number() porque o preço pode vir como texto)
  const total = cart.reduce((soma, produto) => soma + Number(produto.price), 0);

  //
  // E. Handlers (interação do utilizador)
  function adicionarAoCarrinho(produto: Product) {
    setCart([...cart, produto]);
  }

  function removerDoCarrinho(indice: number) {
    setCart(cart.filter((_, i) => i !== indice));
  }

  async function comprar() {
    if (cart.length === 0) {
      setResposta({ error: "O carrinho está vazio." });
      return;
    }

    // Dados enviados no body do POST (os mesmos campos do teu Lab 8)
    const dados = {
      products: cart.map((produto) => produto.id), // só os ids
      student: estudante,
      coupon: cupao.trim(),
    };

    try {
      const res = await fetch(`${URL_API}/buy`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados), // objeto → texto JSON
      });
      const resultado: RespostaCompra = await res.json();
      setResposta(resultado);
      if (res.ok) setCart([]); // compra feita → esvazia o carrinho
    } catch {
      setResposta({ error: "Ocorreu um erro na compra." });
    }
  }

  //
  // F. Efeitos
  // 1) Pesquisa + ordenação: sempre que mudam os dados, a pesquisa ou a ordenação
  useEffect(() => {
    if (!data) return;

    // Pesquisa sem diferença entre maiúsculas e minúsculas (toLowerCase + includes)
    const lista = data.filter((produto) =>
      produto.title.toLowerCase().includes(search.toLowerCase())
    );

    // Ordenação (sort altera a lista; por isso trabalhamos na cópia "lista")
    if (ordenacao === "nome-asc") lista.sort((a, b) => a.title.localeCompare(b.title));
    if (ordenacao === "nome-desc") lista.sort((a, b) => b.title.localeCompare(a.title));
    if (ordenacao === "preco-asc") lista.sort((a, b) => Number(a.price) - Number(b.price));
    if (ordenacao === "preco-desc") lista.sort((a, b) => Number(b.price) - Number(a.price));

    setFilteredData(lista);
  }, [data, search, ordenacao]);

  // 2) Ao abrir a página: ler o carrinho guardado (texto JSON → lista com JSON.parse)
  useEffect(() => {
    const guardado = localStorage.getItem("cart");
    if (guardado) setCart(JSON.parse(guardado));
    setCarregado(true);
  }, []);

  // 3) Sempre que o carrinho muda: guardar no localStorage (lista → texto com JSON.stringify)
  useEffect(() => {
    if (carregado) localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart, carregado]);

  //
  // G. Renderização
  if (error) return <p>Erro ao carregar os produtos.</p>;
  if (isLoading) return <p>A carregar produtos...</p>;
  if (!data) return <p>Sem produtos.</p>;

  return (
    <>
      <h2 className="text-2xl">DEISI Shop</h2>

      {/* Pesquisa e ordenação */}
      <section className="flex flex-wrap gap-4 my-4">
        <input
          type="text"
          placeholder="Pesquisar pelo nome..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded bg-white"
        />
        <select
          value={ordenacao}
          onChange={(e) => setOrdenacao(e.target.value)}
          className="border p-2 rounded bg-white"
        >
          <option value="">Ordenar por...</option>
          <option value="nome-asc">Nome (A → Z)</option>
          <option value="nome-desc">Nome (Z → A)</option>
          <option value="preco-asc">Preço (crescente)</option>
          <option value="preco-desc">Preço (decrescente)</option>
        </select>
      </section>

      {/* Lista de produtos */}
      <section>
        <h3 className="text-xl font-bold">Produtos ({filteredData.length})</h3>
        <p className="text-sm">Clica na imagem de um produto para ver os detalhes.</p>
        <div className="flex flex-wrap gap-4 justify-center">
          {filteredData.map((produto) => (
            <ProdutoCard
              key={produto.id}
              produto={produto}
              textoBotao="+ Adicionar ao cesto"
              aoClicarBotao={() => adicionarAoCarrinho(produto)}
              aoClicarImagem={() => setProdutoModal(produto)}
            />
          ))}
        </div>
      </section>

      {/* Carrinho: o mesmo ProdutoCard, mas com botão para remover */}
      <section className="mt-8">
        <h3 className="text-xl font-bold">Carrinho ({cart.length})</h3>
        {cart.length === 0 && <p>O carrinho está vazio.</p>}
        <div className="flex flex-wrap gap-4 justify-center">
          {cart.map((produto, i) => (
            <ProdutoCard
              key={i}
              produto={produto}
              textoBotao="Remover"
              aoClicarBotao={() => removerDoCarrinho(i)}
            />
          ))}
        </div>
        <p className="text-lg font-bold">Total: {total.toFixed(2)} €</p>
      </section>

      {/* Compra */}
      <section className="mt-4 bg-white p-4 rounded-lg flex flex-col gap-2">
        <h3 className="text-xl font-bold">Comprar</h3>
        <label>
          <input
            type="checkbox"
            checked={estudante}
            onChange={(e) => setEstudante(e.target.checked)}
          />{" "}
          Sou estudante DEISI
        </label>
        <input
          type="text"
          placeholder="Cupão de desconto"
          value={cupao}
          onChange={(e) => setCupao(e.target.value)}
          className="border p-2 rounded"
        />
        <button onClick={comprar} className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded">
          Comprar
        </button>

        {/* Resposta da API depois da compra */}
        {resposta?.error && <p className="text-red-600">Erro: {resposta.error}</p>}
        {resposta?.reference && (
          <>
            <p>Valor final a pagar: {Number(resposta.totalCost).toFixed(2)} €</p>
            <p>Referência de pagamento: {resposta.reference}</p>
          </>
        )}
      </section>

      {/* Janela modal: só aparece quando há um produto escolhido (&&).
          "fixed inset-0" cobre o ecrã todo; o fundo escuro fica por trás. */}
      {produtoModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4">
          <div className="max-w-lg w-full flex flex-col gap-2">
            <ProdutoDetalhe produto={produtoModal} />
            <button
              onClick={() => setProdutoModal(null)}
              className="bg-gray-700 text-white px-4 py-2 rounded"
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </>
  );
}
