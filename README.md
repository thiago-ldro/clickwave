# CLICKWAVE

Site institucional em Next.js, TypeScript, Tailwind CSS, WebGL e animações nativas do navegador.

Use Node 24 e execute `npm ci` e `npm run dev`. Para verificar a versão de produção, execute `npm run build` e `npm start`.

## Conteúdo e configuração

- Em `app/page.tsx`, edite serviços e etapas. Os projetos conceituais e resultados ficam em `app/Showcase.tsx`. Para alterar as cenas, consulte `app/effects.css` e os arquivos em `public/`.
- Defina `NEXT_PUBLIC_WHATSAPP` com DDI, DDD e número comercial na Vercel ou em .env.local e faça um novo build. Esse número será público. Sem a variável, o formulário e o simulador usam o número comercial definido em `app/Brand.tsx`. O site não armazena os dados do formulário.
- A onda em `app/Wave.tsx` usa texturas WebP e shaders WebGL. Se o aparelho não oferecer WebGL, o desenho permanece estático.

- Em `app/Slogan.tsx`, cada slogan possui três linhas. O primeiro é renderizado completo no HTML e permanece fixo quando as animações estão pausadas.

## Recursos visuais

- As imagens de serviços foram renderizadas em Blender. Os vídeos de NØVA e Forma são estudos conceituais sem áudio. As duas fotos usadas no vídeo Forma vêm do Unsplash [interior 1](https://images.unsplash.com/photo-1600210492486-724fe5c67fb0) e [interior 2](https://images.unsplash.com/photo-1600607687939-ce8a6c25118c).
- A máscara de continentes em `public/map.png` foi gerada com [Natural Earth, escala 1:110m](https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/). Os trajetos do globo são ilustrativos.
- A pausa do primeiro painel desativa a animação contínua e exibe os projetos em sequência vertical. A versão com movimento reduzido inicia nesse modo.

## Experiências interativas

- As conversas em `Automation` e as comparações em `Compare` são demonstrações locais. A órbita mostra a stack do próprio site. Em `app/Studio.tsx`, personalize o configurador alterando `options` e `goals`. O pedido é gerado localmente. O envio depende da ação do visitante no WhatsApp.
- Para exibir os depoimentos, preencha `stories` em `app/Studio.tsx` apenas com relatos aprovados e mídias autorizadas para publicação no site e no repositório público. Sem dados a seção fica oculta.
- Só a preferência de tema é gravada no armazenamento local.
- Digite WAVE fora de campos de entrada ou abra o terminal no rodapé. O comando `ajuda` lista os efeitos locais disponíveis. Não há execução de comandos do sistema.


## Marca e documentos legais

A marca em SVG e a identificação empresarial estão em `app/Brand.tsx`. O símbolo isolado aparece em `public/clickwave-mark.svg` e no favicon em `app/icon.svg`. Os conteúdos em `app/politica-de-privacidade/page.tsx` e `app/termos-de-uso/page.tsx` usam a estrutura comum de `app/Legal.tsx`. Ao alterar formulários, armazenamento, fornecedores ou práticas de atendimento, revise a política e a data de atualização.
