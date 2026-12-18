# Retrospectiva da equipe 2026

Quiz de 20 perguntas para a equipe responder no celular, com painel ao vivo para quem organiza.

Há dois jeitos de usar:

**1. Cada pessoa no seu ritmo**
- `/` é o quiz completo, com QR code logo no começo. O time responde no celular, sem login.
- `/admin` é o painel ao vivo (protegido por senha): total de respostas, quem é quem, árvore de respostas e pergunta por pergunta.

**2. Apresentação ao vivo, pergunta por pergunta**
- `/ao-vivo` é a tela do host (protegida pela mesma senha). Projete na reunião: mostra o QR code, uma pergunta de cada vez e, quando você clica em "Mostrar resultado", a opção mais votada. Espaço ou seta para a direita avança.
- `/jogar` é a tela dos participantes (o QR code do `/ao-vivo` leva para ela). Cada pergunta aparece no celular, a pessoa vota, vê o resultado quando você mostra e, no fim, descobre o seu perfil e o perfil da equipe.
- Para começar outra rodada, use "Reiniciar sessão" no `/ao-vivo`: as respostas da rodada anterior são deixadas de lado.

As respostas guardam só letras e perfis. Não há nome, e-mail nem IP.

## Como subir na Vercel

1. Na pasta do projeto, rode `npx vercel` e siga as perguntas (aceite os padrões). Isso cria o projeto e o primeiro deploy.
2. No painel da Vercel, abra o projeto, vá em **Storage** e crie ou conecte um banco **Upstash Redis** (plano gratuito) a este projeto. Isso cria sozinho as variáveis `KV_REST_API_URL` e `KV_REST_API_TOKEN`. Os nomes dos menus podem mudar um pouco.
3. Em **Settings > Environment Variables**, crie `ADMIN_KEY` com uma senha só sua. É ela que abre o `/admin`.
4. Faça um novo deploy para as variáveis valerem: `npx vercel --prod`.
5. Abra `https://SEU-PROJETO.vercel.app/admin`, entre com a senha e projete o QR code.

Para zerar as respostas antes do dia (por exemplo, depois de um teste), apague a chave `retrospectiva-2026` no painel do Upstash. Se quiser outro nome de chave, defina `QUIZ_KEY`.
