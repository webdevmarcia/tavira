// =======================================
// EQUIPA — horários, cores e tarefas
// Editar aqui todas as semanas.
// =======================================

// Período das tarefas atuais (aparece no topo da página Tarefas)
export const periodoTarefas = "22 a 27 de dezembro";

export const empregados = [
  {
    nome: "Álvaro", cor: "#98FB98", diurno: "10:00 - 15:30", noturno: "18:30 - 23:00", direto: false,
    tarefas: ["Montar a sala de dentro", "Talheres de manhã", "Varrer o chão", "Limpar os sofás", "Guardanapos"],
  },
  {
    nome: "Carolina", cor: "#facc15", diurno: "10:00 - 15:30", noturno: "18:30 - 23:00", direto: false,
    tarefas: ["Couvert e sobremesas", "Apoiar as salas, se possível", "Limpar o balcão", "Fornecer águas e sumos", "Limpar a arca dos gelados e sobremesas"],
  },
  {
    nome: "Emanuel", cor: "#4169E1", diurno: "11:30 - 19:30", noturno: "—", direto: true,
    tarefas: ["Talheres à tarde", "Apoio a montar as salas", "Limpar o aquário"],
  },
  {
    nome: "João", cor: "#DC143C", diurno: "10:00 - 15:30", noturno: "—", direto: false,
    tarefas: ["Limpar a garrafeira (sexta de manhã)", "Montar a sala de vidro", "Reposição à tarde", "Lavar os caixotes (sexta à tarde)"],
  },
  {
    nome: "Ludmila", cor: "#87CEFA", diurno: "11:00 - 20:30", noturno: "—", direto: true,
    tarefas: ["Casas de banho", "Limpar a casinha (quarta)", "Limpar os vidros", "Limpar os aparadores (quinta)"],
  },
  {
    nome: "Márcia", cor: "#DA70D6", diurno: "11:00 - 23:30", noturno: "—", direto: true,
    tarefas: ["Ver reservas", "Montra (manhã e noite)", "Limpar a fossa (quarta)", "Talheres à tarde", "Esfregar o chão (quinta)", "Lavar os panos"],
  },
  {
    nome: "Niki", cor: "#14b8a6", diurno: "10:30 - 16:00", noturno: "19:00 - 23:30", direto: false,
    tarefas: ["Limpar a área da copa (quarta)", "Limpar o segundo andar (quinta)", "Arrumar os guardanapos/sacos no armazém", "Limpar mesas e cadeiras (domingo)", "Lavar o chão"],
  },
  {
    nome: "Osmar", cor: "#FFA500", diurno: "10:00 - 15:30", noturno: "18:30 - 23:00", direto: false,
    tarefas: ["Barris lá fora", "Barris lá dentro", "Reposição de manhã", "Montar a sala de vidro de manhã", "Lixo à noite"],
  },
  {
    nome: "Patrícia", cor: "#FA8072", diurno: "10:30 - 16:00", noturno: "19:00 - 23:30", direto: false,
    tarefas: ["Lavar os copos", "Fornecer bebidas", "Limpeza geral no bar (quarta)", "Limpar as prateleiras do bar", "Limpar as arcas e frigoríficos do bar"],
  },
  {
    nome: "Valéria", cor: "#a855f7", diurno: "—", noturno: "19:30 - fecho", direto: false,
    tarefas: ["Limpar as cadeiras de bebé", "Menus, frapés e galheteiros", "Reposição à noite", "Limpar mesas e cadeiras da sala de vidro (domingo)", "Organizar a sala de vidro à noite"],
  },
];

// Momentos-chave do dia (usados no Início)
export const momentosDia = [
  { hora: "11:25", fim: "11:55", titulo: "Almoço da equipa" },
  { hora: "12:00", titulo: "Serviço de almoço — todos nos postos" },
  { hora: "18:25", fim: "18:55", titulo: "Jantar da equipa" },
  { hora: "19:00", titulo: "Serviço de jantar — todos nos postos" },
];
