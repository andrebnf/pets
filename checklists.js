// ============================================================
// EDITE AQUI os itens das checklists.
//
// Cada item:
//   id:    identificador único (não mude depois de usar, senão perde o histórico)
//   texto: o que fazer
//   nota:  (opcional) detalhe extra
//   cada:  (opcional) a cada quantos dias. Padrão = 1 (todo dia).
//          Ex.: cada: 2 => dia sim, dia não. cada: 7 => uma vez por semana.
//   opcional: true => mostra a etiqueta "Opcional" e não conta no progresso do dia.
//   alterna: (opcional) nome de um grupo. Itens com o mesmo "alterna" se
//          revezam: só um deles aparece por dia, na ordem da lista.
//   guia:  (opcional) mostra o botão "Guia" com o passo a passo:
//          { intro: "texto opcional", imagem: "imagem geral opcional",
//            passos: [{ texto, imagem }, { aviso: "alerta em vermelho" }] }
//          As imagens ficam em img/guias/. Se a imagem ainda não existir,
//          aparece "Foto em breve".
// ============================================================

window.CHECKLISTS = [
  {
    id: "gatos",
    titulo: "Gatos",
    emoji: "🐱",
    itens: [
      {
        id: "gatos-sache",
        texto: "Oferecer sachê",
        nota: "Colocar sachê em um pote para cada gato. Geralmente a Maju não come tudo e depois a Io termina de comer, por isso não precisa colocar muito: +/- 2 colheres de sopa para a Io, 1 colher de sopa para a Maju e 1 colher de sopa para o Cirilo. Se houver sobra, deixar em um pote ao lado do alimentador automático.",
      },
      { id: "gatos-agua", texto: "Trocar a água dos potes", cada: 2 },
      { id: "gatos-caixa", texto: "Limpar a caixa de areia" },
      { id: "gatos-potes-sache", texto: "Higienizar os potes de sachê vazios" },
      { id: "gatos-brincar", texto: "Brincar com a varinha" },
      { id: "gatos-churu", texto: "Oferecer Churu", nota: "Recomendamos 1 por dia nos primeiros dias.", opcional: true },
    ],
  },
  {
    id: "jabutis",
    titulo: "Jabutis",
    emoji: "🐢",
    itens: [
      {
        id: "jabutis-comedouro",
        texto: "Higienizar o comedouro",
        nota: "Caso tenha ficado com restos de comida do dia anterior.",
      },
      // Estes dois se alternam: um dia um, no outro dia o outro.
      {
        id: "jabutis-amora",
        texto: "Dar folhas de amora",
        nota: "Não precisa utilizar o comedouro, pode fazer dois ou três montinhos de folhas no terrário.",
        alterna: "jabutis-comida",
      },
      {
        id: "jabutis-legumes",
        texto: "Dar legumes com ração",
        alterna: "jabutis-comida",
        guia: {
          passos: [
            { texto: "Pegue uma porção de legumes da geladeira e coloque no comedouro das jabutis" },
            { texto: "Coloque um pouco de ração por cima" },
            { texto: "Borrife água umas 5 vezes por cima da ração para amolecê-la" },
            { texto: "É assim que o potinho pode ficar:", imagem: "img/guias/jabutis-legumes-pronto.jpeg" },
          ],
        },
      },
      {
        id: "jabutis-agua",
        texto: "Trocar a água do potinho",
        guia: {
          imagem: "img/guias/jabutis-piscina.webp",
          passos: [
            { texto: "Usar o pote branco que fica na pia externa" },
            { texto: "Apoiar o pote dentro do terrário" },
            { texto: "Despejar o conteúdo da piscina no pote" },
            { texto: "Descartar na privada (muitas vezes tem cocô)" },
            { texto: "Higienizar a piscina e colocar novamente no terrário" },
            { texto: "Encher com água" },
          ],
        },
      },
      { id: "jabutis-banana", texto: "Dar um pedacinho de banana", cada: 2 },
      { id: "jabutis-banho", texto: "Banho morno", cada: 3 },
      {
        id: "jabutis-sol",
        texto: "Conferir se a lâmpada de aquecimento está ligada",
        nota: "Não encoste a mão na lâmpada!",
        guia: {
          imagem: "img/guias/jabutis-lampada.webp",
          passos: [
            { texto: "Abra a tampa do terrário" },
            { texto: "Aproxime a mão da lâmpada de cerâmica" },
            { aviso: "Não encoste na lâmpada! Risco de queimadura." },
            { texto: "Se não estiver nem um pouco quente, por favor nos avise" },
          ],
        },
      },
      {
        id: "jabutis-limpar",
        texto: "Limpar o terrário",
        nota: "As jabutis fazem cocô por todo o lado. Com um papel higiênico, colete os dejetos e descarte na privada ou no lixo da caixa de areia dos gatos.",
      },
    ],
  },
  {
    id: "saida",
    titulo: "Checklist de saída",
    emoji: "🚪",
    itens: [
      {
        id: "saida-pacotes",
        texto: "Não deixar pacotes de ração à mostra",
        nota: "A Maju adora rasgar esses sacos 🫠, por exemplo: sacos de ração dos gatos ou das jabutis.",
      },
      {
        id: "saida-alimentador",
        texto: "Verificar se o alimentador automático tem ração",
        nota: "Vamos deixar cheio, o que deve durar uns 5/6 dias.",
      },
      {
        id: "saida-potes-alimentador",
        texto: "Deixar os potes de ração do alimentador sempre com um pouquinho de ração",
        nota: "O alimentador tem 3 botões. Aperte o botão da direita para liberar uma porção. Aperte de novo se for pouco.",
      },
      {
        id: "saida-descongelar",
        texto: "Descongelar comida para o próximo dia, se necessário",
        nota: "Se não tiver mais legumes para as jabutis, tire do congelador e deixe na parte de baixo da geladeira.",
      },
    ],
  },
];

// Seção "Informações gerais": onde ficam as coisas.
// Cada card: titulo, imagem (em img/info/) e texto (opcional, aparece abaixo da foto).
window.INFORMACOES = [
  {
    titulo: "Sacos e limpeza",
    imagem: "img/info/sacos-e-limpeza.webp",
    texto: "Na prateleira: produtos de limpeza (caixa à esquerda), panos (no meio) e sacos de lixo (caixa à direita).",
  },
  {
    titulo: "Despensa",
    imagem: "img/info/despensa.webp",
    texto: "Prateleira de cima: ração das jabutis, ração principal dos gatos e outras rações dos gatos.\nPrateleira de baixo: sachês dos gatos e Churu.",
  },
  {
    titulo: "Areia dos gatos",
    imagem: "img/info/areia-dos-gatos.webp",
    texto: "Se precisar encher as caixas de areia dos gatos, usar o saco que fica embaixo da churrasqueira.",
  },
];
