# CLICKWAVE

Site institucional em Next.js, TypeScript, Tailwind CSS, Three.js, Lenis e GSAP.

Use Node 24 e execute `npm ci` e `npm run dev`. Para verificar a versão de produção, execute `npm run build` e `npm start`.

## Conteúdo e configuração

- Em `app/page.tsx`, edite os serviços, projetos conceituais e etapas. Os elementos visuais dos projetos ficam em `app/style.css`.
- Defina `NEXT_PUBLIC_WHATSAPP` com DDI, DDD e número comercial na Vercel ou em .env.local e faça um novo build. Esse número será público. Sem a variável, o visitante escolhe o destinatário no WhatsApp. O site não armazena os dados do formulário.
- A onda em `app/Wave.tsx` usa Canvas e um shader WebGL. Se o aparelho não oferecer WebGL, o desenho permanece estático.
