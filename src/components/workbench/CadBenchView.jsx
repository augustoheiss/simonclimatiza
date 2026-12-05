// src/components/workbench/CadBenchView.jsx
// Viewport de Blocos Técnicos, Checklist de Bancada e Raio-X Integral da Apostila.
// Tema unificado: "Laudo de Campo" (claro) e "Oficina Noturna" (escuro).
// Corrige bugs P0: assinatura onResponder(beatId, val), cor da Dona Marta e personagem.cores.destaque.

import React, { useState, useRef } from 'react';
import DOMPurify from 'dompurify';
import {
  Wrench,
  Flame,
  Gauge,
  BookOpen,
  Sparkles,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Coffee,
  Cpu,
  Target,
  Table2,
  Info,
} from 'lucide-react';
import { ELENCO, obterCoresPersonagem } from '../conversa/elenco';
import TextoConversa from '../conversa/TextoConversa';
import BeatEscolha from '../conversa/beats/BeatEscolha';
import BeatQuiz from '../conversa/beats/BeatQuiz';
import BeatMitoVerdade from '../conversa/beats/BeatMitoVerdade';
import BeatCauso from '../conversa/beats/BeatCauso';
import BeatFilosofia from '../conversa/beats/BeatFilosofia';
import BeatCalculadoraCampo from '../conversa/beats/BeatCalculadoraCampo';
import BeatInspecaoVisual from '../conversa/beats/BeatInspecaoVisual';
import BeatSaideira from '../conversa/beats/BeatSaideira';
import { useHorizontalOverflow } from '../../hooks/useHorizontalOverflow';

function normalizarMarkdownResidual(html) {
  if (!html || typeof html !== 'string') return '';
  // Converte eventual **negrito** residual de apostilas legadas sem alterar tags/estilos
  return html.replace(/\*\*([^*\n<]{2,120})\*\*/g, '<strong>$1</strong>');
}

function SafeCadHTML({ html, isLightMode, cursoId }) {
  if (!html) return null;
  const clean = DOMPurify.sanitize(normalizarMarkdownResidual(html), {
    FORCE_BODY: true,
    ADD_TAGS: ['style', 'input', 'label'],
    ADD_ATTR: ['checked', 'name', 'id', 'for', 'class', 'style', 'type', 'disabled', 'value'],
  });
  const classeCurso = cursoId === 'manutencao-hvac' ? 'prose-manut' : 'prose-custom';
  return (
    <div
      className={`${classeCurso} cad-apostila-prose max-w-none text-[15.5px] sm:text-base leading-[1.8] ${
        isLightMode ? 'text-[#12303f]' : 'cad-dark-prose text-slate-200'
      }`}
      dangerouslySetInnerHTML={{ __html: clean }}
    />
  );
}

export default function CadBenchView({
  aula,
  cursoId,
  aulaId,
  dadosCad,
  isLightMode = true,
  onSelectViewport,
  onOpenInspectorTab,
  irParaAba,
  initialLens = 'pratica', // 'pratica' | 'detalhado' | 'desafios'
}) {
  const {
    nos = [],
    tabelas = [],
    infoboxes = [],
    grandezasGerais = [],
    grandezasDetalhadas = [],
    htmlAulaCompleta = '',
    filosofiasAula = [],
    causosAula = [],
    desafiosAula = [],
    saideiraAula = null,
  } = dadosCad || {};

  const [noIdx, setNoIdx] = useState(0);
  // -1 = Bloco completo (padrão editorial confortável); -2 = Aula inteira corrida; >= 0 = Sub-seção filtrada
  const [subNoIdx, setSubNoIdx] = useState(-1);
  const [lenteAtiva, setLenteAtiva] = useState(initialLens);
  const [desafioIdx, setDesafioIdx] = useState(0);
  const [respostasLocais, setRespostasLocais] = useState({});
  const [passosMarcados, setPassosMarcados] = useState({});

  const [prevAulaId, setPrevAulaId] = useState(aula?.id);
  const [prevInitialLens, setPrevInitialLens] = useState(initialLens);
  if (aula?.id !== prevAulaId) {
    setPrevAulaId(aula?.id);
    setNoIdx(0);
    setSubNoIdx(-1);
    setDesafioIdx(0);
  }
  if (initialLens !== prevInitialLens) {
    setPrevInitialLens(initialLens);
    setLenteAtiva(initialLens);
  }

  const noAtivo = nos[noIdx] || nos[0] || null;
  const subNos = noAtivo?.subNos || [];
  const subNoAtivo = subNoIdx >= 0 ? subNos[subNoIdx] || null : null;
  const blocksStripRef = useRef(null);
  const { hasOverflowLeft, hasOverflowRight } = useHorizontalOverflow(
    blocksStripRef,
    `${aula?.id || ''}:${nos.length}:${noIdx}`
  );

  const handleSelectNo = (index) => {
    if (!nos[index]) return;
    setNoIdx(index);
    setSubNoIdx(-1);
  };

  const togglePasso = (chave) => {
    setPassosMarcados((prev) => ({ ...prev, [chave]: !prev[chave] }));
  };

  // Corrige bug P0: os 5 beats chamam onResponder(beatId, valor)
  const registrarRespostaLocal = (beatId, valor) => {
    setRespostasLocais((prev) => ({ ...prev, [beatId]: valor }));
  };

  if (!noAtivo) {
    return (
      <div className="h-full flex items-center justify-center p-8 text-center">
        <div className="max-w-md">
          <Cpu className="w-10 h-10 mx-auto mb-3 text-[#176788] opacity-70" />
          <p className={`text-sm font-bold ${isLightMode ? 'text-[#12303f]' : 'text-slate-300'}`}>
            Selecione uma aula na lista lateral para inspecionar os blocos técnicos.
          </p>
        </div>
      </div>
    );
  }

  const todosDesafios = desafiosAula.length > 0 ? desafiosAula : noAtivo.desafiosNo || [];
  const desafioAtual = todosDesafios[desafioIdx] || todosDesafios[0] || null;
  const filosofiaReal = filosofiasAula[0];

  return (
    <div className="h-full flex flex-col overflow-y-auto md:overflow-hidden">
      {/* ── Faixa de Blocos da Aula ── */}
      <div
        className={`flex-shrink-0 border-b px-3.5 py-2.5 flex flex-col gap-2 ${
          isLightMode
            ? 'bg-[#f2f6f8] border-[#d3dde3]'
            : 'bg-slate-900/95 border-slate-800'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className={`valor-medido px-2 py-0.5 rounded-md text-xs font-bold border flex-shrink-0 ${
                isLightMode
                  ? 'bg-white border-[#d3dde3] text-[#176788]'
                  : 'bg-sky-500/15 border-sky-500/35 text-sky-300'
              }`}
            >
              Bloco {noIdx + 1}/{nos.length}
            </span>

            {/* Alternador enxuto de visão do bloco */}
            <div className="flex items-center gap-1 flex-wrap">
              <button
                type="button"
                onClick={() => setLenteAtiva('pratica')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer transition-colors ${
                  lenteAtiva === 'pratica'
                    ? isLightMode
                      ? 'bg-[#176788] text-white border-[#12303f]'
                      : 'bg-emerald-500 text-slate-950 border-emerald-400'
                    : isLightMode
                    ? 'bg-white text-[#12303f] border-[#d3dde3] hover:bg-[#f2f6f8]'
                    : 'bg-slate-950 text-slate-200 border-slate-700 hover:bg-slate-800'
                }`}
              >
                <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Resumo e checklist</span>
              </button>

              <button
                type="button"
                onClick={() => setLenteAtiva('detalhado')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer transition-colors ${
                  lenteAtiva === 'detalhado'
                    ? isLightMode
                      ? 'bg-[#176788] text-white border-[#12303f]'
                      : 'bg-sky-500 text-slate-950 border-sky-400'
                    : isLightMode
                    ? 'bg-white text-[#12303f] border-[#d3dde3] hover:bg-[#f2f6f8]'
                    : 'bg-slate-950 text-slate-200 border-slate-700 hover:bg-slate-800'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Texto integral ({subNos.length})</span>
              </button>

              {(todosDesafios.length > 0 || filosofiasAula.length > 0 || causosAula.length > 0) && (
                <button
                  type="button"
                  onClick={() => setLenteAtiva('desafios')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer transition-colors ${
                    lenteAtiva === 'desafios'
                      ? isLightMode
                        ? 'bg-[#b8430a] text-white border-[#9a3412]'
                        : 'bg-amber-400 text-slate-950 border-amber-300'
                      : isLightMode
                      ? 'bg-white text-[#12303f] border-[#d3dde3] hover:bg-[#f2f6f8]'
                      : 'bg-slate-950 text-slate-200 border-slate-700 hover:bg-slate-800'
                  }`}
                >
                  <Target className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Simulador ({todosDesafios.length})</span>
                </button>
              )}
            </div>
          </div>

          {/* Atalhos rápidos + Navegador de blocos */}
          <div className="flex flex-wrap items-center gap-1.5 flex-shrink-0">
            {tabelas.length > 0 && onOpenInspectorTab && (
              <button
                type="button"
                onClick={() => onOpenInspectorTab('tabelas')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                  isLightMode
                    ? 'bg-white hover:bg-[#e0f2fe]/50 text-[#176788] border-[#d3dde3]'
                    : 'bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 border-sky-500/30'
                }`}
              >
                <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{tabelas.length} Tabela(s)</span>
              </button>
            )}
            {infoboxes.length > 0 && onOpenInspectorTab && (
              <button
                type="button"
                onClick={() => onOpenInspectorTab('infobox')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                  isLightMode
                    ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border-emerald-200'
                    : 'bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border-emerald-500/30'
                }`}
              >
                <Info className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Alertas</span>
              </button>
            )}
            <button
              type="button"
              disabled={noIdx === 0}
              onClick={() => handleSelectNo(Math.max(0, noIdx - 1))}
              aria-label="Bloco anterior"
              className={`p-1.5 rounded-lg border disabled:opacity-35 cursor-pointer ${
                isLightMode
                  ? 'bg-white border-[#d3dde3] text-[#12303f] hover:bg-[#f2f6f8]'
                  : 'bg-slate-950 border-slate-700 text-slate-200 hover:bg-slate-800'
              }`}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              disabled={noIdx >= nos.length - 1}
              onClick={() => handleSelectNo(Math.min(nos.length - 1, noIdx + 1))}
              aria-label="Próximo bloco"
              className={`p-1.5 rounded-lg border disabled:opacity-35 cursor-pointer ${
                isLightMode
                  ? 'bg-white border-[#d3dde3] text-[#176788] hover:bg-[#f2f6f8]'
                  : 'bg-slate-950 border-slate-700 text-sky-300 hover:bg-slate-800'
              }`}
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Faixa de seleção dos blocos */}
        {nos.length > 1 && (
          <div className="relative">
            <div
              ref={blocksStripRef}
              className="flex items-center gap-1.5 overflow-x-auto pb-0.5 cad-scroll-strip"
            >
              {nos.map((no, idx) => {
                const ativo = idx === noIdx;
                return (
                  <button
                    key={no.id}
                    type="button"
                    onClick={() => handleSelectNo(idx)}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-left transition-all flex-shrink-0 cursor-pointer ${
                      ativo
                        ? isLightMode
                          ? 'bg-[#12303f] text-white border-[#12303f]'
                          : 'bg-sky-500/20 text-sky-200 border-sky-400'
                        : isLightMode
                        ? 'bg-white hover:bg-[#f2f6f8] text-[#12303f] border-[#d3dde3]'
                        : 'bg-slate-950 hover:bg-slate-800 text-slate-200 border-slate-800'
                    }`}
                  >
                    <span className="valor-medido text-xs font-bold opacity-80">{idx + 1}.</span>
                    <span className="text-xs font-bold max-w-[200px] truncate">{no.titulo}</span>
                  </button>
                );
              })}
            </div>
            {hasOverflowLeft && (
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r ${
                  isLightMode ? 'from-[#f2f6f8]' : 'from-slate-900'
                } to-transparent`}
              />
            )}
            {hasOverflowRight && (
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l ${
                  isLightMode ? 'from-[#f2f6f8]' : 'from-slate-900'
                } to-transparent`}
              />
            )}
          </div>
        )}
      </div>

      {/* ── Área Principal do Bloco ── */}
      <div className="flex-1 min-h-0 overflow-y-auto p-4 md:p-5">
        {/* LENTE 1: PRÁTICA DE BANCADA & CHECKLIST */}
        {lenteAtiva === 'pratica' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            <div className="lg:col-span-7 space-y-4">
              {/* Card Principal da Seção (prioriza filosofia real do roteiro, sem disco arranhado) */}
              <div
                className={`rounded-2xl border p-5 ${
                  isLightMode
                    ? 'bg-white border-[#d3dde3] shadow-2xs'
                    : 'bg-slate-900/90 border-slate-800'
                }`}
              >
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span
                    className={`text-xs font-bold px-2.5 py-0.5 rounded-md border ${
                      isLightMode
                        ? 'bg-[#f2f6f8] text-[#176788] border-[#d3dde3]'
                        : 'bg-sky-500/20 text-sky-300 border-sky-500/30'
                    }`}
                  >
                    {noAtivo.notaSimon?.tag || 'Bancada prática'}
                  </span>
                  <span
                    className={`text-xs font-semibold ${
                      isLightMode ? 'text-[#556873]' : 'text-slate-300'
                    }`}
                  >
                    {noAtivo.codigoCad}
                  </span>
                </div>

                <h2
                  className={`font-serif-laudo text-lg md:text-xl font-bold leading-snug mb-2.5 ${
                    isLightMode ? 'text-[#12303f]' : 'text-white'
                  }`}
                >
                  {noAtivo.titulo}
                </h2>

                <p
                  className={`text-[14.5px] leading-relaxed ${
                    isLightMode ? 'text-[#556873]' : 'text-slate-200'
                  }`}
                >
                  “{noAtivo.notaSimon?.falaSimon}”
                </p>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div
                    className={`rounded-xl p-3.5 border ${
                      isLightMode
                        ? 'bg-amber-50/70 border-amber-200 text-[#12303f]'
                        : 'bg-amber-500/10 border-amber-500/25 text-amber-200'
                    }`}
                  >
                    <div
                      className={`flex items-center gap-1.5 text-xs font-bold mb-1 ${
                        isLightMode ? 'text-[#b8430a]' : 'text-amber-300'
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Sabedoria de ofício</span>
                    </div>
                    <p className="text-[13.5px] leading-relaxed">
                      {filosofiaReal?.principio || noAtivo.notaSimon?.filosofia}
                    </p>
                  </div>

                  <div
                    className={`rounded-xl p-3.5 border ${
                      isLightMode
                        ? 'bg-emerald-50/70 border-emerald-200 text-[#12303f]'
                        : 'bg-emerald-500/10 border-emerald-500/25 text-emerald-200'
                    }`}
                  >
                    <div
                      className={`flex items-center gap-1.5 text-xs font-bold mb-1 ${
                        isLightMode ? 'text-emerald-800' : 'text-emerald-300'
                      }`}
                    >
                      <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Na ferramenta agora</span>
                    </div>
                    <p className="text-[13px] leading-relaxed">
                      {noAtivo.notaSimon?.acaoPratica}
                    </p>
                  </div>
                </div>
              </div>

              {/* Falas da turma vinculadas a este bloco (com paleta corrigida inclusive para Dona Marta!) */}
              {noAtivo.falasTurma && noAtivo.falasTurma.length > 0 && (
                <div
                  className={`rounded-2xl border p-4 space-y-3 ${
                    isLightMode
                      ? 'bg-white border-[#d3dde3]'
                      : 'bg-slate-900/80 border-slate-800'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`text-xs font-extrabold flex items-center gap-1.5 ${
                        isLightMode ? 'text-[#b8430a]' : 'text-amber-300'
                      }`}
                    >
                      <Coffee className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
                      Trecho do Papo de Balcão sobre este bloco
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectViewport?.('aula')}
                      className={`text-xs font-extrabold hover:underline cursor-pointer ${
                        isLightMode ? 'text-[#176788]' : 'text-sky-300'
                      }`}
                    >
                      Abrir Aula Viva completa →
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {noAtivo.falasTurma.slice(0, 4).map((beat) => {
                      const personagem = ELENCO[beat.quem] || ELENCO.simon;
                      const cores = obterCoresPersonagem(beat.quem, isLightMode);
                      return (
                        <div
                          key={beat.id}
                          className={`rounded-xl p-3 border flex items-start gap-3 ${
                            isLightMode
                              ? 'bg-[#f2f6f8]/60 border-[#d3dde3]'
                              : 'bg-slate-950/70 border-slate-800/90'
                          }`}
                        >
                          <div
                            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0 mt-0.5 overflow-hidden border"
                            style={{
                              backgroundColor: cores.avatarBg,
                              color: cores.avatarTexto,
                              borderColor: cores.badgeBorder,
                            }}
                          >
                            {personagem.iniciais}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2 mb-0.5">
                              <span
                                className="text-xs font-extrabold"
                                style={{ color: cores.destaque }}
                              >
                                {personagem.nome}
                              </span>
                              <span
                                className={`text-xs ${
                                  isLightMode ? 'text-[#556873]' : 'text-slate-300'
                                }`}
                              >
                                {personagem.papel}
                              </span>
                            </div>
                            <div
                              className={`text-[13px] leading-relaxed ${
                                isLightMode ? 'text-[#12303f]' : 'text-slate-200'
                              }`}
                            >
                              <TextoConversa texto={beat.texto} />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Coluna Direita: Parâmetros Físicos + Checklist Prático */}
            <div className="lg:col-span-5 space-y-4">
              <div
                className={`rounded-2xl border p-4 ${
                  isLightMode
                    ? 'bg-white border-[#d3dde3]'
                    : 'bg-slate-900/90 border-slate-800'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span
                    className={`text-xs font-bold flex items-center gap-1.5 ${
                      isLightMode ? 'text-[#176788]' : 'text-sky-300'
                    }`}
                  >
                    <Gauge className="w-4 h-4" aria-hidden="true" />
                    Parâmetros no instrumento
                  </span>
                  <span className={`text-xs ${isLightMode ? 'text-[#556873]' : 'text-slate-300'}`}>
                    Leitura de campo
                  </span>
                </div>

                {(noAtivo.grandezas?.length > 0 ? noAtivo.grandezas : grandezasGerais).length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {(noAtivo.grandezasDetalhadas?.length > 0
                      ? noAtivo.grandezasDetalhadas
                      : grandezasDetalhadas.length > 0
                      ? grandezasDetalhadas.slice(0, 6)
                      : (noAtivo.grandezas?.length > 0
                          ? noAtivo.grandezas
                          : grandezasGerais.slice(0, 6)
                        ).map((valor) => ({ valor, contexto: '' }))
                    ).map((item, gIdx) => (
                      <button
                        key={gIdx}
                        type="button"
                        onClick={() => setLenteAtiva('detalhado')}
                        title={item.contexto || item.valor}
                        className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                          isLightMode
                            ? 'bg-[#f2f6f8] hover:bg-white border-[#d3dde3] hover:border-[#176788]'
                            : 'bg-slate-950 hover:bg-sky-950/40 border-slate-800 hover:border-sky-500/40'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-xs font-semibold ${
                              isLightMode ? 'text-[#556873]' : 'text-slate-400'
                            }`}
                          >
                            Medida #{String(gIdx + 1).padStart(2, '0')}
                          </span>
                          <span
                            className={`text-sm cad-valor-medido font-bold ${
                              isLightMode ? 'text-[#12303f]' : 'text-emerald-300'
                            }`}
                          >
                            {item.valor}
                          </span>
                        </div>
                        {item.contexto && (
                          <span
                            className={`block mt-1 text-xs leading-snug line-clamp-2 ${
                              isLightMode ? 'text-[#556873]' : 'text-slate-300'
                            }`}
                          >
                            {item.contexto}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className={`text-[13px] ${isLightMode ? 'text-[#556873]' : 'text-slate-300'}`}>
                    Conceito operacional. Valide os pontos-chave do checklist abaixo.
                  </p>
                )}
              </div>

              {noAtivo.destaquesPraticos && noAtivo.destaquesPraticos.length > 0 && (
                <div
                  className={`rounded-2xl border p-4 ${
                    isLightMode
                      ? 'bg-white border-[#d3dde3]'
                      : 'bg-slate-900/90 border-slate-800'
                  }`}
                >
                  <span
                    className={`text-xs font-bold flex items-center gap-1.5 mb-2.5 ${
                      isLightMode ? 'text-emerald-800' : 'text-emerald-300'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    Checklist prático de bancada (clique para conferir)
                  </span>
                  <div className="space-y-2">
                    {noAtivo.destaquesPraticos.map((ponto, pIdx) => {
                      const chave = `${noAtivo.id}-p-${pIdx}`;
                      const marcado = Boolean(passosMarcados[chave]);
                      return (
                        <button
                          key={chave}
                          type="button"
                          onClick={() => togglePasso(chave)}
                          aria-pressed={marcado}
                          className={`w-full text-left p-2.5 rounded-xl border flex items-start gap-2.5 transition-all cursor-pointer ${
                            marcado
                              ? isLightMode
                                ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                                : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200'
                              : isLightMode
                              ? 'bg-[#f2f6f8]/60 hover:bg-white border-[#d3dde3] text-[#12303f]'
                              : 'bg-slate-950/70 hover:bg-slate-950 border-slate-800 text-slate-200'
                          }`}
                        >
                          <CheckCircle2
                            className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                              marcado
                                ? isLightMode
                                  ? 'text-emerald-700'
                                  : 'text-emerald-300'
                                : isLightMode
                                ? 'text-[#6b7c86]'
                                : 'text-slate-400'
                            }`}
                          />
                          <span className="text-[13px] leading-relaxed">{ponto}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setLenteAtiva('detalhado')}
                  className="w-full p-3 rounded-xl bg-[#176788] hover:bg-[#12303f] text-white font-bold text-xs flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                    <span>Ler texto integral</span>
                  </span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>

                {todosDesafios.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setLenteAtiva('desafios')}
                    className="w-full p-3 rounded-xl bg-[#b8430a] hover:bg-[#12303f] text-white font-bold text-xs flex items-center justify-between transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <Target className="w-4 h-4" aria-hidden="true" />
                      <span>Testar agora ({todosDesafios.length})</span>
                    </span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* LENTE 2: ESPECIFICAÇÃO TÉCNICA INTEGRAL */}
        {lenteAtiva === 'detalhado' && (() => {
          const emAulaInteira = subNoIdx === -2 && Boolean(htmlAulaCompleta);
          const htmlExibido = emAulaInteira
            ? htmlAulaCompleta
            : subNoIdx >= 0 && subNoAtivo
            ? subNoAtivo.html
            : noAtivo.htmlOriginal;
          const totalCharsLeitura = emAulaInteira
            ? nos.reduce((acc, n) => acc + (n.textoPlano?.length || 0), 0)
            : subNoIdx >= 0 && subNoAtivo
            ? subNoAtivo.html.replace(/<[^>]+>/g, ' ').trim().length
            : noAtivo.textoPlano?.length || 0;
          const minutosLeitura = Math.max(1, Math.round(totalCharsLeitura / 1000));

          return (
            <div className="space-y-4 max-w-4xl mx-auto">
              <div
                className={`rounded-xl border p-3 flex flex-wrap items-center gap-1.5 ${
                  isLightMode
                    ? 'bg-[#f2f6f8] border-[#d3dde3]'
                    : 'bg-slate-900/90 border-slate-800'
                }`}
              >
                <span
                  className={`text-xs font-bold mr-1.5 ${
                    isLightMode ? 'text-[#176788]' : 'text-sky-300'
                  }`}
                >
                  Leitura:
                </span>
                <button
                  type="button"
                  onClick={() => setSubNoIdx(-1)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                    subNoIdx === -1
                      ? 'bg-[#176788] text-white border-[#12303f]'
                      : isLightMode
                      ? 'bg-white text-[#12303f] border-[#d3dde3] hover:bg-[#f2f6f8]'
                      : 'bg-slate-950 text-slate-200 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  Bloco completo ({noIdx + 1}/{nos.length})
                </button>
                {nos.length > 1 && htmlAulaCompleta && (
                  <button
                    type="button"
                    onClick={() => setSubNoIdx(-2)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                      emAulaInteira
                        ? 'bg-emerald-800 text-white border-emerald-950'
                        : isLightMode
                        ? 'bg-white text-[#12303f] border-[#d3dde3] hover:bg-[#f2f6f8]'
                        : 'bg-slate-950 text-slate-200 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    Aula inteira ({nos.length} blocos)
                  </button>
                )}
                {subNos.length > 1 &&
                  subNos.map((sub, sIdx) => {
                    const ativo = subNoIdx === sIdx;
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => setSubNoIdx(sIdx)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                          ativo
                            ? isLightMode
                              ? 'bg-[#12303f] text-white border-[#12303f]'
                              : 'bg-sky-500 text-slate-950 border-sky-400'
                            : isLightMode
                            ? 'bg-white text-[#556873] border-[#d3dde3] hover:bg-[#f2f6f8] hover:text-[#12303f]'
                            : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        {sIdx + 1}. {sub.titulo}
                      </button>
                    );
                  })}
              </div>

              <div
                className={`rounded-xl border px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                  isLightMode
                    ? 'bg-[#f2f6f8] border-[#d3dde3] text-[#12303f]'
                    : 'bg-sky-950/30 border-sky-500/30 text-slate-200'
                }`}
              >
                <div className="flex items-start gap-2 text-[13.5px] leading-snug">
                  <Flame className="w-4 h-4 text-[#b8430a] flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>Na prática:</strong> {noAtivo.notaSimon?.acaoPratica}
                  </span>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span
                    className={`valor-medido text-xs font-semibold ${
                      isLightMode ? 'text-[#556873]' : 'text-slate-400'
                    }`}
                  >
                    ~{minutosLeitura} min
                  </span>
                  <button
                    type="button"
                    onClick={() => setLenteAtiva('pratica')}
                    className={`text-xs font-bold hover:underline cursor-pointer ${
                      isLightMode ? 'text-[#176788]' : 'text-emerald-300'
                    }`}
                  >
                    ← Voltar ao checklist
                  </button>
                </div>
              </div>

              <article
                className={`rounded-2xl border p-6 sm:p-8 md:p-10 shadow-2xs ${
                  isLightMode
                    ? 'bg-white border-[#d3dde3] text-[#12303f]'
                    : 'bg-slate-900/95 border-slate-800 text-slate-100'
                }`}
              >
                <SafeCadHTML
                  html={htmlExibido}
                  isLightMode={isLightMode}
                  cursoId={cursoId}
                />
              </article>
            </div>
          );
        })()}

        {/* LENTE 3: SIMULADOR DE BANCADA, CAUSOS E FILOSOFIA (COM BUG P0 CORRIGIDO!) */}
        {lenteAtiva === 'desafios' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            <div className="lg:col-span-7 space-y-4">
              {todosDesafios.length > 0 && desafioAtual ? (
                <div
                  className={`rounded-2xl border p-4 ${
                    isLightMode
                      ? 'bg-white border-[#d3dde3]'
                      : 'bg-slate-900/90 border-slate-800'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-xs font-extrabold flex items-center gap-1.5 ${
                        isLightMode ? 'text-[#b8430a]' : 'text-amber-300'
                      }`}
                    >
                      <Target className="w-4 h-4" aria-hidden="true" />
                      Desafio prático ({desafioIdx + 1} de {todosDesafios.length})
                    </span>
                    <div className="flex items-center gap-1">
                      {todosDesafios.map((d, idx) => (
                        <button
                          key={d.id || idx}
                          type="button"
                          onClick={() => setDesafioIdx(idx)}
                          className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer border ${
                            idx === desafioIdx
                              ? isLightMode
                                ? 'bg-[#176788] text-white border-[#12303f]'
                                : 'bg-sky-500 text-slate-950 border-sky-400'
                              : isLightMode
                              ? 'bg-[#f2f6f8] text-[#12303f] border-[#d3dde3]'
                              : 'bg-slate-800 text-slate-200 border-slate-700'
                          }`}
                        >
                          #{idx + 1}
                        </button>
                      ))}
                    </div>
                  </div>

                  {desafioAtual.tipo === 'escolha' && (
                    <BeatEscolha
                      beat={desafioAtual}
                      respostaSalva={respostasLocais[desafioAtual.id]}
                      onResponder={(beatId, val) => registrarRespostaLocal(beatId, val)}
                      isLightMode={isLightMode}
                    />
                  )}
                  {desafioAtual.tipo === 'quiz' && (
                    <BeatQuiz
                      beat={desafioAtual}
                      respostaSalva={respostasLocais[desafioAtual.id]}
                      onResponder={(beatId, val) => registrarRespostaLocal(beatId, val)}
                      isLightMode={isLightMode}
                    />
                  )}
                  {desafioAtual.tipo === 'mitoVerdade' && (
                    <BeatMitoVerdade
                      beat={desafioAtual}
                      respostaSalva={respostasLocais[desafioAtual.id]}
                      onResponder={(beatId, val) => registrarRespostaLocal(beatId, val)}
                      isLightMode={isLightMode}
                    />
                  )}
                  {desafioAtual.tipo === 'calculadora' && (
                    <BeatCalculadoraCampo
                      beat={desafioAtual}
                      respostaSalva={respostasLocais[desafioAtual.id]}
                      onResponder={(beatId, val) => registrarRespostaLocal(beatId, val)}
                      isLightMode={isLightMode}
                    />
                  )}
                  {desafioAtual.tipo === 'inspecao' && (
                    <BeatInspecaoVisual
                      beat={desafioAtual}
                      respostaSalva={respostasLocais[desafioAtual.id]}
                      onResponder={(beatId, val) => registrarRespostaLocal(beatId, val)}
                      isLightMode={isLightMode}
                    />
                  )}
                </div>
              ) : (
                <div
                  className={`rounded-2xl border p-6 text-center ${
                    isLightMode
                      ? 'bg-[#f2f6f8] border-[#d3dde3] text-[#556873]'
                      : 'bg-slate-900/60 border-slate-800 text-slate-300'
                  }`}
                >
                  <p className="text-[13px] font-medium">
                    Para o diálogo completo passo a passo, abra a aba <strong>Aula Viva</strong>.
                  </p>
                </div>
              )}
            </div>

            <div className="lg:col-span-5 space-y-4">
              {filosofiasAula.map((fil) => (
                <BeatFilosofia key={fil.id} beat={fil} isLightMode={isLightMode} />
              ))}
              {causosAula.map((causo) => (
                <BeatCauso key={causo.id} beat={causo} isLightMode={isLightMode} />
              ))}
              {saideiraAula && (
                <BeatSaideira
                  beat={saideiraAula}
                  cursoId={cursoId}
                  aulaId={aulaId}
                  irParaAba={irParaAba}
                  isLightMode={isLightMode}
                />
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
