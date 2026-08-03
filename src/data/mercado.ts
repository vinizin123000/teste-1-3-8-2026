// Todos os dados aqui são mockados — estrutura pronta para receber APIs reais
// (Brapi, AwesomeAPI, BrasilAPI, CoinGecko) quando essa etapa for implementada.

export interface Mercado {
  id: string
  nome: string
  valor: string
  delta: string
  up: boolean | null
  iconName: string
  cor: string
  noticias: { titulo: string; fonte: string; tempo: string }[]
}

export function buildMercados(): Mercado[] {
  return [
    {
      id: 'bolsa',
      nome: 'Bolsa de Valores',
      valor: '134.281 pts',
      delta: '+0,82%',
      up: true,
      iconName: 'BarChart3',
      cor: '#00D4FF',
      noticias: [
        { titulo: 'Ibovespa fecha em alta puxado por bancos e commodities', fonte: 'InfoMoney', tempo: 'há 2h' },
        { titulo: 'Petrobras anuncia novo plano de investimentos para 2027', fonte: 'Valor Econômico', tempo: 'há 4h' },
        { titulo: 'Vale sobe 3% após dados de exportação da China', fonte: 'InfoMoney', tempo: 'há 5h' },
      ],
    },
    {
      id: 'dolar',
      nome: 'Dólar',
      valor: 'R$ 5,42',
      delta: '-0,31%',
      up: false,
      iconName: 'DollarSign',
      cor: '#22C55E',
      noticias: [
        { titulo: 'Dólar recua com expectativa de corte de juros nos EUA', fonte: 'Reuters Brasil', tempo: 'há 1h' },
        { titulo: 'Banco Central intervém no câmbio pela terceira vez no mês', fonte: 'Valor Econômico', tempo: 'há 6h' },
      ],
    },
    {
      id: 'selic',
      nome: 'Juros e Inflação',
      valor: 'Selic 10,75%',
      delta: 'estável',
      up: null,
      iconName: 'Landmark',
      cor: '#FFC93C',
      noticias: [
        { titulo: 'Copom mantém Selic e sinaliza cautela para próxima reunião', fonte: 'InfoMoney', tempo: 'há 3h' },
        { titulo: 'IPCA de junho vem abaixo do esperado pelo mercado', fonte: 'Valor Econômico', tempo: 'há 1d' },
      ],
    },
    {
      id: 'cripto',
      nome: 'Criptomoedas',
      valor: 'BTC $67.230',
      delta: '+2,14%',
      up: true,
      iconName: 'Bitcoin',
      cor: '#8B5CF6',
      noticias: [
        { titulo: 'Bitcoin se aproxima de máxima histórica após fluxo de ETFs', fonte: 'CriptoFacil', tempo: 'há 30min' },
        { titulo: 'Ethereum sobe com atualização de rede', fonte: 'InfoMoney', tempo: 'há 2h' },
      ],
    },
  ]
}

export const TICKER_TAPE_ITENS = [
  { label: 'IBOV', valor: '134.281', delta: '+0,82%', up: true },
  { label: 'USD', valor: '5,42', delta: '-0,31%', up: false },
  { label: 'EUR', valor: '5,89', delta: '+0,12%', up: true },
  { label: 'BTC', valor: '$67.230', delta: '+2,14%', up: true },
  { label: 'Selic', valor: '10,75%', delta: 'estável', up: null as boolean | null },
  { label: 'IFIX', valor: '3.412', delta: '+0,45%', up: true },
]

export const RANKING_ALTAS = [
  { ticker: 'CSNA3', preco: 'R$ 14,82', delta: '+5,3%' },
  { ticker: 'USIM5', preco: 'R$ 7,21', delta: '+4,1%' },
  { ticker: 'MGLU3', preco: 'R$ 2,15', delta: '+3,8%' },
  { ticker: 'BBAS3', preco: 'R$ 26,40', delta: '+2,9%' },
  { ticker: 'GGBR4', preco: 'R$ 18,63', delta: '+2,4%' },
]
export const RANKING_BAIXAS = [
  { ticker: 'AZUL4', preco: 'R$ 4,12', delta: '-4,7%' },
  { ticker: 'CVCB3', preco: 'R$ 1,89', delta: '-3,9%' },
  { ticker: 'COGN3', preco: 'R$ 2,34', delta: '-3,1%' },
  { ticker: 'PETZ3', preco: 'R$ 5,67', delta: '-2,6%' },
  { ticker: 'YDUQ3', preco: 'R$ 11,90', delta: '-2,2%' },
]

export const SETORES_HEATMAP = [
  { nome: 'Bancos', variacao: 1.8 },
  { nome: 'Commodities', variacao: -0.9 },
  { nome: 'Energia', variacao: 0.6 },
  { nome: 'Varejo', variacao: -2.3 },
  { nome: 'Tecnologia', variacao: 2.1 },
  { nome: 'Saúde', variacao: 0.2 },
  { nome: 'Industrial', variacao: -0.4 },
  { nome: 'Imobiliário', variacao: 1.1 },
  { nome: 'Telecom', variacao: -0.1 },
]

export const CALENDARIO_ECONOMICO = [
  { dia: 'Seg', evento: 'Ata do Copom', relevancia: 'alta' as const },
  { dia: 'Ter', evento: 'IPCA-15 (prévia da inflação)', relevancia: 'alta' as const },
  { dia: 'Qua', evento: 'Payroll dos EUA', relevancia: 'media' as const },
  { dia: 'Qui', evento: 'Decisão de juros do Fed', relevancia: 'alta' as const },
  { dia: 'Sex', evento: 'PIB trimestral (Brasil)', relevancia: 'media' as const },
]

export const TICKERS_DISPONIVEIS = ['PETR4', 'ITUB4', 'MXRF11', 'VALE3', 'BBAS3', 'MGLU3', 'HGLG11', 'WEGE3', 'ABEV3', 'TAEE11']
