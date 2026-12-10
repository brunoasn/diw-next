# diw-next — Labs 9, 10 e 11 de DIW (React & Next.js)

App Next.js feita com a matéria das aulas de React (aulas 10, 11 e 13).

**App no Vercel:** _(cola aqui o link depois do deploy)_

## Rotas (páginas)

| Rota | Ficheiro | Lab | O que tem |
|---|---|---|---|
| `/` | `app/page.tsx` | 9 | página de chegada, `MagiaDoJSX`, botões `Like` |
| `/sobre` | `app/sobre/page.tsx` | 9 | página simples |
| `/caracteristicas` | `app/caracteristicas/page.tsx` | 9 | array + `.map()` + evento `onClick` |
| `/tecnologias` | `app/tecnologias/page.tsx` | 9/10 | JSON + `TecnologiaCard` + `<Image>` |
| `/tecnologias/[id]` | `app/tecnologias/[id]/page.tsx` | 10 | rota dinâmica + `TecnologiaDetailsCard` |
| `/contador` | `app/contador/page.tsx` | 10 | componente `Contador` (0-10, cores, histórico) |
| `/input` | `app/input/page.tsx` | 10 | input, select, lista de tarefas |
| `/categorias` | `app/categorias/page.tsx` | 10 | categorias da API |
| `/categorias/[nome]` | `app/categorias/[nome]/page.tsx` | 10 | produtos de uma categoria |
| `/produtos` | `app/produtos/page.tsx` | 11 | loja: pesquisa, ordenação, modal, carrinho, compra |
| `/produtos/[id]` | `app/produtos/[id]/page.tsx` | 11 | detalhe de um produto |

## Componentes (`components/`)

- `MagiaDoJSX`: JSX e strings em variáveis
- `Like`: likes com `useState` + `useEffect` + `localStorage` (prop `nome`)
- `ContadorPersonalizado`: likes de uma tecnologia (prop `title`)
- `TecnologiaCard` / `TecnologiaDetailsCard`: cards das tecnologias
- `Contador`: contador do Lab 10
- `Relogio`: horas no footer (`setInterval` dentro de `useEffect`)
- `ProdutoCard` / `ProdutoDetalhe`: cards da loja

## Outros ficheiros

- `models/interfaces.ts`: interfaces `Tecnologia`, `Product`, `Rating`, `Categoria`
- `lib/api.ts`: URL da API, `fetcher` do `useSWR` e função para o link das imagens
- `app/data/tecnologias.json`: dados das tecnologias
- `public/tecnologias/`: logótipos SVG (Simple Icons)

## Correr

```sh
npm install --legacy-peer-deps
npm run dev
```
