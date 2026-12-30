# CLICKWAVE

Site institucional em Next.js, TypeScript, Tailwind CSS, Three.js, Lenis e GSAP.

Use Node 24 e execute `npm ci` e `npm run dev`. Para verificar a versão de produção, execute `npm run build` e `npm start`.

## Conteúdo e configuração

- Em `app/page.tsx`, edite serviços e etapas. Os projetos conceituais, resultados e referências visuais ficam em `app/Showcase.tsx`. Para alterar as cenas, consulte `app/effects.css` e os arquivos em `public/`.
- Defina `NEXT_PUBLIC_WHATSAPP` com DDI, DDD e número comercial na Vercel ou em .env.local e faça um novo build. Esse número será público. Sem a variável, o visitante escolhe o destinatário no WhatsApp. O site não armazena os dados do formulário.
- A onda em `app/Wave.tsx` usa Canvas e um shader WebGL. Se o aparelho não oferecer WebGL, o desenho permanece estático.

## Recursos visuais

- As imagens de serviços foram renderizadas em Blender. Os vídeos de NØVA e Forma são estudos conceituais sem áudio. As duas fotos usadas no vídeo Forma vêm do Unsplash [interior 1](https://images.unsplash.com/photo-1600210492486-724fe5c67fb0) e [interior 2](https://images.unsplash.com/photo-1600607687939-ce8a6c25118c).
- A máscara de continentes em `public/map.png` foi gerada com [Natural Earth, escala 1:110m](https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/). Os trajetos do globo são ilustrativos.
- A pausa do primeiro painel desativa a animação contínua e exibe os projetos em sequência vertical. A versão com movimento reduzido inicia nesse modo.
