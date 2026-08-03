import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Calculator, TrendingDown, PiggyBank, Flag, Percent, Milestone } from 'lucide-react'
import SliderInput from '@/components/SliderInput'

const CALCULADORAS = [
  { id: 'juros-compostos', nome: 'Juros Compostos', desc: 'Veja seu dinheiro crescer com aportes constantes', Icon: Calculator, cor: '#FFC93C' },
  { id: 'regra-72', nome: 'Regra dos 72', desc: 'Em quanto tempo seu capital dobra', Icon: TrendingDown, cor: '#22C55E' },
  { id: 'dividendos', nome: 'Renda de Dividendos', desc: 'Estime sua renda passiva mensal', Icon: PiggyBank, cor: '#FFC93C' },
  { id: 'fire', nome: 'Aposentadoria (FIRE)', desc: 'Patrimônio necessário para viver de renda', Icon: Flag, cor: '#8B5CF6' },
  { id: 'conversor-taxas', nome: 'Conversor de Taxas', desc: 'Ao ano, ao mês, nominal e real', Icon: Percent, cor: '#3B82F6' },
  { id: 'primeiro-milhao', nome: 'Primeiro Milhão', desc: 'Quando você chega no R$ 1.000.000', Icon: Milestone, cor: '#FFC93C' },
  { id: 'planejador-metas', nome: 'Planejador de Metas', desc: 'Quanto guardar por mês para uma meta', Icon: Flag, cor: '#EC4899' },
]

export default function FerramentasPage() {
  const navigate = useNavigate()
  const [ativa, setAtiva] = useState<string | null>(null)

  if (ativa) {
    return <CalculadoraRouter id={ativa} onBack={() => setAtiva(null)} />
  }

  return (
    <div className="px-4 pt-5 pb-28">
      <button onClick={() => navigate('/carteira')} className="flex items-center gap-1 text-slate-400 text-[13px] font-semibold mb-3.5">
        <ChevronLeft size={16} /> Carteira
      </button>
      <h1 className="text-xl font-display font-extrabold text-white">Ferramentas</h1>
      <p className="text-xs text-slate-500 mt-1 mb-4">7 calculadoras para planejar sua vida financeira</p>

      <div className="flex flex-col gap-2.5">
        {CALCULADORAS.map((c) => (
          <motion.button
            key={c.id}
            whileTap={{ scale: 0.98 }}
            onClick={() => setAtiva(c.id)}
            className="flex items-center gap-3 card-surface rounded-2xl p-3.5 text-left"
          >
            <div className="w-[42px] h-[42px] rounded-2xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${c.cor}1A` }}>
              <c.Icon size={19} style={{ color: c.cor }} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13.5px] font-bold text-white">{c.nome}</p>
              <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{c.desc}</p>
            </div>
            <ChevronRight size={17} className="text-slate-500 shrink-0" />
          </motion.button>
        ))}
      </div>
    </div>
  )
}

function CalcShell({ onBack, icon: Icon, iconColor, titulo, subtitulo, children }: any) {
  return (
    <div className="px-4 pt-5 pb-28">
      <button onClick={onBack} className="flex items-center gap-1 text-slate-400 text-[13px] font-semibold mb-3.5">
        <ChevronLeft size={16} /> Voltar
      </button>
      <div className="flex items-center gap-2.5 mb-5">
        <div className="w-[42px] h-[42px] rounded-2xl flex items-center justify-center" style={{ backgroundColor: `${iconColor}1A` }}>
          <Icon size={20} style={{ color: iconColor }} />
        </div>
        <div>
          <h1 className="text-[17px] font-display font-extrabold text-white">{titulo}</h1>
          <p className="text-[11px] text-slate-500 mt-0.5">{subtitulo}</p>
        </div>
      </div>
      {children}
    </div>
  )
}

function ResultCard({ label, value, sub, color }: { label: string; value: string; sub?: string; color: string }) {
  return (
    <motion.div
      key={value}
      initial={{ opacity: 0.6, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.25 }}
      className="rounded-[20px] p-5 mb-4"
      style={{ background: `linear-gradient(135deg, ${color}1A, #3B82F61A)`, border: `1px solid ${color}44` }}
    >
      <p className="text-[11px] text-slate-400">{label}</p>
      <p className="text-[26px] font-display font-extrabold text-white mt-1">{value}</p>
      {sub && (
        <p className="text-xs font-semibold mt-2" style={{ color }}>
          {sub}
        </p>
      )}
    </motion.div>
  )
}

function CalculadoraRouter({ id, onBack }: { id: string; onBack: () => void }) {
  switch (id) {
    case 'juros-compostos':
      return <CalcJurosCompostos onBack={onBack} />
    case 'regra-72':
      return <CalcRegra72 onBack={onBack} />
    case 'dividendos':
      return <CalcDividendos onBack={onBack} />
    case 'fire':
      return <CalcFire onBack={onBack} />
    case 'conversor-taxas':
      return <CalcConversorTaxas onBack={onBack} />
    case 'primeiro-milhao':
      return <CalcPrimeiroMilhao onBack={onBack} />
    case 'planejador-metas':
      return <CalcPlanejadorMetas onBack={onBack} />
    default:
      return null
  }
}

function fmt(v: number) {
  return 'R$ ' + Math.round(v).toLocaleString('pt-BR')
}

function CalcJurosCompostos({ onBack }: { onBack: () => void }) {
  const [aporteInicial, setAporteInicial] = useState(1000)
  const [aporteMensal, setAporteMensal] = useState(200)
  const [taxaMensal, setTaxaMensal] = useState(0.8)
  const [anos, setAnos] = useState(20)

  const meses = anos * 12
  let saldo = aporteInicial
  let totalInvestido = aporteInicial
  const historico: { ano: number; saldo: number }[] = [{ ano: 0, saldo: aporteInicial }]
  for (let m = 1; m <= meses; m++) {
    saldo = saldo * (1 + taxaMensal / 100) + aporteMensal
    totalInvestido += aporteMensal
    if (m % 12 === 0) historico.push({ ano: m / 12, saldo: Math.round(saldo) })
  }
  const totalJuros = saldo - totalInvestido

  return (
    <CalcShell onBack={onBack} icon={Calculator} iconColor="#FFC93C" titulo="Juros Compostos" subtitulo="Simule o crescimento do seu dinheiro ao longo do tempo">
      <div className="flex flex-col gap-4 mb-5">
        <SliderInput label="Aporte inicial" value={aporteInicial} onChange={setAporteInicial} min={0} max={50000} step={100} prefix="R$ " />
        <SliderInput label="Aporte mensal" value={aporteMensal} onChange={setAporteMensal} min={0} max={5000} step={50} prefix="R$ " />
        <SliderInput label="Taxa de juros" value={taxaMensal} onChange={setTaxaMensal} min={0.1} max={2} step={0.05} suffix="% ao mês" decimals={2} />
        <SliderInput label="Prazo" value={anos} onChange={setAnos} min={1} max={40} step={1} suffix=" anos" />
      </div>
      <ResultCard label="Valor final estimado" value={fmt(saldo)} sub={`Investido: ${fmt(totalInvestido)} · Juros: ${fmt(totalJuros)}`} color="#00D4FF" />
      <div className="rounded-2xl overflow-hidden border border-border">
        {[5, 10, 15, 20, anos]
          .filter((a, i, arr) => a <= anos && arr.indexOf(a) === i)
          .sort((a, b) => a - b)
          .map((ano, i) => {
            const ponto = historico.find((h) => h.ano === ano) || historico[historico.length - 1]
            return (
              <div key={ano} className={`flex justify-between px-3.5 py-2.5 ${i % 2 === 0 ? 'bg-bg-card' : 'bg-bg-card/50'}`}>
                <span className="text-xs text-slate-300">Ano {ano}</span>
                <span className="text-xs font-bold text-white">{fmt(ponto.saldo)}</span>
              </div>
            )
          })}
      </div>
    </CalcShell>
  )
}

function CalcRegra72({ onBack }: { onBack: () => void }) {
  const [taxa, setTaxa] = useState(10.75)
  const anos = (72 / taxa).toFixed(1)
  const anosPoupanca = (72 / 6).toFixed(1)
  return (
    <CalcShell onBack={onBack} icon={TrendingDown} iconColor="#22C55E" titulo="Regra dos 72" subtitulo="Em quanto tempo seu dinheiro dobra">
      <div className="mb-5">
        <SliderInput label="Taxa de juros ao ano" value={taxa} onChange={setTaxa} min={1} max={30} step={0.25} suffix="% a.a." decimals={2} />
      </div>
      <ResultCard label="Tempo para dobrar o capital" value={`${anos} anos`} sub="À Selic atual (~10,75% a.a.)" color="#22C55E" />
      <div className="rounded-2xl overflow-hidden border border-border">
        <div className="flex justify-between px-3.5 py-2.5 bg-bg-card">
          <span className="text-xs text-slate-300">Na taxa escolhida</span>
          <span className="text-xs font-bold text-white">{anos} anos</span>
        </div>
        <div className="flex justify-between px-3.5 py-2.5 bg-bg-card/50">
          <span className="text-xs text-slate-300">Na poupança (~6% a.a.)</span>
          <span className="text-xs font-bold text-white">{anosPoupanca} anos</span>
        </div>
      </div>
    </CalcShell>
  )
}

function CalcDividendos({ onBack }: { onBack: () => void }) {
  const [patrimonio, setPatrimonio] = useState(100000)
  const [yieldAnual, setYieldAnual] = useState(8)
  const rendaAnual = patrimonio * (yieldAnual / 100)
  const rendaMensal = rendaAnual / 12
  return (
    <CalcShell onBack={onBack} icon={PiggyBank} iconColor="#FFC93C" titulo="Renda de Dividendos" subtitulo="Estime sua renda passiva mensal">
      <div className="flex flex-col gap-4 mb-5">
        <SliderInput label="Patrimônio investido" value={patrimonio} onChange={setPatrimonio} min={1000} max={2000000} step={1000} prefix="R$ " />
        <SliderInput label="Dividend Yield anual" value={yieldAnual} onChange={setYieldAnual} min={1} max={15} step={0.5} suffix="% a.a." decimals={1} />
      </div>
      <ResultCard label="Renda mensal estimada" value={fmt(rendaMensal)} sub={`${fmt(rendaAnual)} por ano`} color="#FFC93C" />
      <p className="text-[11.5px] text-slate-500 leading-relaxed">
        Estimativa baseada em yield constante — na prática, dividendos variam mês a mês conforme os resultados das empresas ou FIIs.
      </p>
    </CalcShell>
  )
}

function CalcFire({ onBack }: { onBack: () => void }) {
  const [gastoMensal, setGastoMensal] = useState(5000)
  const [aporteMensal, setAporteMensal] = useState(1500)
  const [taxaMensal, setTaxaMensal] = useState(0.8)
  const patrimonioNecessario = (gastoMensal * 12) / 0.04
  let saldo = 0
  let meses = 0
  while (saldo < patrimonioNecessario && meses < 720) {
    saldo = saldo * (1 + taxaMensal / 100) + aporteMensal
    meses++
  }
  const anosResult = Math.floor(meses / 12)
  const mesesRestantes = meses % 12
  return (
    <CalcShell onBack={onBack} icon={Flag} iconColor="#8B5CF6" titulo="Aposentadoria (FIRE)" subtitulo="Patrimônio necessário para viver de renda">
      <div className="flex flex-col gap-4 mb-5">
        <SliderInput label="Gasto mensal desejado" value={gastoMensal} onChange={setGastoMensal} min={1000} max={30000} step={100} prefix="R$ " />
        <SliderInput label="Aporte mensal atual" value={aporteMensal} onChange={setAporteMensal} min={0} max={10000} step={50} prefix="R$ " />
        <SliderInput label="Taxa de retorno" value={taxaMensal} onChange={setTaxaMensal} min={0.3} max={2} step={0.05} suffix="% ao mês" decimals={2} />
      </div>
      <ResultCard label="Patrimônio necessário" value={fmt(patrimonioNecessario)} sub="Regra dos 4% ao ano" color="#8B5CF6" />
      <div className="p-3.5 rounded-2xl card-surface">
        <p className="text-[11px] text-slate-500">No ritmo atual de aportes, você chega lá em</p>
        <p className="text-base font-bold text-white mt-1">
          {meses >= 720 ? 'mais de 60 anos' : `${anosResult} anos${mesesRestantes ? ` e ${mesesRestantes} meses` : ''}`}
        </p>
      </div>
    </CalcShell>
  )
}

function CalcConversorTaxas({ onBack }: { onBack: () => void }) {
  const [taxaAno, setTaxaAno] = useState(10.75)
  const [ipca, setIpca] = useState(4.5)
  const taxaMes = (Math.pow(1 + taxaAno / 100, 1 / 12) - 1) * 100
  const taxaReal = ((1 + taxaAno / 100) / (1 + ipca / 100) - 1) * 100
  return (
    <CalcShell onBack={onBack} icon={Percent} iconColor="#3B82F6" titulo="Conversor de Taxas" subtitulo="Ao ano, ao mês, nominal e real">
      <div className="flex flex-col gap-4 mb-5">
        <SliderInput label="Taxa ao ano (nominal)" value={taxaAno} onChange={setTaxaAno} min={0.5} max={30} step={0.25} suffix="% a.a." decimals={2} />
        <SliderInput label="IPCA (inflação) estimado" value={ipca} onChange={setIpca} min={0} max={15} step={0.1} suffix="% a.a." decimals={1} />
      </div>
      <ResultCard label="Equivalente ao mês" value={`${taxaMes.toFixed(3)}%`} color="#3B82F6" />
      <div className="rounded-2xl p-4" style={{ background: '#22C55E14', border: '1px solid #22C55E44' }}>
        <p className="text-[11px] text-slate-400">Taxa real (descontando IPCA)</p>
        <p className="text-[22px] font-display font-extrabold text-white mt-1">{taxaReal.toFixed(2)}% a.a.</p>
      </div>
    </CalcShell>
  )
}

function CalcPrimeiroMilhao({ onBack }: { onBack: () => void }) {
  const [aporteMensal, setAporteMensal] = useState(1000)
  const [taxaMensal, setTaxaMensal] = useState(0.8)
  let saldo = 0
  let meses = 0
  const marcos: Record<number, number> = {}
  while (saldo < 1000000 && meses < 720) {
    saldo = saldo * (1 + taxaMensal / 100) + aporteMensal
    meses++
    ;[100000, 250000, 500000].forEach((marco) => {
      if (!marcos[marco] && saldo >= marco) marcos[marco] = meses
    })
  }
  const anosResult = Math.floor(meses / 12)
  const mesesRestantes = meses % 12
  return (
    <CalcShell onBack={onBack} icon={Milestone} iconColor="#FFC93C" titulo="Simulador do Primeiro Milhão" subtitulo="Quando você chega lá, com marcos no caminho">
      <div className="flex flex-col gap-4 mb-5">
        <SliderInput label="Aporte mensal" value={aporteMensal} onChange={setAporteMensal} min={50} max={10000} step={50} prefix="R$ " />
        <SliderInput label="Taxa de retorno" value={taxaMensal} onChange={setTaxaMensal} min={0.3} max={2} step={0.05} suffix="% ao mês" decimals={2} />
      </div>
      <ResultCard
        label="Seu primeiro milhão em"
        value={meses >= 720 ? '60+ anos' : `${anosResult}a ${mesesRestantes}m`}
        sub="Mantendo o aporte constante"
        color="#FFC93C"
      />
      <div className="rounded-2xl overflow-hidden border border-border">
        {[100000, 250000, 500000].map((marco, i) => (
          <div key={marco} className={`flex justify-between px-3.5 py-2.5 ${i % 2 === 0 ? 'bg-bg-card' : 'bg-bg-card/50'}`}>
            <span className="text-xs text-slate-300">{fmt(marco)}</span>
            <span className="text-xs font-bold text-white">
              {marcos[marco] ? `${Math.floor(marcos[marco] / 12)}a ${marcos[marco] % 12}m` : '—'}
            </span>
          </div>
        ))}
      </div>
    </CalcShell>
  )
}

function CalcPlanejadorMetas({ onBack }: { onBack: () => void }) {
  const [metaValor, setMetaValor] = useState(50000)
  const [prazoAnos, setPrazoAnos] = useState(5)
  const [taxaMensal, setTaxaMensal] = useState(0.8)
  const meses = prazoAnos * 12
  const i = taxaMensal / 100
  const aporteNecessario = i === 0 ? metaValor / meses : (metaValor * i) / (Math.pow(1 + i, meses) - 1)
  return (
    <CalcShell onBack={onBack} icon={Flag} iconColor="#EC4899" titulo="Planejador de Metas" subtitulo="Quanto guardar por mês para chegar lá">
      <div className="flex flex-col gap-4 mb-5">
        <SliderInput label="Valor da meta" value={metaValor} onChange={setMetaValor} min={1000} max={1000000} step={500} prefix="R$ " />
        <SliderInput label="Prazo" value={prazoAnos} onChange={setPrazoAnos} min={1} max={30} step={1} suffix=" anos" />
        <SliderInput label="Taxa de retorno" value={taxaMensal} onChange={setTaxaMensal} min={0.3} max={2} step={0.05} suffix="% ao mês" decimals={2} />
      </div>
      <ResultCard label="Aporte mensal necessário" value={fmt(aporteNecessario)} sub={`Para juntar ${fmt(metaValor)} em ${prazoAnos} anos`} color="#EC4899" />
    </CalcShell>
  )
}
