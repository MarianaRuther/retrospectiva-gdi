# Retrospectiva da equipe 2026

Quiz de 20 perguntas para a equipe responder no celular, com painel ao vivo para quem organiza.

- `/` é o quiz. O time abre pelo QR code, sem login.
- `/admin` é o painel ao vivo (protegido por senha): total de respostas, quem é quem, árvore de respostas, pergunta por pergunta e QR code para projetar.

As respostas guardam só as 20 letras e o perfil. Não há nome, e-mail nem IP.

## Como subir na Vercel

1. Na pasta do projeto, rode `npx vercel` e siga as perguntas (aceite os padrões). Isso cria o projeto e o primeiro deploy.
2. No painel da Vercel, abra o projeto, vá em **Storage** e crie ou conecte um banco **Upstash Redis** (plano gratuito) a este projeto. Isso cria sozinho as variáveis `KV_REST_API_URL` e `KV_REST_API_TOKEN`. Os nomes dos menus podem mudar um pouco.
3. Em **Settings > Environment Variables**, crie `ADMIN_KEY` com uma senha só sua. É ela que abre o `/admin`.
4. Faça um novo deploy para as variáveis valerem: `npx vercel --prod`.
5. Abra `https://SEU-PROJETO.vercel.app/admin`, entre com a senha e projete o QR code.

Para zerar as respostas antes do dia (por exemplo, depois de um teste), apague a chave `retrospectiva-2026` no painel do Upstash. Se quiser outro nome de chave, defina `QUIZ_KEY`.
