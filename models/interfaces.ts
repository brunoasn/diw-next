// models/interfaces.ts
// Interfaces TypeScript: descrevem a "forma" dos dados (que campos têm e de que tipo).

// Lab 9/10: uma tecnologia do ficheiro app/data/tecnologias.json
export interface Tecnologia {
  id: number;
  title: string;
  image: string;
  description: string;
  rating: number;
}

// Lab 11: dados recebidos da API DEISI Shop (https://deisishop.pw.deisi.ulusofona.pt/)
export interface Rating {
  rate: number;
  count: number;
}

export interface Product {
  id: number;
  title: string;
  price: string | number; // a API pode mandar o preço como texto → usamos Number()
  description: string;
  category: string;
  image: string; // caminho relativo, ex.: /media/produto_imagens/tshirt-1-1.png
  rating: Rating;
}

// Uma categoria pode vir só como texto ("T-shirts")
// ou como objeto com nome e imagem/logo.
export interface Categoria {
  name: string;
  image?: string; // "?" = campo opcional
}

// Resposta do endpoint POST /buy
export interface RespostaCompra {
  totalCost?: string | number;
  reference?: string;
  message?: string;
  error?: string;
}
