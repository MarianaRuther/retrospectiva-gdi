// Perguntas e perfis. Usado pelo quiz (index.html) e pelo painel (admin.html).
// A=Planejador, B=Caos Criativo, C=Coração da Equipe, D=Zen.
window.QUIZ = {
  profiles: {
    A:{emoji:"📅",name:"O Planejador de Plantão",color:"#7fd6b2",
       desc:"Seu calendário tem cor, seu checklist tem subitem e você já sabia que o prazo ia apertar desde outubro. A equipe dorme tranquila porque você existe.",
       power:"Transformar caos em checklist em menos de cinco minutos.",kryp:"Reunião sem pauta e arquivo sem nome padronizado.",said:"“Vamos alinhar?”",match:"O Gênio do Caos Criativo, que precisa urgentemente de você."},
    B:{emoji:"🌪️",name:"O Gênio do Caos Criativo",color:"#e0475f",
       desc:"Tem 47 abas abertas, uma ideia genial por hora e nenhum arquivo com o nome certo. Ninguém entende como funciona, mas funciona.",
       power:"Resolver o impossível na última hora e ainda ter uma ideia nova no meio.",kryp:"Nome de arquivo, aba fechada e prazo sem aviso.",said:"“Já volto, só vou testar uma coisa.”",match:"O Planejador de Plantão, que salva as suas entregas."},
    C:{emoji:"💛",name:"O Coração da Equipe",color:"#f5c04f",
       desc:"Você lembra de aniversário, anima o grupo e sabe o café de cada um. Sem você, a equipe seria só um grupo de e-mails.",
       power:"Fazer qualquer reunião virar um papo gostoso.",kryp:"Dizer “não” e ver alguém ficar de fora da conversa.",said:"“Como você está?”",match:"O Zen do Home Office, que ri de todas as suas piadas."},
    D:{emoji:"🧘",name:"O Zen do Home Office",color:"#86c5f0",
       desc:"Você mantém a calma quando todo mundo surta e o seu lema é “vai dar certo”. Quando não dá, vira piada no almoço.",
       power:"Manter a paz com o prazo pegando fogo.",kryp:"Reunião às 9h depois de uma noite de pouco sono.",said:"“Calma, vai dar certo.”",match:"O Coração da Equipe, que sempre te chama para o papo."}
  },
  questions: [
    {q:"8h59 de segunda. Como você começa o dia de home office?",o:{A:"Café na mão, agenda aberta e checklist pronto",B:"12 abas abertas e nenhuma ideia do que era a tarefa",C:"Já mandei bom dia com gif no grupo",D:"De pijama, com a câmera estrategicamente desligada"}},
    {q:"Aquela reunião que podia ter sido um e-mail. Qual é a sua postura?",o:{A:"Levo pauta e acompanho o tempo",B:"Entro mudo e faço outra coisa",C:"Viro o papo animado da sala",D:"Peço pra IA resumir e finjo que participei"}},
    {q:"Câmera nas reuniões:",o:{A:"Aberta, fundo arrumado e luz certinha",B:"Fechada, e o mic só abre pra falar",C:"Aberta, fazendo careta nas piadas",D:"Depende do cabelo e do café"}},
    {q:"Alguém avisa: “você está mudo!”. E agora?",o:{A:"Eu sabia, estava só testando",B:"Pânico: abro e fecho o mic cinco vezes",C:"Rio e viro a piada do dia",D:"Falo uma frase inteira e continuo mudo"}},
    {q:"O que aparece atrás de você nas reuniões?",o:{A:"Uma parede neutra e organizada",B:"Estante com bagunça que eu chamo de decoração",C:"Praia virtual, porque sou do contra",D:"Fundo desfocado pra esconder a cama"}},
    {q:"O prazo apertou. O que você faz?",o:{A:"Replanejo com calma e aviso todo mundo",B:"Foco total e sumo do mapa",C:"Peço ajuda no grupo e vira mutirão",D:"Entrego o que dá e deixo a perfeição pra 2027"}},
    {q:"Como é o seu espaço de trabalho em casa?",o:{A:"Mesa organizada, cadeira boa e cabos escondidos",B:"Copo, papel, carregador e um pote de biscoito",C:"Post-its, canecas e uma planta sobrevivente",D:"Sofá, cama ou mesa de jantar, depende do humor"}},
    {q:"Quem faz companhia no seu home office?",o:{A:"Silêncio e produtividade",B:"Um pet que atravessa a reunião e rouba o show",C:"Playlist ou podcast o dia inteiro",D:"A TV ligada só pelo barulho"}},
    {q:"O que acontece no seu horário de almoço?",o:{A:"Almoço com calma e volto no horário certinho",B:"Almoço na frente do computador, porque “só mais uma coisa”",C:"Aproveito pra falar com família ou amigos",D:"Soneca de 15 minutos que vira 40"}},
    {q:"Qual é o seu lanche oficial do home office?",o:{A:"Café e fruta, porque estou me cuidando",B:"Café e o que tiver na geladeira às 16h",C:"Chocolate, porque ninguém erra com chocolate",D:"Pão de queijo, e não aceito discussão"}},
    {q:"Qual é o seu emoji oficial no chat do time?",o:{A:"👍 (direto e eficiente)",B:"🫡 (recebido, chefia)",C:"😂 (já ri e nem li a mensagem)",D:"🙏 (tudo se resolve)"}},
    {q:"No amigo secreto virtual da equipe, você dá:",o:{A:"Algo útil e bem embalado",B:"Algo nerd e que ninguém esperava",C:"Chocolate com um cartão fofo",D:"Algo engraçado que vira piada interna"}},
    {q:"Sexta-feira, 17h. Qual é o seu plano?",o:{A:"Fechar as pendências pra curtir o fim de semana sem culpa",B:"“Só mais um ajuste” que vira 19h",C:"Happy hour virtual com a galera",D:"Sofá, série e celular longe"}},
    {q:"O que mais te motiva no trabalho?",o:{A:"Ver tudo certo e funcionando",B:"Aprender algo novo todo dia",C:"Gente legal e muita risada",D:"Fazer o trabalho com leveza e sem drama"}},
    {q:"Se a equipe se encontrasse numa festa, qual seria o seu papel?",o:{A:"Quem organiza tudo e racha a conta",B:"Quem chega sem avisar e vira o centro da conversa",C:"Quem apresenta todo mundo e puxa o parabéns",D:"Quem fica pertinho da mesa de comida"}},
    {q:"Chega uma mensagem de trabalho às 22h. O que você faz?",o:{A:"Anoto e respondo no horário comercial",B:"Respondo na hora e perco o sono pensando nela",C:"Respondo com um emoji e um “bom descanso!”",D:"Nem vi, o celular está no modo não perturbe"}},
    {q:"Como está o seu celular, de verdade?",o:{A:"Tudo silenciado, menos o essencial",B:"3.847 mensagens não lidas e eu sei de todas",C:"Só notificação de gente querida e do grupo da equipe",D:"Que notificações?"}},
    {q:"O fim de ano chegou. Qual é a sua lista de 2027?",o:{A:"Planilha de metas já pronta e com cores",B:"Ideias soltas em 14 lugares diferentes",C:"Mensagem de feliz ano novo para cada colega",D:"Vou ver o que o ano me traz"}},
    {q:"Você mandou uma mensagem no grupo errado. E aí?",o:{A:"Apago e corrijo em segundos, fingindo que nada aconteceu",B:"Entro em pânico e deixo lá",C:"Assumo, rio e peço desculpa com um sticker",D:"Deixo pra lá, daqui a pouco ninguém lembra"}},
    {q:"Qual foi a frase que você mais disse em 2026?",o:{A:"“Vamos alinhar?”",B:"“Já volto, só vou testar uma coisa.”",C:"“Como você está?”",D:"“Calma, vai dar certo.”"}}
  ]
};

// Ordem fixa das opções de cada pergunta no modo ao vivo (igual no telão e nos celulares,
// mas embaralhada para a letra do perfil não seguir sempre a mesma posição).
window.QUIZ.order = function (i) {
  var a = ["A", "B", "C", "D"], s = ((i + 1) * 2654435761) >>> 0;
  function rnd() {
    s = (s + 0x6D2B79F5) >>> 0;
    var t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  for (var k = 3; k > 0; k--) {
    var j = Math.floor(rnd() * (k + 1)), x = a[k];
    a[k] = a[j]; a[j] = x;
  }
  return a;
};
