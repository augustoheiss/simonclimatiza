// src/components/conversa/ConversaView.jsx
// Motor da Experiência "Papo de Balcão" — agora unificado com o tema claro ("Laudo de Campo"),
// modo escuro ("Oficina Noturna"), Stepper de 5 Capítulos (ritmo de apresentação) e Modo Apresentação/TV.

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Coffee,
  Clock,
  ChevronRight,
  FastForward,
  ListChecks,
  RotateCcw,
  ExternalLink,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { carregarConversa } from '../../data/conversas';
import useConversaProgress from '../../hooks/useConversaProgress';
import { CENARIOS, ELENCO } from './elenco';
import Balao from './Balao';
import TextoConversa from './TextoConversa';
import BeatEscolha from './beats/BeatEscolha';
import BeatQuiz from './beats/BeatQuiz';
import BeatMitoVerdade from './beats/BeatMitoVerdade';
import BeatCauso from './beats/BeatCauso';
import BeatFilosofia from './beats/BeatFilosofia';
import BeatSaideira from './beats/BeatSaideira';
import BeatCalculadoraCampo from './beats/BeatCalculadoraCampo';
import BeatInspecaoVisual from './beats/BeatInspecaoVisual';

const TIPOS_INTERATIVOS = new Set(['escolha', 'quiz', 'mitoVerdade', 'calculadora', 'inspecao']);

const ABA_LABELS = {
  conteudo: 'Apostila Completa',
  tabelas: 'Bancada & Tabelas',
  infobox: 'Alertas de Campo',
  slides: 'Slides & Infográfico',
  video: 'Videoaula',
  podcast: 'Podcast',
  fontes: 'Fontes & Pesquisa',
};

const CAPITULOS_ARCO = [
  { id: 'conflito', label: '1. Conflito' },
  { id: 'aposta', label: '2. Aposta' },
  { id: 'fisica', label: '3. Física' },
  { id: 'causo', label: '4. Causo & Filosofia' },
  { id: 'desafio', label: '5. Desafio' },
];

function detectarCapituloAtivo(beats, indice) {
  if (!beats.length) return 0;
  const ateAqui = beats.slice(0, indice + 1);
  if (ateAqui.some((b) => b.tipo === 'saideira' || b.tipo === 'quiz' || b.tipo === 'inspecao')) {
    return 4;
  }
  if (ateAqui.some((b) => b.tipo === 'causo' || b.tipo === 'filosofia' || b.tipo === 'mitoVerdade')) {
    return 3;
  }
  const idxEscolha = beats.findIndex((b) => b.tipo === 'escolha');
  if (idxEscolha >= 0 && indice > idxEscolha) return 2;
  if (idxEscolha >= 0 && indice === idxEscolha) return 1;
  return 0;
}

function roteiroTemMarta(beats) {
  for (const b of beats) {
    if (b.quem === 'marta') return true;
    for (const arr of [b.falas, b.explicacao, b.explicacaoSucesso, b.explicacaoErro]) {
      if (Array.isArray(arr) && arr.some((x) => x.quem === 'marta')) return true;
    }
    for (const op of b.opcoes || b.pontos || []) {
      if (Array.isArray(op.reacao) && op.reacao.some((x) => x.quem === 'marta')) return true;
      if (Array.isArray(op.feedback) && op.feedback.some((x) => x.quem === 'marta')) return true;
    }
  }
  return false;
}

export default function ConversaView({
  cursoId,
  aulaId,
  irParaAba,
  isLightMode = true,
  modoApresentacao = false,
}) {
  const prefersReducedMotion = useReducedMotion();
  const {
    ultimoBeat,
    respostas,
    concluida,
    modoPreferido,
    registrarBeat,
    registrarResposta,
    marcarConcluida,
    reiniciarConversa,
    definirModo,
  } = useConversaProgress(cursoId, aulaId);

  const [estado, setEstado] = useState('carregando');
  const [roteiro, setRoteiro] = useState(null);
  const [indiceVisivel, setIndiceVisivel] = useState(0);
  const [avisoRoteiroAtualizado, setAvisoRoteiroAtualizado] = useState(false);
  const [autoFocusInterativo, setAutoFocusInterativo] = useState(false);

  const fimDaConversaRef = useRef(null);
  const timerRevelacaoRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRevelacaoRef.current) {
        clearTimeout(timerRevelacaoRef.current);
      }
    };
  }, []);

  useEffect(() => {
    let cancelado = false;
    setEstado('carregando');
    setRoteiro(null);
    setAvisoRoteiroAtualizado(false);
    setAutoFocusInterativo(false);

    carregarConversa(cursoId, aulaId)
      .then((dados) => {
        if (cancelado) return;
        if (!dados || !Array.isArray(dados.beats) || dados.beats.length === 0) {
          setEstado('erro');
          return;
        }

        setRoteiro(dados);

        let idxInicial = 0;
        if (ultimoBeat) {
          const encontrado = dados.beats.findIndex((b) => b.id === ultimoBeat);
          if (encontrado >= 0) {
            idxInicial = encontrado;
          } else {
            setAvisoRoteiroAtualizado(true);
            idxInicial = 0;
          }
        }

        // Na entrada inicial (beat 0 é cena), já revela cena + primeira fala para impacto imediato!
        if (idxInicial === 0 && dados.beats.length > 1 && dados.beats[0]?.tipo === 'cena') {
          idxInicial = 1;
        }

        setIndiceVisivel(idxInicial);

        if (modoPreferido === 'transcricao') {
          setEstado('transcricao');
          return;
        }

        const beatAtual = dados.beats[idxInicial];
        if (idxInicial === dados.beats.length - 1 || concluida) {
          setEstado('concluida');
        } else if (
          beatAtual &&
          TIPOS_INTERATIVOS.has(beatAtual.tipo) &&
          !respostas[beatAtual.id]
        ) {
          setEstado('aguardandoResposta');
        } else {
          setEstado('pronta');
        }
      })
      .catch((err) => {
        if (cancelado) return;
        if (import.meta.env?.DEV) {
          console.error('[Papo de Balcão] Falha ao importar roteiro:', err);
        }
        setEstado('erro');
      });

    return () => {
      cancelado = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cursoId, aulaId]);

  const beats = useMemo(() => roteiro?.beats || [], [roteiro]);
  const totalBeats = beats.length;
  const modoTranscricao = estado === 'transcricao' || modoPreferido === 'transcricao';
  const indiceMaximoExibido = modoTranscricao ? totalBeats - 1 : indiceVisivel;
  const beatAtivo = beats[indiceMaximoExibido] || null;
  const precisaResponderAtual =
    !modoTranscricao &&
    beatAtivo &&
    TIPOS_INTERATIVOS.has(beatAtivo.tipo) &&
    !respostas[beatAtivo.id];

  const temMarta = useMemo(() => roteiroTemMarta(beats), [beats]);
  const capituloAtivo = useMemo(
    () => detectarCapituloAtivo(beats, indiceMaximoExibido),
    [beats, indiceMaximoExibido]
  );

  const avancarBeat = useCallback(() => {
    if (!roteiro || modoTranscricao) return;
    if (estado === 'revelando' || precisaResponderAtual) return;

    const proximoIndice = indiceVisivel + 1;
    if (proximoIndice >= totalBeats) {
      const ultimoId = beats[totalBeats - 1]?.id;
      marcarConcluida(ultimoId);
      setEstado('concluida');
      return;
    }

    const proximoBeat = beats[proximoIndice];
    const aplicarRevelacao = () => {
      setIndiceVisivel(proximoIndice);
      registrarBeat(proximoBeat.id);

      if (proximoIndice >= totalBeats - 1 || proximoBeat.tipo === 'saideira') {
        marcarConcluida(proximoBeat.id);
        setEstado('concluida');
        setAutoFocusInterativo(false);
      } else if (
        TIPOS_INTERATIVOS.has(proximoBeat.tipo) &&
        !respostas[proximoBeat.id]
      ) {
        setEstado('aguardandoResposta');
        setAutoFocusInterativo(true);
      } else {
        setEstado('pronta');
        setAutoFocusInterativo(false);
      }

      if (!prefersReducedMotion && fimDaConversaRef.current) {
        fimDaConversaRef.current.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
        });
      }
    };

    if (prefersReducedMotion) {
      aplicarRevelacao();
    } else {
      setEstado('revelando');
      timerRevelacaoRef.current = setTimeout(aplicarRevelacao, 160);
    }
  }, [
    roteiro,
    modoTranscricao,
    estado,
    precisaResponderAtual,
    indiceVisivel,
    totalBeats,
    beats,
    marcarConcluida,
    registrarBeat,
    respostas,
    prefersReducedMotion,
  ]);

  // Atalho de teclado (Espaço) para avançar quando não está focado em botão/input
  useEffect(() => {
    function handleKeyDown(e) {
      if (modoTranscricao || precisaResponderAtual || estado === 'carregando' || estado === 'erro') {
        return;
      }
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'button' || tag === 'input' || tag === 'textarea' || tag === 'a' || tag === 'select') {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        avancarBeat();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [avancarBeat, modoTranscricao, precisaResponderAtual, estado]);

  const handleResponder = useCallback(
    (beatId, valor) => {
      registrarResposta(beatId, valor);
      if (!modoTranscricao) {
        setEstado('pronta');
      }
    },
    [registrarResposta, modoTranscricao]
  );

  const handlePularParaSaideira = useCallback(() => {
    if (!beats.length) return;
    const ultimoIdx = beats.length - 1;
    const ultimo = beats[ultimoIdx];
    setIndiceVisivel(ultimoIdx);
    marcarConcluida(ultimo?.id);
    setEstado('concluida');
  }, [beats, marcarConcluida]);

  const handleAlternarModo = useCallback(() => {
    if (modoTranscricao) {
      definirModo('passo');
      setEstado(indiceVisivel >= totalBeats - 1 ? 'concluida' : 'pronta');
    } else {
      definirModo('transcricao');
      setEstado('transcricao');
    }
  }, [modoTranscricao, definirModo, indiceVisivel, totalBeats]);

  const handleReiniciar = useCallback(() => {
    reiniciarConversa();
    definirModo('passo');
    const inicio = beats.length > 1 && beats[0]?.tipo === 'cena' ? 1 : 0;
    setIndiceVisivel(inicio);
    setAvisoRoteiroAtualizado(false);
    setAutoFocusInterativo(false);
    const primeiro = beats[inicio];
    if (primeiro && TIPOS_INTERATIVOS.has(primeiro.tipo)) {
      setEstado('aguardandoResposta');
    } else {
      setEstado('pronta');
    }
  }, [reiniciarConversa, definirModo, beats]);

  if (estado === 'carregando') {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`rounded-2xl border p-8 text-center my-4 ${
          isLightMode
            ? 'border-[#d3dde3] bg-white'
            : 'border-slate-700/80 bg-slate-900/90'
        }`}
      >
        <div
          className={`w-10 h-10 rounded-xl border flex items-center justify-center mx-auto mb-3 ${
            isLightMode
              ? 'bg-[#f2f6f8] border-[#d3dde3]'
              : 'bg-sky-500/15 border-sky-400/30'
          }`}
        >
          <Coffee
            className={`w-5 h-5 animate-pulse ${
              isLightMode ? 'text-[#176788]' : 'text-sky-400'
            }`}
            aria-hidden="true"
          />
        </div>
        <p className={`text-sm font-semibold ${isLightMode ? 'text-[#12303f]' : 'text-slate-200'}`}>
          Passando o café no balcão…
        </p>
        <p className={`text-xs mt-1 ${isLightMode ? 'text-[#556873]' : 'text-slate-300'}`}>
          Carregando roteiro interativo desta aula
        </p>
      </div>
    );
  }

  if (estado === 'erro' || !roteiro) {
    return (
      <div
        role="alert"
        className={`rounded-2xl border p-8 text-center my-4 ${
          isLightMode
            ? 'border-amber-300 bg-white'
            : 'border-amber-500/40 bg-slate-900/95'
        }`}
      >
        <p className={`text-base font-bold mb-2 ${isLightMode ? 'text-[#12303f]' : 'text-white'}`}>
          Roteiro interativo indisponível para esta aula
        </p>
        <p className={`text-xs sm:text-sm mb-5 ${isLightMode ? 'text-[#556873]' : 'text-slate-300'}`}>
          Você pode consultar o material completo na aba Mídia & Apostila.
        </p>
        {typeof irParaAba === 'function' && (
          <button
            type="button"
            onClick={() => irParaAba('conteudo')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              isLightMode
                ? 'bg-[#176788] hover:bg-[#12303f] text-white'
                : 'bg-sky-500 hover:bg-sky-400 text-slate-950'
            }`}
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            Abrir Apostila Completa
          </button>
        )}
      </div>
    );
  }

  const infoCenario = CENARIOS[roteiro.cenario] || CENARIOS['padaria-manha'];
  const beatsExibidos = beats.slice(0, indiceMaximoExibido + 1);
  const percentualProgresso =
    totalBeats > 0 ? Math.round(((indiceMaximoExibido + 1) / totalBeats) * 100) : 0;

  return (
    <div
      className={`rounded-2xl border shadow-sm overflow-hidden ${
        isLightMode
          ? 'border-[#d3dde3] bg-white'
          : 'border-slate-700/80 bg-slate-950/90 shadow-2xl'
      }`}
    >
      {/* ── Cabeçalho do Papo de Balcão ── */}
      <header
        className={`px-4 sm:px-5 py-4 border-b ${
          isLightMode
            ? 'border-[#d3dde3] bg-[#f2f6f8]/70'
            : 'border-slate-800 bg-slate-900/95'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div className="flex items-start sm:items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl border flex items-center justify-center text-lg flex-shrink-0 ${
                isLightMode
                  ? 'bg-amber-50 border-amber-300'
                  : 'bg-amber-500/15 border-amber-400/30'
              }`}
              aria-hidden="true"
            >
              {infoCenario.emoji}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`text-xs font-extrabold ${
                    isLightMode ? 'text-[#b8430a]' : 'text-amber-300'
                  }`}
                >
                  {infoCenario.titulo}
                </span>
                {roteiro.duracaoMin && (
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-md border ${
                      isLightMode
                        ? 'text-[#556873] bg-white border-[#d3dde3]'
                        : 'text-slate-300 bg-slate-800 border-slate-700'
                    }`}
                  >
                    <Clock
                      className={`w-3 h-3 ${isLightMode ? 'text-[#176788]' : 'text-sky-400'}`}
                      aria-hidden="true"
                    />
                    ~{roteiro.duracaoMin} min
                  </span>
                )}
              </div>
              <p className={`text-xs mt-0.5 ${isLightMode ? 'text-[#556873]' : 'text-slate-300'}`}>
                {infoCenario.subtitulo} · Com{' '}
                <strong className={isLightMode ? 'text-[#176788]' : 'text-sky-300'}>
                  {ELENCO.simon.nome}
                </strong>
                ,{' '}
                <strong className={isLightMode ? 'text-amber-800' : 'text-amber-300'}>
                  {ELENCO.juninho.nome}
                </strong>
                {temMarta ? (
                  <>
                    ,{' '}
                    <strong className={isLightMode ? 'text-emerald-800' : 'text-emerald-300'}>
                      {ELENCO.bia.nome}
                    </strong>{' '}
                    e{' '}
                    <strong className={isLightMode ? 'text-violet-800' : 'text-violet-300'}>
                      {ELENCO.marta.nome}
                    </strong>
                  </>
                ) : (
                  <>
                    {' '}
                    e{' '}
                    <strong className={isLightMode ? 'text-emerald-800' : 'text-emerald-300'}>
                      {ELENCO.bia.nome}
                    </strong>
                  </>
                )}
              </p>
            </div>
          </div>

          {/* Controles de ritmo */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleAlternarModo}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                isLightMode
                  ? 'border-[#d3dde3] bg-white text-[#12303f] hover:bg-[#f2f6f8]'
                  : 'border-slate-700 bg-slate-800/90 text-slate-200 hover:bg-slate-700'
              }`}
            >
              <ListChecks
                className={`w-3.5 h-3.5 ${isLightMode ? 'text-[#176788]' : 'text-sky-400'}`}
                aria-hidden="true"
              />
              <span>{modoTranscricao ? 'Modo passo a passo' : 'Ler tudo de uma vez'}</span>
            </button>

            {!modoTranscricao && indiceMaximoExibido < totalBeats - 1 && (
              <button
                type="button"
                onClick={handlePularParaSaideira}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  isLightMode
                    ? 'border-[#d3dde3] bg-white text-[#12303f] hover:bg-[#f2f6f8]'
                    : 'border-slate-700 bg-slate-800/90 text-slate-200 hover:bg-slate-700'
                }`}
              >
                <FastForward
                  className={`w-3.5 h-3.5 ${isLightMode ? 'text-[#b8430a]' : 'text-amber-400'}`}
                  aria-hidden="true"
                />
                <span>Ir pro resumo</span>
              </button>
            )}

            {(indiceMaximoExibido > 1 || Object.keys(respostas).length > 0) && (
              <button
                type="button"
                onClick={handleReiniciar}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  isLightMode
                    ? 'border-[#d3dde3] bg-white text-[#556873] hover:text-[#12303f]'
                    : 'border-slate-700 bg-slate-800/60 text-slate-300 hover:text-white hover:bg-slate-700'
                }`}
                title="Recomeçar conversa do zero"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Recomeçar</span>
              </button>
            )}
          </div>
        </div>

        {/* Stepper visual de 5 capítulos (Ritmo de Apresentação) + barra contínua */}
        <div className="mt-3.5 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <div className="flex flex-wrap items-center gap-1.5">
              {CAPITULOS_ARCO.map((cap, i) => {
                const concluido = i < capituloAtivo;
                const atual = i === capituloAtivo;
                return (
                  <span
                    key={cap.id}
                    className={`px-2 py-0.5 rounded-md text-xs font-semibold border transition-colors ${
                      atual
                        ? isLightMode
                          ? 'bg-[#176788] text-white border-[#12303f]'
                          : 'bg-sky-500 text-slate-950 border-sky-400'
                        : concluido
                        ? isLightMode
                          ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                          : 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40'
                        : isLightMode
                        ? 'bg-white text-[#556873] border-[#d3dde3]'
                        : 'bg-slate-900 text-slate-400 border-slate-800'
                    }`}
                  >
                    {cap.label}
                  </span>
                );
              })}
            </div>
            <span
              className={`valor-medido text-xs font-bold whitespace-nowrap ${
                isLightMode ? 'text-[#556873]' : 'text-slate-300'
              }`}
            >
              {indiceMaximoExibido + 1} / {totalBeats}
            </span>
          </div>

          <div
            className={`h-1.5 rounded-full overflow-hidden ${
              isLightMode ? 'bg-[#d3dde3]/70' : 'bg-slate-800'
            }`}
            role="progressbar"
            aria-valuenow={indiceMaximoExibido + 1}
            aria-valuemin={1}
            aria-valuemax={totalBeats}
            aria-label="Progresso no Papo de Balcão"
          >
            <div
              className="h-full bg-gradient-to-r from-[#176788] to-emerald-500 rounded-full transition-all duration-300"
              style={{ width: `${percentualProgresso}%` }}
            />
          </div>
        </div>
      </header>

      {/* Aviso quando ultimoBeat salvo deixou de existir */}
      {avisoRoteiroAtualizado && (
        <div
          role="status"
          className={`mx-5 mt-4 px-4 py-2.5 rounded-xl border text-xs flex items-center gap-2 ${
            isLightMode
              ? 'bg-[#f2f6f8] border-[#bfd7e4] text-[#12303f]'
              : 'bg-sky-950/60 border-sky-500/40 text-sky-200'
          }`}
        >
          <Sparkles
            className={`w-4 h-4 flex-shrink-0 ${
              isLightMode ? 'text-[#176788]' : 'text-sky-400'
            }`}
            aria-hidden="true"
          />
          <span>O papo foi atualizado — recomeçamos do início para você não perder nada.</span>
        </div>
      )}

      {/* ── Feed de Beats da Conversa ── */}
      <div className="px-4 sm:px-6 py-5 max-w-4xl mx-auto">
        {beatsExibidos.map((beat, idx) => {
          const isUltimoExibido = idx === beatsExibidos.length - 1;
          const wrapperProps = prefersReducedMotion
            ? {}
            : {
                initial: { opacity: 0, y: 10 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.2 },
              };
          const Wrapper = prefersReducedMotion ? 'div' : motion.div;

          return (
            <Wrapper
              key={beat.id}
              aria-live={isUltimoExibido && !modoTranscricao ? 'polite' : undefined}
              {...wrapperProps}
            >
              {renderBeat({
                beat,
                isUltimoExibido,
                autoFocusInterativo,
                respostas,
                onResponder: handleResponder,
                irParaAba,
                onReiniciar: handleReiniciar,
                cursoId,
                aulaId,
                modoTranscricao,
                isLightMode,
                modoApresentacao,
              })}
            </Wrapper>
          );
        })}

        {estado === 'revelando' && !prefersReducedMotion && (
          <div
            aria-live="polite"
            className={`my-3 inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs ${
              isLightMode
                ? 'bg-[#f2f6f8] border-[#d3dde3] text-[#556873]'
                : 'bg-slate-900 border-slate-700 text-slate-300'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-[#176788] animate-ping" />
            <span>Digitando no balcão…</span>
          </div>
        )}

        <div ref={fimDaConversaRef} />
      </div>

      {/* ── Rodapé de Avanço Passo a Passo ── */}
      {!modoTranscricao && indiceMaximoExibido < totalBeats - 1 && (
        <footer
          className={`px-4 sm:px-5 py-4 border-t flex flex-col sm:flex-row items-center justify-between gap-3 ${
            isLightMode
              ? 'border-[#d3dde3] bg-[#f2f6f8]/80'
              : 'border-slate-800 bg-slate-900/95'
          }`}
        >
          <span className={`text-xs ${isLightMode ? 'text-[#556873]' : 'text-slate-300'}`}>
            {precisaResponderAtual
              ? 'Escolha uma opção acima para a turma reagir.'
              : 'Pressione Espaço ou clique ao lado para avançar no seu ritmo.'}
          </span>

          <button
            type="button"
            onClick={avancarBeat}
            disabled={precisaResponderAtual || estado === 'revelando'}
            className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[#176788] ${
              isLightMode
                ? 'bg-[#176788] hover:bg-[#12303f] disabled:bg-[#d3dde3] disabled:text-[#556873] text-white shadow-sm'
                : 'bg-sky-500 hover:bg-sky-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 shadow-lg shadow-sky-500/15'
            }`}
          >
            <span>
              {precisaResponderAtual ? 'Responda acima para continuar' : 'Próximo balão'}
            </span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </footer>
      )}
    </div>
  );
}

function renderBeat({
  beat,
  isUltimoExibido,
  autoFocusInterativo,
  respostas,
  onResponder,
  irParaAba,
  onReiniciar,
  cursoId,
  aulaId,
  modoTranscricao,
  isLightMode,
  modoApresentacao,
}) {
  switch (beat.tipo) {
    case 'cena':
      return (
        <Balao
          quem="narrador"
          texto={beat.texto}
          fonte={beat.fonte}
          isLightMode={isLightMode}
          modoApresentacao={modoApresentacao}
        />
      );

    case 'fala':
      return (
        <Balao
          quem={beat.quem}
          emocao={beat.emocao}
          texto={beat.texto}
          fonte={beat.fonte}
          isLightMode={isLightMode}
          modoApresentacao={modoApresentacao}
        />
      );

    case 'escolha':
      return (
        <BeatEscolha
          beat={beat}
          respostaSalva={respostas[beat.id]}
          onResponder={onResponder}
          autoFocusOpcoes={isUltimoExibido && autoFocusInterativo}
          isLightMode={isLightMode}
          modoApresentacao={modoApresentacao}
        />
      );

    case 'quiz':
      return (
        <BeatQuiz
          beat={beat}
          respostaSalva={respostas[beat.id]}
          onResponder={onResponder}
          autoFocusOpcoes={isUltimoExibido && autoFocusInterativo}
          isLightMode={isLightMode}
          modoApresentacao={modoApresentacao}
        />
      );

    case 'mitoVerdade':
      return (
        <BeatMitoVerdade
          beat={beat}
          respostaSalva={respostas[beat.id]}
          onResponder={onResponder}
          autoFocusOpcoes={isUltimoExibido && autoFocusInterativo}
          isLightMode={isLightMode}
          modoApresentacao={modoApresentacao}
        />
      );

    case 'calculadora':
      return (
        <BeatCalculadoraCampo
          beat={beat}
          respostaSalva={respostas[beat.id]}
          onResponder={onResponder}
          modoTranscricao={modoTranscricao}
          isLightMode={isLightMode}
          modoApresentacao={modoApresentacao}
        />
      );

    case 'inspecao':
      return (
        <BeatInspecaoVisual
          beat={beat}
          respostaSalva={respostas[beat.id]}
          onResponder={onResponder}
          modoTranscricao={modoTranscricao}
          isLightMode={isLightMode}
          modoApresentacao={modoApresentacao}
        />
      );

    case 'causo':
      return (
        <BeatCauso
          beat={beat}
          isLightMode={isLightMode}
          modoApresentacao={modoApresentacao}
        />
      );

    case 'filosofia':
      return (
        <BeatFilosofia
          beat={beat}
          isLightMode={isLightMode}
          modoApresentacao={modoApresentacao}
        />
      );

    case 'referencia': {
      const abaAlvo = beat.alvo?.aba || 'tabelas';
      const nomeAba = ABA_LABELS[abaAlvo] || abaAlvo;
      return (
        <div
          className={`my-4 p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            isLightMode
              ? 'border-[#bfd7e4] bg-[#f2f6f8] text-[#12303f]'
              : 'border-sky-500/30 bg-sky-950/30 text-sky-100'
          }`}
        >
          <p className="text-xs sm:text-sm leading-relaxed">
            <TextoConversa texto={beat.texto} />
          </p>
          {typeof irParaAba === 'function' && (
            <button
              type="button"
              onClick={() => irParaAba(abaAlvo)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer flex-shrink-0 ${
                isLightMode
                  ? 'bg-white hover:bg-[#176788] hover:text-white text-[#176788] border-[#bfd7e4]'
                  : 'bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 border-sky-400/40'
              }`}
            >
              <span>Abrir {nomeAba}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      );
    }

    case 'saideira':
      return (
        <BeatSaideira
          beat={beat}
          cursoId={cursoId}
          aulaId={aulaId}
          irParaAba={irParaAba}
          onReiniciar={onReiniciar}
          isLightMode={isLightMode}
          modoApresentacao={modoApresentacao}
        />
      );

    default:
      return null;
  }
}
