import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // NOTA: o create-next-app (versão 16.5) liga por defeito "cacheComponents"
  // e "partialPrefetching". Desligámos os dois para o projeto funcionar
  // como nas aulas (sem precisar de <Suspense> à volta de new Date() ou useParams).

  // Imagens de domínio externo (slide 15 da aula 13).
  // O slide usa "domains", que nesta versão do Next está obsoleto (deprecated);
  // "remotePatterns" faz o mesmo: diz ao Next de que sites pode carregar imagens.
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "deisishop.pw.deisi.ulusofona.pt" },
      { protocol: "https", hostname: "deisishop.pythonanywhere.com" },
    ],
  },

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
