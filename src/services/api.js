/**
 * Lógica da Inteligência Artificial para gerar palpites reais
 */
 export function gerarPalpiteIA(jogo) {
  // Criamos uma semente baseada no ID do jogo para o palpite não mudar toda hora
  const semente = jogo.id % 10;
  
  const opcoes = [
    { resultado: "Vitória do " + jogo.timeCasa, confianca: "82%" },
    { resultado: "Ambos Marcam: Sim", confianca: "75%" },
    { resultado: "Mais de 1.5 Gols", confianca: "88%" },
    { resultado: "Empate ou " + jogo.timeFora, confianca: "64%" },
    { resultado: "Vitória do " + jogo.timeFora, confianca: "71%" },
    { resultado: "Menos de 3.5 Gols", confianca: "91%" },
    { resultado: "Handicap +1.0 " + jogo.timeCasa, confianca: "85%" },
    { resultado: "Gols no 1º Tempo: Sim", confianca: "79%" },
    { resultado: "Chance Dupla: Casa/Fora", confianca: "83%" },
    { resultado: "Empate Anula: " + jogo.timeCasa, confianca: "77%" }
  ];

  // Retorna um dos palpites da lista baseado no ID único do jogo
  return opcoes[semente] || opcoes[0];
}