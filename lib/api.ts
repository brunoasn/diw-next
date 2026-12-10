// lib/api.ts
// Coisas partilhadas por todas as páginas que falam com a API DEISI Shop.

// Endereço base da API (o mesmo que usaste no Lab 8)
export const URL_API = "https://deisishop.pw.deisi.ulusofona.pt";

// fetcher usado pelo useSWR (slide 13 da aula 13), com tratamento de erros:
// se a resposta não for "ok" (ex.: 404, 500), lança um erro → o useSWR põe-no em "error".
export const fetcher = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Erro ${res.status} ao obter ${url}`);
  }
  return res.json();
};

// A API devolve a imagem com um caminho relativo (ex.: /media/produto_imagens/x.png).
// Juntamos o domínio para ficar um link absoluto que funciona.
export function urlImagem(caminho: string) {
  if (caminho.startsWith("http")) return caminho; // já é absoluto
  return `${URL_API}${caminho}`;
}
