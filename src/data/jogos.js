// src/data/jogos.js

// Esta é a nossa "Base de Dados" simulada. 
// Todos os ecrãs vão ler a informação a partir daqui!

export const baseDeDadosJogos = [
  {
    id: 101,
    campeonato: "Brasileirão Série A",
    casa: "Palmeiras",
    fora: "Flamengo",
    horario: "16:00",
    placarCasa: 1,
    placarFora: 1,
    tempo: "67'",
    status: "ao-vivo",
    leitura: "88%",
    data: "hoje",
    estatisticas: [
      { nome: 'Posse de Bola', casa: 62, fora: 38, tipo: '%' },
      { nome: 'Remates à Baliza', casa: 8, fora: 3, tipo: 'num' },
      { nome: 'Cantos', casa: 7, fora: 2, tipo: 'num' }
    ]
  },
  {
    id: 102,
    campeonato: "Brasileirão Série A",
    casa: "Grêmio",
    fora: "Internacional",
    horario: "18:30",
    placarCasa: null,
    placarFora: null,
    tempo: "18:30",
    status: "agendado",
    leitura: "68%",
    data: "hoje",
    estatisticas: []
  },
  {
    id: 201,
    campeonato: "Premier League",
    casa: "Man. City",
    fora: "Arsenal",
    horario: "12:30",
    placarCasa: null,
    placarFora: null,
    tempo: "12:30",
    status: "agendado",
    leitura: "94%",
    data: "amanha",
    estatisticas: []
  },
  {
    id: 202,
    campeonato: "Premier League",
    casa: "Liverpool",
    fora: "Chelsea",
    horario: "15:00",
    placarCasa: 2,
    placarFora: 0,
    tempo: "FIM",
    status: "finalizado",
    leitura: "81%",
    data: "amanha",
    estatisticas: [
      { nome: 'Posse de Bola', casa: 55, fora: 45, tipo: '%' },
      { nome: 'Remates à Baliza', casa: 12, fora: 4, tipo: 'num' },
      { nome: 'Cantos', casa: 8, fora: 5, tipo: 'num' }
    ]
  }
];