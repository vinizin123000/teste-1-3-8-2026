import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Flame, ChevronRight, RotateCw, Zap, Lock, Radar } from 'lucide-react'
import ProgressRing from '@/components/ProgressRing'
import TrilhaCard from '@/components/TrilhaCard'
import NexusLogo from '@/components/NexusLogo'
import { useUserProgress } from '@/hooks/useUserProgress'
import { TRILHAS } from '@/data/trilhas'
import { MODULOS } from '@/data/modulos'

const FRASES_MOTIVADORAS = [
  { texto: 'Ativo é o que coloca dinheiro no seu bolso. Hoje é um bom dia para escolher construir um.', fonte: 'Pai Rico, Pai Pobre' },
  { texto: "A pergunta certa não é 'posso comprar isso', é 'o que posso fazer para comprar isso'.", fonte: 'Pai Rico, Pai Pobre' },
  { texto: 'Quem entende como o dinheiro funciona deixa de ser refém do medo e da ambição.', fonte: 'Pai Rico, Pai Pobre' },
  { texto: 'O dinheiro que você não entende hoje é a dívida que alguém vai cobrar amanhã.', fonte: 'Nexus Finance' },
]

const MODULOS_PARA_DESAFIO = 1 // hoje só há 1 módulo real; subir conforme mais forem adicionados

function getSaudacao() {
  const hora = new Date().getHours()
  if (hora < 12) return 'Bom dia'
  if (hora < 18) return 'Boa tarde'
  return 'Boa noite'
}

export default function HomePage() {
  const navigate = useNavigate()
  const { progress, levelInfo, isModuloCompleto } = useUserProgress()
  const modulosCompletos = Object.values(progress.abasConcluidas).filter((abas) => abas.length === 6).length
  const desafioDisponivel = modulosCompletos >= MODULOS_PARA_DESAFIO
  const nivelDesafio = Math.min(3, Math.floor(modulosCompletos / 3) + 1)
  const perguntasDesafio = 10 + (nivelDesafio - 1) * 2

  const [fraseIndex, setFraseIndex] = useState(() => Math.floor(Math.random() * FRASES_MOTIVADORAS.length))
  const frase = FRASES_MOTIVADORAS[fraseIndex]

  function proximaFrase() {
    setFraseIndex((atual) => {
      if (FRASES_MOTIVADORAS.length <= 1) return atual
      let proximo
      do {
        proximo = Math.floor(Math.random() * FRASES_MOTIVADORAS.length)
      } while (proximo === atual)
      return proximo
    })
  }

  return (
    <div className="px-4 pt-5 pb-28 flex flex-col gap-5">
      {/* Header */}
      <div className="flex justify-between items-center">
        <NexusLogo size={34} />
        <div className="flex items-center gap-2">
          <button onClick={() => navigate('/busca')} className="w-8 h-8 rounded-full card-surface flex items-center justify-center">
            <Search size={15} className="text-slate-400" />
          </button>
          <div className="flex items-center gap-1.5 card-surface rounded-full px-3 py-1.5">
            <Flame size={15} className="text-accent-gold" fill="#FFC93C" />
            <span className="text-[13px] font-bold text-white">{progress.streak}</span>
          </div>
        </div>
      </div>

      {/* Saudação + frase motivadora clicável */}
      <div>
        <p className="text-lg font-display font-extrabold text-white">
          {getSaudacao()}, {progress.perfilPessoal.nome} 👋
        </p>
        <button onClick={proximaFrase} className="text-left mt-1.5 w-full">
          <AnimatePresence mode="wait">
            <motion.div key={fraseIndex} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }} transition={{ duration: 0.25 }}>
              <p className="text-xs text-slate-400 italic leading-relaxed">"{frase.texto}"</p>
              <p className="text-[10.5px] text-accent-gold font-semibold mt-0.5">— {frase.fonte}</p>
            </motion.div>
          </AnimatePresence>
        </button>
      </div>

      {/* Card de revisão */}
      {progress.itensRevisao.length > 0 && (
        <motion.button
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/revisao')}
          className="flex items-center gap-3 p-3.5 rounded-[18px] w-full text-left"
          style={{ background: 'linear-gradient(135deg, #EC48991A, #8B5CF61A)', border: '1px solid #EC489944' }}
        >
          <div className="w-10 h-10 rounded-xl bg-accent-pink/20 flex items-center justify-center shrink-0">
            <RotateCw size={19} className="text-accent-pink" />
          </div>
          <div className="flex-1">
            <p className="text-[13.5px] font-bold text-white">Revisar agora</p>
            <p className="text-[11.5px] text-slate-400 mt-0.5">
              {progress.itensRevisao.length} {progress.itensRevisao.length === 1 ? 'item pendente' : 'itens pendentes'} de reforço
            </p>
          </div>
          <ChevronRight size={17} className="text-accent-pink" />
        </motion.button>
      )}

      {/* XP Card */}
      <div className="card-surface rounded-[20px] p-4.5 flex items-center gap-4">
        <ProgressRing progress={levelInfo.progressToNext} size={92} strokeWidth={9}>
          <span className="text-[19px] font-display font-extrabold text-white leading-none">{levelInfo.level}</span>
          <span className="text-[8.5px] text-slate-500 mt-0.5">nível</span>
        </ProgressRing>
        <div className="flex-1 min-w-0">
          <p className="text-[15px] font-bold text-accent-cyan">{levelInfo.levelName}</p>
          <p className="text-xs font-bold text-white mt-0.5">{progress.xp} XP</p>
          <p className="text-[11px] text-slate-400 mt-1 leading-snug">
            {levelInfo.nextLevelName ? `faltam ${100 - levelInfo.progressToNext}% para ${levelInfo.nextLevelName}` : 'nível máximo alcançado'}
          </p>
        </div>
      </div>

      {/* Desafio diário */}
      {desafioDisponivel ? (
        <motion.div
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-3.5 p-4 rounded-[18px]"
          style={{ background: 'linear-gradient(135deg, #00D4FF14, #8B5CF614)', border: '1px solid #00D4FF33' }}
        >
          <div className="w-[42px] h-[42px] rounded-xl bg-accent-gold/20 flex items-center justify-center shrink-0">
            <Zap size={20} className="text-accent-gold" fill="#FFC93C" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-1.5">
              <p className="text-[14px] font-bold text-white">Desafio diário</p>
              <span className="text-[9px] font-bold text-accent-gold bg-accent-gold/20 px-1.5 py-0.5 rounded-full">NÍVEL {nivelDesafio}</span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">{perguntasDesafio} perguntas · +50 XP · expira à meia-noite</p>
          </div>
          <ChevronRight size={18} className="text-slate-500" />
        </motion.div>
      ) : (
        <div className="flex items-center gap-3.5 p-4 rounded-[18px] card-surface" style={{ borderStyle: 'dashed' }}>
          <div className="w-[42px] h-[42px] rounded-xl bg-border flex items-center justify-center shrink-0">
            <Lock size={18} className="text-slate-500" />
          </div>
          <div className="flex-1">
            <p className="text-[14px] font-bold text-slate-400">Desafio diário bloqueado</p>
            <p className="text-xs text-slate-500 mt-0.5">
              Conclua mais {Math.max(0, MODULOS_PARA_DESAFIO - modulosCompletos)} módulo(s) para desbloquear
            </p>
          </div>
        </div>
      )}

      {/* Área do Investidor */}
      <motion.button
        whileTap={{ scale: 0.98 }}
        onClick={() => navigate('/investidor')}
        className="flex items-center gap-3 w-full p-3.5 rounded-[18px] text-left"
        style={{ background: 'linear-gradient(135deg, #8B5CF614, #3B82F614)', border: '1px solid #8B5CF644' }}
      >
        <div className="w-10 h-10 rounded-xl bg-accent-purple/20 flex items-center justify-center shrink-0">
          <Radar size={19} className="text-accent-purple" />
        </div>
        <div className="flex-1">
          <p className="text-[13.5px] font-bold text-white">Área do Investidor</p>
          <p className="text-[11.5px] text-slate-400 mt-0.5">Teses, carteiras recomendadas e relatórios</p>
        </div>
        <ChevronRight size={17} className="text-accent-purple" />
      </motion.button>

      {/* Trilhas */}
      <div>
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-base font-display font-extrabold text-white">Suas trilhas</h2>
          <button onClick={() => navigate('/aprender')} className="text-xs text-accent-cyan font-semibold">
            Ver tudo
          </button>
        </div>
        <div className="flex flex-col gap-2.5">
          {TRILHAS.slice(0, 4).map((trilha) => {
            const modulosDaTrilha = MODULOS.filter((m) => m.trilhaId === trilha.id)
            const concluidos = modulosDaTrilha.filter((m) => isModuloCompleto(m.id)).length
            return (
              <TrilhaCard
                key={trilha.id}
                trilha={trilha}
                totalModulos={modulosDaTrilha.length}
                concluidos={concluidos}
                onClick={() => {
                  if (trilha.id === 'fundamentos') navigate('/modulo/educacao-financeira')
                  else navigate(`/aprender?trilha=${trilha.id}`)
                }}
              />
            )
          })}
        </div>
      </div>
    </div>
  )
}
