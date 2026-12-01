// ============================================================
// EDITE AQUI os itens das checklists.
//
// Cada item:
//   id:    identificador único (não mude depois de usar, senão perde o histórico)
//   texto: o que fazer
//   nota:  (opcional) detalhe extra
//   cada:  (opcional) a cada quantos dias. Padrão = 1 (todo dia).
//          Ex.: cada: 2 => dia sim, dia não. cada: 7 => uma vez por semana.
// ============================================================

window.CHECKLISTS = [
  {
    id: "gatos",
    titulo: "Gatos",
    emoji: "🐱",
    itens: [
      { id: "gatos-racao-manha", texto: "Colocar ração (manhã)", nota: "1 copinho medidor por pote" },
      { id: "gatos-racao-noite", texto: "Colocar ração (noite)" },
      { id: "gatos-agua", texto: "Trocar a água da fonte" },
      { id: "gatos-sache", texto: "Dar sachê", nota: "Meio sachê para cada um" },
      { id: "gatos-caixa", texto: "Limpar a caixa de areia" },
      { id: "gatos-areia-troca", texto: "Trocar toda a areia da caixa", cada: 3 },
      { id: "gatos-escovar", texto: "Escovar o pelo", cada: 2 },
      { id: "gatos-brincar", texto: "Brincar 10 minutos com a varinha" },
    ],
  },
  {
    id: "jabutis",
    titulo: "Jabutis",
    emoji: "🐢",
    itens: [
      { id: "jabutis-comida", texto: "Dar folhas e legumes", nota: "Couve, abóbora, cenoura ralada" },
      { id: "jabutis-agua", texto: "Trocar a água do potinho" },
      { id: "jabutis-fruta", texto: "Dar um pedaço de fruta", cada: 2 },
      { id: "jabutis-banho", texto: "Banho morno (10 min)", cada: 3 },
      { id: "jabutis-sol", texto: "Conferir se a lâmpada de aquecimento está ligada" },
      { id: "jabutis-limpar", texto: "Limpar o terrário", cada: 2 },
    ],
  },
  {
    id: "saida",
    titulo: "Checklist de saída",
    emoji: "🚪",
    itens: [
      { id: "saida-janelas", texto: "Fechar as janelas (deixar só a basculante aberta)" },
      { id: "saida-gatos", texto: "Conferir que os gatos não estão presos em armários/quartos" },
      { id: "saida-luzes", texto: "Apagar as luzes" },
      { id: "saida-fogao", texto: "Conferir se o fogão está desligado" },
      { id: "saida-lixo", texto: "Levar o lixo para fora", cada: 2 },
      { id: "saida-porta", texto: "Trancar a porta (duas voltas)" },
    ],
  },
];

// Seção "Possíveis problemas": problema + o que fazer.
window.PROBLEMAS = [
  {
    titulo: "Gato não comeu nada o dia inteiro",
    oQueFazer: "Tente oferecer sachê. Se continuar sem comer no dia seguinte, ligue para a veterinária.",
  },
  {
    titulo: "Vômito",
    oQueFazer: "Bola de pelo de vez em quando é normal. Se vomitar mais de 2 vezes no dia, avise a gente.",
  },
  {
    titulo: "Jabuti parado e sem comer",
    oQueFazer: "Confira se a lâmpada de aquecimento está funcionando. Lâmpada reserva no armário da área.",
  },
  {
    titulo: "Acabou a ração ou a areia",
    oQueFazer: "Tem estoque extra no armário da lavanderia.",
  },
  {
    titulo: "Emergência",
    oQueFazer: "Veterinária: (11) 0000-0000 — Clínica 24h: (11) 0000-0000 — Nós: (11) 90000-0000",
  },
];
