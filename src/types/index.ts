export interface UserProgress {
  xp: number
  level: number
  levelName: string
  streak: number
  lastActiveDate: string | null
  activeDates: string[]
  abasConcluidas: Record<string, string[]> // moduloId -> array de nomes de aba concluídas
  quizScores: Record<string, number>
  badges: string[]
  watchlist: string[]
  goals: Goal[]
  onboardingDone: boolean
  riskProfile: 'conservador' | 'moderado' | 'agressivo' | null
  itensRevisao: ItemRevisao[]
  perfilPessoal: { nome: string; emoji: string | null; cor: string }
  historicoXpRecente: { xp: number; timestamp: number }[] // usado para anti-grinding
}

export interface ItemRevisao {
  id: string
  tipo: 'flashcard' | 'quiz'
  moduloId: string
  moduloTitulo: string
  card?: Flashcard
  pergunta?: QuizQuestion
}

export interface Goal {
  id: string
  name: string
  targetAmount: number
  currentAmount: number
  deadline: string | null
  createdAt: string
}

export interface Trilha {
  id: string
  numero: number
  nome: string
  descricao: string
  iconName: string
  cor: string
  moduloIds: string[]
}

// As 6 abas de conteúdo de um módulo (Casos Reais foi removida do escopo)
export type NomeAba = 'Aprender' | 'Mapa Mental' | 'Simulação' | 'Resumo' | 'Teste' | 'FAQ'
export const TODAS_ABAS: NomeAba[] = ['Aprender', 'Mapa Mental', 'Simulação', 'Resumo', 'Teste', 'FAQ']
export const ABAS_MARCAVEIS: NomeAba[] = ['Aprender', 'Mapa Mental', 'Simulação', 'Resumo', 'FAQ'] // Teste exige quiz de verdade
export const XP_POR_ABA = Math.round(100 / TODAS_ABAS.length)

export const CORES_NIVEL: Record<NonNullable<Modulo['nivel']>, string> = {
  iniciante: '#22C55E',
  intermediario: '#FFC93C',
  avancado: '#EC4899',
}
export const LABELS_NIVEL: Record<NonNullable<Modulo['nivel']>, string> = {
  iniciante: 'Iniciante',
  intermediario: 'Intermediário',
  avancado: 'Avançado',
}

export interface Modulo {
  id: string
  trilhaId: string
  numero: number
  titulo: string
  subtitulo: string
  iconName: string
  duracaoMin: number

  // --- Melhorias do blueprint (todas opcionais, retrocompatíveis) ---
  nivel?: 'iniciante' | 'intermediario' | 'avancado' // chip colorido no card do módulo
  preRequisitos?: string[] // ids de outros módulos recomendados antes deste
  objetivoAprendizagem?: string // frase de ação, aparece em itálico ciano no topo da aba Aprender
  erroFatal?: string // o único erro que faz a pessoa perder dinheiro de verdade — card vermelho destacado
  numeroChave?: { valor: string; legenda: string } // número grande logo abaixo de "Por que importa"
  glossarioDoModulo?: string[] // termos que este módulo alimenta no Glossário
  proximoPasso?: { moduloId: string; motivo: string } // sugestão de continuidade no fim da aba FAQ

  aprender: {
    oQueE: string
    porQueImporta: string
    naPratica: string
    passoAPasso: string[]
    errosComuns: string[]
    comparativo?: { titulo: string; linhas: { label: string; valor: string }[] }
    checklist: string[]
    livroRelacionado?: { livroId: string; textoConexao: string }
    naoConfundirCom?: { moduloId: string; diferenca: string }[] // bloco curto delimitando fronteira com módulos vizinhos
  }
  mapaMental: MindMapNode
  simulacao: {
    calculadoraRelacionada: string | null // null quando o módulo usa Cenário Guiado em vez de calculadora
    intro: string
    passos: string[]
    exemploGuiado: string
    cenarioGuiado?: { pergunta: string; opcoes: { texto: string; resultado: string }[] }[] // usado quando calculadoraRelacionada é null
  }
  flashcards: Flashcard[]
  quiz: QuizQuestion[]
  faq: { pergunta: string; resposta: string }[]
}

// Mapa mental: ramo -> filho -> netos (opcional). Filho aceita string simples (formato original,
// 2 níveis) ou objeto com desc/netos (formato do blueprint, até 3 níveis) — ambos convivem.
export type MindMapFilho = string | { label: string; desc?: string; netos?: { label: string; desc: string }[] }

export interface MindMapNode {
  label: string
  subtitulo?: string
  ramos: { id: string; label: string; cor: string; resumo?: string; filhos: MindMapFilho[] }[]
}

export interface Flashcard {
  id: string
  frente: string
  verso: string
}

export interface QuizQuestion {
  pergunta: string
  alternativas: string[]
  correta: number
  explicacao: string
}

export interface Badge {
  id: string
  nome: string
  descricao: string
  iconName: string
  cor: string
  condicao: (stats: BadgeStats) => boolean
}

export interface BadgeStats {
  modulosCompletos: number
  streak: number
  maiorSequenciaAcertos: number
  trilhasCompletas: number
  itensRevisados: number
  livrosAbertos: number
  nivel: number
  calculadorasUsadas: number
  perfisCarteiraVistos: number
  desafiosCompletos: number
  xp: number
}

export interface Livro {
  id: string
  titulo: string
  autor: string
  cor: string
  paraQuem: string
  ideias: string[]
  resumoCompleto: { secao: string; texto: string }[]
  categoria: 'educacao-financeira' | 'vendas-persuasao'
}

export interface GlossarioTermo {
  termo: string
  def: string
  modulo?: string
}

export interface PerfilCarteira {
  nome: string
  cor: string
  descricao: string
  alocacao: { classe: string; pct: number; cor: string }[]
  retornoMensalEstimado: number
}

